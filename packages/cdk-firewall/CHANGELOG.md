# @codedazur/cdk-firewall

## 2.3.0

### Minor Changes

- [#342](https://github.com/codedazur/toolkit/pull/342) [`483f360`](https://github.com/codedazur/toolkit/commit/483f360a05de0c5a4e96104327ba476c39bf62e3) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Add a `sampledRequests` prop to turn off sampled requests for the web ACL and its rules, so no request data is stored in `us-east-1`. They stay on by default.

## 2.2.2

### Patch Changes

- [#340](https://github.com/codedazur/toolkit/pull/340) [`638714a`](https://github.com/codedazur/toolkit/commit/638714ad88b83755cf9ea14e766e6a12c2567f27) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - `importInto` now uses `importAcrossRegions` from `@codedazur/cdk-essentials`. The SSM parameter is renamed from `/cdk-firewall/<id>/web-acl-arn` to `/cdk-essentials/<id>/WebAclArn`, so the next deploy replaces the parameter and the custom resource that reads it. The web ACL and its associations don't change.

- Updated dependencies [[`638714a`](https://github.com/codedazur/toolkit/commit/638714ad88b83755cf9ea14e766e6a12c2567f27)]:
  - @codedazur/cdk-essentials@0.1.0

## 2.2.1

### Patch Changes

- [#338](https://github.com/codedazur/toolkit/pull/338) [`a95516c`](https://github.com/codedazur/toolkit/commit/a95516c7f304bee295611c89440459078470bbd1) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Fix the IAM policy of `importInto`, which named an invalid SSM parameter ARN, so reading the parameter from another region was denied.

## 2.2.0

### Minor Changes

- [#336](https://github.com/codedazur/toolkit/pull/336) [`134aeed`](https://github.com/codedazur/toolkit/commit/134aeed356f526cc5fc012184c80ec9e8accc62d) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Add `importInto(scope)` to `IFirewall`, which returns the firewall for use in another region without `crossRegionReferences`. The firewall stores its ARN in an SSM parameter, and a custom resource in the importing stack reads it on every deploy, so no Lambda functions are deployed in `us-east-1`. In the same region, it returns the firewall itself.

- [#336](https://github.com/codedazur/toolkit/pull/336) [`134aeed`](https://github.com/codedazur/toolkit/commit/134aeed356f526cc5fc012184c80ec9e8accc62d) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Remove the synth-time check that a `Firewall` is in `us-east-1`. A firewall in another region now fails at deploy with AWS's own error.

## 2.1.0

### Minor Changes

- [#334](https://github.com/codedazur/toolkit/pull/334) [`67b4d13`](https://github.com/codedazur/toolkit/commit/67b4d138d2c4544634cbc5d28ef27d1cfbd1b445) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Add a `bucketName` prop to `FirewallLogBucket`, so a stack in another region can import the bucket by its name without `crossRegionReferences`. The name must start with `aws-waf-logs-`.

## 2.0.0

### Major Changes

- [#332](https://github.com/codedazur/toolkit/pull/332) [`328ea8d`](https://github.com/codedazur/toolkit/commit/328ea8deef3937080e164132ab215ab035e9b743) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Add the AWS `AWSManagedRulesLinuxRuleSet` and `AWSManagedRulesUnixRuleSet` managed rule groups to the defaults. They block attempts to access Linux system files and command injection.

- [#332](https://github.com/codedazur/toolkit/pull/332) [`a145996`](https://github.com/codedazur/toolkit/commit/a145996e35dd574dd1b5263dc8e476a68d943c37) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Configure logging with `FirewallLogging`. Replace `logging: { retention }` with `logging: FirewallLogging.toLogGroup({ retention })`. The `logGroup` property of `Firewall` is replaced by `loggingConfiguration`.

- [#332](https://github.com/codedazur/toolkit/pull/332) [`328ea8d`](https://github.com/codedazur/toolkit/commit/328ea8deef3937080e164132ab215ab035e9b743) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Rate limiting is now opt-in, because offices and campuses that share an IP address cause false positives. Pass `rateLimit: { limit: 3000 }` to keep the previous behavior. Remove `rateLimit: false`, which is no longer needed and no longer accepted.

### Minor Changes

- [#332](https://github.com/codedazur/toolkit/pull/332) [`328ea8d`](https://github.com/codedazur/toolkit/commit/328ea8deef3937080e164132ab215ab035e9b743) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Add `FirewallLogBucket`, an S3 bucket for firewall logs with an explicit expiration, which can be in any region, for example to keep logs in the EU. Pass it to a firewall with `logging: FirewallLogging.toBucket(bucket)`.

## 1.0.0

### Major Changes

- [#327](https://github.com/codedazur/toolkit/pull/327) [`fa5ce16`](https://github.com/codedazur/toolkit/commit/fa5ce16143f89b49cf7df53b9894212ccbb72c12) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Add the `Firewall` construct: an AWS WAF web ACL for CloudFront distributions with a per-IP rate limit and the AWS IP reputation, common and known-bad-inputs managed rule groups. The `authorization` and `cookie` headers are masked in the request data that WAF stores by default. The mode (block or count), rate limit, managed rule groups, custom rules and masking are configurable, and logging to CloudWatch Logs can be enabled with an explicit retention. Existing web ACLs can be imported with `Firewall.fromWebAclArn`.
