import { App, CfnOutput, Names, Stack } from "aws-cdk-lib";
import { Match, Template } from "aws-cdk-lib/assertions";
import { Construct } from "constructs";
import { describe, expect, it } from "vitest";
import { importAcrossRegions } from "./importAcrossRegions";

describe("importAcrossRegions", () => {
  const account = "123456789012";

  function stacks(scopeRegion: string) {
    const app = new App();
    const edge = new Stack(app, "Edge", {
      env: { account, region: "us-east-1" },
    });
    const site = new Stack(app, "Site", {
      env: { account, region: scopeRegion },
    });

    return { edge, site, source: new Construct(edge, "Source") };
  }

  it("returns the value itself in the same region", () => {
    const { edge, site, source } = stacks("us-east-1");

    const value = importAcrossRegions(site, {
      source,
      name: "Value",
      value: "value",
    });

    expect(value).toBe("value");
    Template.fromStack(edge).resourceCountIs("AWS::SSM::Parameter", 0);
    Template.fromStack(site).resourceCountIs("Custom::AWS", 0);
  });

  it("reads the value from an SSM parameter in another region", () => {
    const { edge, site, source } = stacks("eu-central-1");

    const value = importAcrossRegions(site, {
      source,
      name: "Value",
      value: "value",
    });

    new CfnOutput(site, "Output", { value });

    const parameterName = `/cdk-essentials/${Names.uniqueId(source)}/Value`;

    const edgeTemplate = Template.fromStack(edge);
    edgeTemplate.resourceCountIs("AWS::Lambda::Function", 0);
    edgeTemplate.hasResourceProperties("AWS::SSM::Parameter", {
      Name: parameterName,
      Value: "value",
    });

    const siteTemplate = Template.fromStack(site);
    siteTemplate.resourceCountIs("Custom::AWS", 1);
    siteTemplate.hasResourceProperties("Custom::AWS", {
      Create: Match.serializedJson(
        Match.objectLike({
          service: "SSM",
          action: "getParameter",
          parameters: { Name: parameterName },
          region: "us-east-1",
        }),
      ),
    });
    siteTemplate.hasResourceProperties("AWS::IAM::Policy", {
      PolicyDocument: {
        Statement: [
          {
            Action: "ssm:GetParameter",
            Effect: "Allow",
            Resource: {
              "Fn::Join": [
                "",
                [
                  "arn:",
                  { Ref: "AWS::Partition" },
                  `:ssm:us-east-1:${account}:parameter${parameterName}`,
                ],
              ],
            },
          },
        ],
      },
    });
    siteTemplate.hasOutput("Output", {
      Value: {
        "Fn::GetAtt": [Match.stringLikeRegexp("Import"), "Parameter.Value"],
      },
    });

    expect(site.dependencies).toContain(edge);
  });

  it("imports a value once per stack", () => {
    const { edge, site, source } = stacks("eu-central-1");
    const props = { source, name: "Value", value: "value" };

    const first = importAcrossRegions(site, props);
    const second = importAcrossRegions(new Construct(site, "Other"), props);

    expect(site.resolve(second)).toEqual(site.resolve(first));
    Template.fromStack(edge).resourceCountIs("AWS::SSM::Parameter", 1);
    Template.fromStack(site).resourceCountIs("Custom::AWS", 1);
  });

  it("imports different values of the same source separately", () => {
    const { edge, site, source } = stacks("eu-central-1");

    importAcrossRegions(site, { source, name: "First", value: "first" });
    importAcrossRegions(site, { source, name: "Second", value: "second" });

    Template.fromStack(edge).resourceCountIs("AWS::SSM::Parameter", 2);
    Template.fromStack(site).resourceCountIs("Custom::AWS", 2);
  });

  it("shares the parameter between stacks", () => {
    const { edge, site, source } = stacks("eu-central-1");
    const other = new Stack(site.node.scope as App, "Other", {
      env: { account, region: "eu-west-1" },
    });
    const props = { source, name: "Value", value: "value" };

    importAcrossRegions(site, props);
    importAcrossRegions(other, props);

    Template.fromStack(edge).resourceCountIs("AWS::SSM::Parameter", 1);
    Template.fromStack(site).resourceCountIs("Custom::AWS", 1);
    Template.fromStack(other).resourceCountIs("Custom::AWS", 1);
  });
});
