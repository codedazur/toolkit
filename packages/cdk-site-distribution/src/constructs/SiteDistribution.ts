import { CacheInvalidator } from "@codedazur/cdk-cache-invalidator";
import { importAcrossRegions } from "@codedazur/cdk-essentials";
import { IFirewall } from "@codedazur/cdk-firewall";
import { revalueObject } from "@codedazur/essentials";
import { CfnOutput } from "aws-cdk-lib";
import {
  Certificate,
  CertificateValidation,
  ICertificate,
} from "aws-cdk-lib/aws-certificatemanager";
import {
  AllowedMethods,
  BehaviorOptions,
  Function as CloudFrontFunction,
  Distribution,
  ErrorResponse,
  FunctionCode,
  FunctionEventType,
  ICachePolicy,
  IDistribution,
  IFunction,
  IOrigin,
  IOriginRequestPolicy,
  PriceClass,
  ViewerProtocolPolicy,
} from "aws-cdk-lib/aws-cloudfront";
import {
  ARecord,
  IHostedZone,
  IRecordSet,
  RecordTarget,
} from "aws-cdk-lib/aws-route53";
import { CloudFrontTarget } from "aws-cdk-lib/aws-route53-targets";
import { Secret } from "aws-cdk-lib/aws-secretsmanager";
import { Construct } from "constructs";

export interface BehaviorProps {
  /**
   * The origin that the behavior will route traffic to.
   */
  readonly origin: IOrigin;

  /**
   * The Baasic authentication credentials to use for the behavior. If set to
   * `false`, no authentication will be used.
   */
  readonly authentication?:
    | {
        username: string;
        password: string;
      }
    | false;

  /**
   * Custom functions to run on the viewer request and response. The functions
   * will be chained together using a middleware pattern and will run in the
   * order they are provided.
   */
  readonly functions?: {
    viewerRequest?: FunctionCode[];
    viewerResponse?: FunctionCode[];
  };

  /**
   * The allowed HTTP methods for the behavior.
   */
  readonly allowedMethods?: AllowedMethods;

  /**
   * The cache policy to use for the behavior.
   */
  readonly cachePolicy?: ICachePolicy;

  /**
   * The origin request policy to use for the behavior.
   */
  readonly originRequestPolicy?: IOriginRequestPolicy;
}

export interface SiteDistributionProps extends BehaviorProps {
  /**
   * The price class for the distribution. This will affect the number of edge
   * locations used by the distribution.
   *
   * @default PriceClass.PRICE_CLASS_ALL
   */
  readonly priceClass?: PriceClass;

  /**
   * Any additional behaviors to add to the distribution, keyed by the path
   * pattern. These additional behaviors will inherit the properties of the
   * distribution.
   *
   * @default {}
   */
  readonly behaviors?: Record<string, Partial<BehaviorProps>>;

  /**
   * Custom error responses to add to the distribution.
   *
   * @default []
   */
  readonly errorResponses?: ErrorResponse[];

  /**
   * Whether to invalidate the cache after deployment. If set to `true`, the
   * entire cache will be invalidated. If set to an array of strings, only the
   * specified paths will be invalidated.
   *
   * @default true
   */
  readonly invalidateCache?: boolean | string[];

  /**
   * The custom domain(s) for the distribution.
   */
  readonly domain?: string | string[];

  /**
   * The certificate to use for the distribution, which must cover all of its
   * domains.
   *
   * Certificates for CloudFront must be created in `us-east-1`, so if this
   * stack is in another region, create the certificate in a separate
   * `us-east-1` stack. The distribution then imports it with
   * `importAcrossRegions` from `@codedazur/cdk-essentials`, which reads its ARN
   * from an SSM parameter with a custom resource in this stack.
   */
  readonly certificate?: ICertificate;

  /**
   * The hosted zone for the distribution's A record(s) and certificate
   * validation.
   */
  readonly hostedZone?: IHostedZone;

  /**
   * The WAF firewall to protect the distribution with. Create one with the
   * `Firewall` construct from `@codedazur/cdk-firewall`, or import an
   * existing web ACL with `Firewall.fromWebAclArn`.
   *
   * Firewalls for CloudFront must be created in `us-east-1`, so if this stack
   * is in another region, create the firewall in a separate `us-east-1` stack.
   * The distribution then imports it with `importInto`, which reads its ARN
   * from an SSM parameter with a custom resource in this stack.
   */
  readonly firewall?: IFirewall;
}

/**
 * A construct that creates a general-purpose CloudFront distribution.
 *
 * One or more domains can be provided if needed, in which case a hosted zone
 * will be looked up and a certificate will be created and validated. You can
 * also provide your own hosted zone and certificate if needed, but make sure
 * the certificate covers all the domains.
 *
 * You can enable Basic authentication for the distribution and you can provide
 * custom functions to run on the viewer request and response. The functions
 * will be chained together using a middleware pattern and will run in the order
 * they are provided.
 *
 * The @see SiteDistributionProps extends @see BehaviorProps for the
 * configuration of the default behavior. Additional behaviors can be provided
 * as well, keyed by their path pattern and following the same props. These
 * additional behaviors will inherit the properties of the default behavior.
 *
 * You can provide custom error responses to add to the distribution, in case
 * you want to override CloudFront's default plaintext error responses.
 *
 * After successful deployment, the distribution's cache will be invalidated by
 * default. You can disable this behavior or provide an array of paths to
 * invalidate. The invalidation will not be awaited, so it will not block the
 * deployment.
 *
 * @todo Make use of KeyValueStores for CloudFront functions to store the Basic
 * authentication password.
 */
export class SiteDistribution extends Construct {
  public readonly domains: string[];
  public readonly certificate: ICertificate | undefined;
  public readonly distribution: IDistribution;
  public readonly functions: IFunction[] = [];
  public readonly aliases?: IRecordSet[];
  public readonly cacheInvalidator?: CacheInvalidator;

  constructor(
    scope: Construct,
    id: string,
    protected readonly props: SiteDistributionProps,
  ) {
    super(scope, id);

    this.domains = this.determineDomains();
    this.certificate = this.createCertificate();
    this.distribution = this.createDistribution();
    this.aliases = this.createAliases();

    if (props.invalidateCache ?? true) {
      this.cacheInvalidator = this.createCacheInvalidator();
    }
  }

  protected determineDomains() {
    if (!this.props.domain) {
      return [];
    }

    const domains = Array.isArray(this.props.domain)
      ? this.props.domain
      : [this.props.domain];

    new CfnOutput(this, "URL", { value: "https://" + domains[0] });

    return domains;
  }

  protected createCertificate() {
    if (this.props.certificate) {
      return this.importCertificate(this.props.certificate);
    }

    const [primaryDomain, ...alternateDomains] = this.domains;

    if (!primaryDomain) {
      return;
    }

    if (!this.props.hostedZone) {
      throw new Error(
        "A HostedZone is required when a domain is provided and no certificate is provided.",
      );
    }

    const certificate = new Certificate(this, "Certificate", {
      domainName: primaryDomain,
      subjectAlternativeNames: alternateDomains,
      validation: CertificateValidation.fromDns(this.props.hostedZone),
    });

    new CfnOutput(this, "CertificateArn", {
      value: certificate.certificateArn,
    });

    return certificate;
  }

  /**
   * Returns the certificate for use in this stack, importing it if it is in a
   * stack in another region.
   */
  protected importCertificate(certificate: ICertificate): ICertificate {
    const certificateArn = importAcrossRegions(this, {
      source: certificate,
      name: "CertificateArn",
      value: certificate.certificateArn,
    });

    if (certificateArn === certificate.certificateArn) {
      return certificate;
    }

    return Certificate.fromCertificateArn(
      this,
      "ImportedCertificate",
      certificateArn,
    );
  }

  protected createPasswordSecret() {
    return new Secret(this, "PasswordSecret", {
      generateSecretString: { excludePunctuation: true },
    });
  }

  protected createDistribution() {
    const distribution = new Distribution(this, "Distribution", {
      priceClass: this.props.priceClass,
      certificate: this.certificate,
      webAclId: this.props.firewall?.importInto(this).webAclArn,
      domainNames:
        this.domains && this.domains.length > 0 ? this.domains : undefined,
      defaultBehavior: this.behavior(),
      errorResponses: this.props.errorResponses,
      additionalBehaviors: this.props.behaviors
        ? revalueObject(this.props.behaviors, ([pattern, props]) =>
            this.behavior({ pattern, ...props }),
          )
        : undefined,
    });

    this.avoidFunctionRateLimit();

    new CfnOutput(this, "DistributionId", {
      value: distribution.distributionId,
    });

    new CfnOutput(this, "DistributionDomainName", {
      value: distribution.distributionDomainName,
    });

    return distribution;
  }

  /**
   * Ddefines dependencies on functions to avoid a service rate limit that may
   * occur when several are created simultaneously.
   */
  private avoidFunctionRateLimit() {
    if (this.functions.length > 1) {
      for (let i = 1; i < this.functions.length; i++) {
        const a = this.functions[i - 1];
        const b = this.functions[i];
        a.node.addDependency(b);
      }
    }
  }

  protected behavior({
    pattern = "/*",
    authentication,
    functions: functionsCode,
    ...props
  }: Partial<BehaviorProps> & {
    pattern?: string;
  } = {}): BehaviorOptions {
    const functions = this.createFunctions({
      idSuffix: pattern,
      authentication: authentication ?? this.props.authentication,
      functions: functionsCode ?? this.props.functions,
    });

    return {
      origin: props.origin ?? this.props.origin,
      allowedMethods: props.allowedMethods ?? this.props.allowedMethods,
      originRequestPolicy:
        props.originRequestPolicy ?? this.props.originRequestPolicy,
      viewerProtocolPolicy: ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
      cachePolicy: props.cachePolicy ?? this.props.cachePolicy,
      functionAssociations: [
        functions.viewerRequest
          ? {
              function: functions.viewerRequest,
              eventType: FunctionEventType.VIEWER_REQUEST,
            }
          : null,
        functions.viewerResponse
          ? {
              function: functions.viewerResponse,
              eventType: FunctionEventType.VIEWER_RESPONSE,
            }
          : null,
      ].filter((association) => !!association),
    };
  }

  protected createFunctions({
    idSuffix,
    authentication,
    functions,
  }: {
    idSuffix: string;
  } & Partial<Pick<BehaviorProps, "authentication" | "functions">>) {
    const viewerRequest = this.createViewerRequestFunction({
      id: `ViewerRequestFunction-${idSuffix}`,
      authentication,
      code: functions?.viewerRequest,
    });

    const viewerResponse = this.createViewerResponseFunction({
      id: `ViewerResponseFunction-${idSuffix}`,
      code: functions?.viewerResponse,
    });

    return {
      viewerRequest,
      viewerResponse,
    };
  }

  protected createViewerRequestFunction({
    id,
    authentication,
    code = [],
  }: {
    id: string;
    authentication?: BehaviorProps["authentication"];
    code?: FunctionCode[];
  }) {
    const handlers = [this.getAuthenticateCode(authentication), ...code].filter(
      (handler) => !!handler,
    );

    if (handlers.length === 0) {
      return undefined;
    }

    const func = new CloudFrontFunction(this, id, {
      code: this.getHandlerChainCode(handlers, "request"),
    });

    this.functions.push(func);

    return func;
  }

  protected createViewerResponseFunction({
    id,
    code = [],
  }: {
    id: string;
    code?: FunctionCode[];
  }) {
    const handlers = [this.getSecurityHeadersCode(), ...code].filter(
      (handler) => !!handler,
    );

    if (handlers.length === 0) {
      return undefined;
    }

    const func = new CloudFrontFunction(this, id, {
      code: this.getHandlerChainCode(handlers, "response"),
    });

    this.functions.push(func);

    return func;
  }

  protected getHandlerChainCode(
    handlers: FunctionCode[],
    completion: "request" | "response",
  ) {
    return FunctionCode.fromInline(/* js */ `
			function handler(event) {
				return chain(event, [
					${handlers.map((code) => code.render().replace(/;\s*$/, "")).join(",")}
				])
			}

			function chain(event, handlers) {
				var current = handlers.shift() ?? complete;
				return current(event, (event) => chain(event, handlers))
			}

			function complete(event) {
				return event.${completion};
			}
		`);
  }

  protected getAuthenticateCode(props: BehaviorProps["authentication"]) {
    if (!props) {
      return;
    }

    const { username, password } = props;

    const token = Buffer.from(`${username}:${password}`).toString("base64");

    return FunctionCode.fromInline(/* js */ `
			function authenticate(event, next) {
				var header = event.request.headers.authorization;
				var expected = "Basic ${token}";

				if (!header || header.value !== expected) {
					return {
						statusCode: 401,
						statusDescription: "Unauthorized",
						headers: {
							"www-authenticate": {
								value: "Basic",
							},
						},
					};
				}

				return next(event);
			}
		`);
  }

  /**
   * @todo Make these headers configurable.
   * @todo Research CSP and define a good default.
   * @todo Enable customizable X-Frame-Options.
   */
  protected getSecurityHeadersCode() {
    return FunctionCode.fromInline(/* js */ `
			function securityHeaders(event, next) {
				event.response.headers["strict-transport-security"] = {
          value: "max-age=63072000; includeSubDomains; preload",
        };

        // event.response.headers["content-security-policy"] = {
        //   value:
        //     "default-src 'self'; img-src *; media-src *; frame-src *; font-src *
        // };

        event.response.headers["x-content-type-options"] = {
          value: "nosniff",
        };

        // event.response.headers["x-frame-options"] = {
        //   value: "SAMEORIGIN",
        // };

        return next(event);
			}
		`);
  }

  protected createAliases() {
    const domains = this.domains;
    const zone = this.props.hostedZone;

    if (domains.length === 0) {
      return;
    }

    if (!zone) {
      console.log("No hosted zone provided, skipping ARecord creation.");
      return;
    }

    return domains.map(
      (domain) =>
        new ARecord(this, `DomainAlias-${domain}`, {
          recordName: domain,
          target: RecordTarget.fromAlias(
            new CloudFrontTarget(this.distribution),
          ),
          zone,
          deleteExisting: true,
        }),
    );
  }

  protected createCacheInvalidator() {
    const paths = Array.isArray(this.props.invalidateCache)
      ? this.props.invalidateCache
      : undefined;

    return new CacheInvalidator(this, "CacheInvalidator", {
      distribution: this.distribution,
      paths,
    });
  }
}
