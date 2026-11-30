---
"@codedazur/cdk-firewall": patch
---

`importInto` now uses `importAcrossRegions` from `@codedazur/cdk-essentials`. The SSM parameter is renamed from `/cdk-firewall/<id>/web-acl-arn` to `/cdk-essentials/<id>/WebAclArn`, so the next deploy replaces the parameter and the custom resource that reads it. The web ACL and its associations don't change.
