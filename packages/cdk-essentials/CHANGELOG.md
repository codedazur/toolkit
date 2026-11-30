# @codedazur/cdk-essentials

## 0.1.0

### Minor Changes

- [#340](https://github.com/codedazur/toolkit/pull/340) [`638714a`](https://github.com/codedazur/toolkit/commit/638714ad88b83755cf9ea14e766e6a12c2567f27) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Add the `@codedazur/cdk-essentials` package, with `importAcrossRegions` to use a value of a construct in another region without `crossRegionReferences`. The source stores the value in an SSM parameter in its own region, and a custom resource in the importing stack reads it on every deploy, so no Lambda functions are deployed in the region of the source.
