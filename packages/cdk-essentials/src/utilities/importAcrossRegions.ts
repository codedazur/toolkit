import { Names, Stack, Token } from "aws-cdk-lib";
import { StringParameter } from "aws-cdk-lib/aws-ssm";
import {
  AwsCustomResource,
  AwsCustomResourcePolicy,
  PhysicalResourceId,
} from "aws-cdk-lib/custom-resources";
import { Construct } from "constructs";

export interface ImportAcrossRegionsProps {
  /**
   * The construct that the value belongs to, such as a certificate or a web
   * ACL in a `us-east-1` stack.
   */
  readonly source: Construct;

  /**
   * The name of the value, unique within the source, such as `CertificateArn`.
   */
  readonly name: string;

  /**
   * The value to import, typically a token such as the ARN of the source.
   */
  readonly value: string;
}

/**
 * Returns a value of a construct in another region, for use in the stack of
 * the given scope. If both stacks are in the same region, it returns the value
 * itself.
 *
 * Otherwise, the source stores the value in an SSM parameter in its own region,
 * and a custom resource in the stack of the scope reads it on every deploy.
 * That stack then depends on the stack of the source. Each value is imported
 * once per stack.
 *
 * Unlike `crossRegionReferences`, this deploys no Lambda functions in the
 * region of the source, which some organizations' policies don't allow. That
 * is typically `us-east-1`, where CloudFront requires its certificates and web
 * ACLs.
 */
export function importAcrossRegions(
  scope: Construct,
  { source, name, value }: ImportAcrossRegionsProps,
): string {
  const stack = Stack.of(scope);
  const sourceStack = Stack.of(source);

  if (
    Token.isUnresolved(stack.region) ||
    Token.isUnresolved(sourceStack.region) ||
    stack.region === sourceStack.region
  ) {
    return value;
  }

  const parameterName = `/cdk-essentials/${Names.uniqueId(source)}/${name}`;
  const parameterId = `${name}Parameter`;

  if (!source.node.tryFindChild(parameterId)) {
    new StringParameter(source, parameterId, {
      parameterName,
      stringValue: value,
    });
  }

  const id = `${Names.uniqueId(source)}${name}Import`;
  const existing = stack.node.tryFindChild(id) as AwsCustomResource | undefined;

  if (existing) {
    return existing.getResponseField("Parameter.Value");
  }

  stack.addDependency(sourceStack);

  return new AwsCustomResource(stack, id, {
    onUpdate: {
      service: "SSM",
      action: "getParameter",
      parameters: { Name: parameterName },
      region: sourceStack.region,
      /**
       * A new ID on every deploy makes CloudFormation read the parameter
       * again, so the stack picks up a new value if the source is replaced.
       */
      physicalResourceId: PhysicalResourceId.of(Date.now().toString()),
    },
    installLatestAwsSdk: false,
    policy: AwsCustomResourcePolicy.fromSdkCalls({
      resources: [
        sourceStack.formatArn({
          service: "ssm",
          resource: "parameter",
          resourceName: parameterName.slice(1),
        }),
      ],
    }),
  }).getResponseField("Parameter.Value");
}
