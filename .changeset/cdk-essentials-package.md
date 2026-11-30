---
"@codedazur/cdk-essentials": minor
---

Add the `@codedazur/cdk-essentials` package, with `importAcrossRegions` to use a value of a construct in another region without `crossRegionReferences`. The source stores the value in an SSM parameter in its own region, and a custom resource in the importing stack reads it on every deploy, so no Lambda functions are deployed in the region of the source.
