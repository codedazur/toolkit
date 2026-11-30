import { Firewall } from "@codedazur/cdk-firewall";
import { App, Stack } from "aws-cdk-lib";
import { Certificate } from "aws-cdk-lib/aws-certificatemanager";
import { Match, Template } from "aws-cdk-lib/assertions";
import { HttpOrigin } from "aws-cdk-lib/aws-cloudfront-origins";
import { describe, expect, it } from "vitest";
import { SiteDistribution } from "./SiteDistribution";

const account = "123456789012";

describe("SiteDistribution", () => {
  describe("firewall", () => {
    it("has no firewall by default", () => {
      const stack = new Stack(new App(), "Test", {
        env: { account, region: "eu-central-1" },
      });

      new SiteDistribution(stack, "SiteDistribution", {
        origin: new HttpOrigin("example.com"),
        invalidateCache: false,
      });

      Template.fromStack(stack).hasResourceProperties(
        "AWS::CloudFront::Distribution",
        {
          DistributionConfig: Match.objectLike({ WebACLId: Match.absent() }),
        },
      );
    });

    it("attaches a firewall from the same stack", () => {
      const stack = new Stack(new App(), "Test", {
        env: { account, region: "us-east-1" },
      });

      new SiteDistribution(stack, "SiteDistribution", {
        origin: new HttpOrigin("example.com"),
        invalidateCache: false,
        firewall: new Firewall(stack, "Firewall"),
      });

      Template.fromStack(stack).hasResourceProperties(
        "AWS::CloudFront::Distribution",
        {
          DistributionConfig: Match.objectLike({
            WebACLId: {
              "Fn::GetAtt": [Match.stringLikeRegexp("WebAcl"), "Arn"],
            },
          }),
        },
      );
    });

    it("attaches a firewall from a us-east-1 stack to a stack in another region", () => {
      const app = new App();

      const edge = new Stack(app, "Edge", {
        env: { account, region: "us-east-1" },
      });

      const stack = new Stack(app, "Site", {
        env: { account, region: "eu-central-1" },
      });

      new SiteDistribution(stack, "SiteDistribution", {
        origin: new HttpOrigin("example.com"),
        invalidateCache: false,
        firewall: new Firewall(edge, "Firewall"),
      });

      const edgeTemplate = Template.fromStack(edge);

      edgeTemplate.resourceCountIs("AWS::WAFv2::WebACL", 1);
      edgeTemplate.resourceCountIs("AWS::SSM::Parameter", 1);
      edgeTemplate.resourceCountIs("AWS::Lambda::Function", 0);

      const site = Template.fromStack(stack);

      site.resourceCountIs("AWS::WAFv2::WebACL", 0);
      site.resourceCountIs("Custom::AWS", 1);
      site.hasResourceProperties("AWS::CloudFront::Distribution", {
        DistributionConfig: Match.objectLike({
          WebACLId: {
            "Fn::GetAtt": [
              Match.stringLikeRegexp("WebAclArn"),
              "Parameter.Value",
            ],
          },
        }),
      });

      expect(stack.dependencies).toContain(edge);
    });

    it("attaches an imported firewall", () => {
      const stack = new Stack(new App(), "Test", {
        env: { account, region: "eu-central-1" },
      });

      const webAclArn =
        "arn:aws:wafv2:us-east-1:123456789012:global/webacl/shared/abc";

      new SiteDistribution(stack, "SiteDistribution", {
        origin: new HttpOrigin("example.com"),
        invalidateCache: false,
        firewall: Firewall.fromWebAclArn(stack, "Firewall", webAclArn),
      });

      const template = Template.fromStack(stack);

      template.resourceCountIs("AWS::WAFv2::WebACL", 0);
      template.hasResourceProperties("AWS::CloudFront::Distribution", {
        DistributionConfig: Match.objectLike({ WebACLId: webAclArn }),
      });
    });
  });

  describe("certificate", () => {
    it("uses a certificate from the same stack as is", () => {
      const stack = new Stack(new App(), "Test", {
        env: { account, region: "us-east-1" },
      });

      new SiteDistribution(stack, "SiteDistribution", {
        origin: new HttpOrigin("example.com"),
        invalidateCache: false,
        domain: "example.com",
        certificate: new Certificate(stack, "Certificate", {
          domainName: "example.com",
        }),
      });

      const template = Template.fromStack(stack);
      template.resourceCountIs("Custom::AWS", 0);
      template.hasResourceProperties("AWS::CloudFront::Distribution", {
        DistributionConfig: Match.objectLike({
          ViewerCertificate: Match.objectLike({
            AcmCertificateArn: { Ref: Match.stringLikeRegexp("Certificate") },
          }),
        }),
      });
    });

    it("imports a certificate from a us-east-1 stack into a stack in another region", () => {
      const app = new App();

      const edge = new Stack(app, "Edge", {
        env: { account, region: "us-east-1" },
      });

      const stack = new Stack(app, "Site", {
        env: { account, region: "eu-central-1" },
      });

      new SiteDistribution(stack, "SiteDistribution", {
        origin: new HttpOrigin("example.com"),
        invalidateCache: false,
        domain: "example.com",
        certificate: new Certificate(edge, "Certificate", {
          domainName: "example.com",
        }),
      });

      const edgeTemplate = Template.fromStack(edge);
      edgeTemplate.resourceCountIs("AWS::Lambda::Function", 0);
      edgeTemplate.hasResourceProperties("AWS::SSM::Parameter", {
        Value: { Ref: Match.stringLikeRegexp("Certificate") },
      });

      const template = Template.fromStack(stack);
      template.resourceCountIs("Custom::AWS", 1);
      template.hasResourceProperties("AWS::CloudFront::Distribution", {
        DistributionConfig: Match.objectLike({
          ViewerCertificate: Match.objectLike({
            AcmCertificateArn: {
              "Fn::GetAtt": [
                Match.stringLikeRegexp("Import"),
                "Parameter.Value",
              ],
            },
          }),
        }),
      });

      expect(stack.dependencies).toContain(edge);
    });

    it("uses an imported certificate in the same stack as is", () => {
      const stack = new Stack(new App(), "Test", {
        env: { account, region: "eu-central-1" },
      });

      const certificateArn =
        "arn:aws:acm:us-east-1:123456789012:certificate/example";

      new SiteDistribution(stack, "SiteDistribution", {
        origin: new HttpOrigin("example.com"),
        invalidateCache: false,
        domain: "example.com",
        certificate: Certificate.fromCertificateArn(
          stack,
          "Certificate",
          certificateArn,
        ),
      });

      const template = Template.fromStack(stack);
      template.resourceCountIs("Custom::AWS", 0);
      template.hasResourceProperties("AWS::CloudFront::Distribution", {
        DistributionConfig: Match.objectLike({
          ViewerCertificate: Match.objectLike({
            AcmCertificateArn: certificateArn,
          }),
        }),
      });
    });
  });
});
