# @codedazur/cdk-docker-cluster

## 2.3.6

### Patch Changes

- Updated dependencies []:
  - @codedazur/cdk-site-distribution@2.3.1

## 2.3.5

### Patch Changes

- Updated dependencies [[`638714a`](https://github.com/codedazur/toolkit/commit/638714ad88b83755cf9ea14e766e6a12c2567f27)]:
  - @codedazur/cdk-site-distribution@2.3.0

## 2.3.4

### Patch Changes

- Updated dependencies []:
  - @codedazur/cdk-site-distribution@2.2.1

## 2.3.3

### Patch Changes

- Updated dependencies [[`134aeed`](https://github.com/codedazur/toolkit/commit/134aeed356f526cc5fc012184c80ec9e8accc62d)]:
  - @codedazur/cdk-site-distribution@2.2.0

## 2.3.2

### Patch Changes

- Updated dependencies []:
  - @codedazur/cdk-site-distribution@2.1.2

## 2.3.1

### Patch Changes

- Updated dependencies []:
  - @codedazur/cdk-site-distribution@2.1.1

## 2.3.0

### Minor Changes

- [#328](https://github.com/codedazur/toolkit/pull/328) [`8dde938`](https://github.com/codedazur/toolkit/commit/8dde9384190eb135972548e596d32542ddd884b0) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - The load balancer is now internal and connected to the CloudFront distribution as a VPC origin, so it can only be reached through the distribution. Upgrading an existing deployment replaces the load balancer, its listener and its target group.

### Patch Changes

- Updated dependencies [[`fa5ce16`](https://github.com/codedazur/toolkit/commit/fa5ce16143f89b49cf7df53b9894212ccbb72c12)]:
  - @codedazur/cdk-site-distribution@2.1.0

## 2.2.0

### Minor Changes

- [`046537d`](https://github.com/codedazur/toolkit/commit/046537dc2e7a6cb58703b2c058564a6eacef2008) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Add `logging` configuration option with `retention` to `ServiceProps`.

## 2.1.1

### Patch Changes

- [`788c34a`](https://github.com/codedazur/toolkit/commit/788c34a5c321fcc1d6ebf831365111f4d8fb5573) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Promote `containerInsights` prop to top level.

## 2.1.0

### Minor Changes

- [`f361c4c`](https://github.com/codedazur/toolkit/commit/f361c4cbf2974360c9eeec0feb04c9c2cc33b730) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Add support for Container Insights on ECS clusters (`cluster.containerInsights`) and custom health checks on ALB target groups (`service.healthCheck`).

## 2.0.0

### Major Changes

- [`4f12708`](https://github.com/codedazur/toolkit/commit/4f12708f7b35ce7e96af62c10a6f637e347c3c69) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Custom domain names with external DNS registry are now supported. A HostedZone will no longer be looked up and must be provided instead if needed.

### Patch Changes

- Updated dependencies [[`4f12708`](https://github.com/codedazur/toolkit/commit/4f12708f7b35ce7e96af62c10a6f637e347c3c69)]:
  - @codedazur/cdk-site-distribution@2.0.0

## 1.1.2

### Patch Changes

- [`2734c9d`](https://github.com/codedazur/toolkit/commit/2734c9d2f1a6fbdbae8e7d676b1e06437200df23) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Props are now marked as readonly.

- [`62b823b`](https://github.com/codedazur/toolkit/commit/62b823bfb366f0b7b037b0485aafe7084fe3743f) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Following a CDK update, the cache policy and origin request policy are now created as constructs instead of using a simple object.

- Updated dependencies [[`2734c9d`](https://github.com/codedazur/toolkit/commit/2734c9d2f1a6fbdbae8e7d676b1e06437200df23)]:
  - @codedazur/cdk-site-distribution@1.0.2

## 1.1.1

### Patch Changes

- [`b24894a`](https://github.com/codedazur/toolkit/commit/b24894a2de01e596669c2b5aca51bc0b28533106) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Mark the package as side-effect-free for tree shaking.

- Updated dependencies [[`b24894a`](https://github.com/codedazur/toolkit/commit/b24894a2de01e596669c2b5aca51bc0b28533106)]:
  - @codedazur/cdk-site-distribution@1.0.1

## 1.1.0

### Minor Changes

- [`5a3a979`](https://github.com/codedazur/toolkit/commit/5a3a979ed8de855f6ef4d410eed95db2230e0b2e) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Autoscaling thresholds and cooldowns can now be configured.

### Patch Changes

- [`78a1ab2`](https://github.com/codedazur/toolkit/commit/78a1ab2f853f66480ff7b240d083aa22883471ab) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - If a minimum and maximum task count is provided, the cluster will now autoscale at 75% cpu or memory utilization by default.

## 1.0.0

### Major Changes

- [`fa32d93`](https://github.com/codedazur/toolkit/commit/fa32d934b57d6d3aab563881bfaf25b701d35437) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - If you provide your own distribution domain names, the `ARecord` resources now automatically delete existing records with the same name to prevent clashes with the least amount of downtime and manual work. Any existing domains will need to be removed and re-deployed once to make this work.
- Updated dependencies [[`fa32d93`](https://github.com/codedazur/toolkit/commit/fa32d934b57d6d3aab563881bfaf25b701d35437)]:
  - @codedazur/cdk-site-distribution@1.0.0

## 0.9.9

### Patch Changes

- Updated dependencies [[`0cb5427`](https://github.com/codedazur/toolkit/commit/0cb5427497b00982e084df1a7c8cda29fa6eab33)]:
  - @codedazur/cdk-site-distribution@0.6.1

## 0.9.8

### Patch Changes

- Updated dependencies [[`a1e21fa`](https://github.com/codedazur/toolkit/commit/a1e21faf3bb700e9ba6b92cbac345f696e19dd03)]:
  - @codedazur/cdk-site-distribution@0.6.0

## 0.9.7

### Patch Changes

- [#296](https://github.com/codedazur/toolkit/pull/296) [`ed9f7e6`](https://github.com/codedazur/toolkit/commit/ed9f7e62e0f1a53d34356963ac9bcfab77219b45) Thanks [@rickootes](https://github.com/rickootes)! - Correct typo in autoscaling configuration.

## 0.9.6

### Patch Changes

- [`315085a`](https://github.com/codedazur/toolkit/commit/315085a029c6f0f2f71b1a48ea223b0b78d316aa) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - The DockerCluster's site distribution attribute was renamed.

- Updated dependencies [[`315085a`](https://github.com/codedazur/toolkit/commit/315085a029c6f0f2f71b1a48ea223b0b78d316aa)]:
  - @codedazur/cdk-site-distribution@0.5.3

## 0.9.5

### Patch Changes

- Updated dependencies [[`ddef1e0`](https://github.com/codedazur/toolkit/commit/361f03c2aafe7a2bc04789b433c99ca79350da2a)]:
  - @codedazur/cdk-site-distribution@0.5.2

## 0.9.4

### Patch Changes

- [`55ddf9b`](https://github.com/codedazur/toolkit/commit/55ddf9b6d47be519a7ad7a932d20ec1526b5d1e2) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - THe default cache and origin request policies were simplified.

## 0.9.3

### Patch Changes

- Updated dependencies [[`ddef1e0`](https://github.com/codedazur/toolkit/commit/386a7c9615180fe642ea240ce7a90086d9a4b744)]:
  - @codedazur/cdk-site-distribution@0.5.1

## 0.9.2

### Patch Changes

- Updated dependencies [[`ddef1e0`](https://github.com/codedazur/toolkit/commit/ddef1e023538d35ecf637a30e654f10ebb06d8d2)]:
  - @codedazur/cdk-site-distribution@0.5.0

## 0.9.1

### Patch Changes

- [`afec6fd`](https://github.com/codedazur/toolkit/commit/afec6fdb40cfbbb4dc118c2fa6caacf1345f7875) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - The distribution props are no longer overridden.

## 0.9.0

### Minor Changes

- [`c8d5f0b`](https://github.com/codedazur/toolkit/commit/c8d5f0b86cb3eb1677d51a4531e8bcc948f8ea4b) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - All HTTP methods are now allowed by default.

### Patch Changes

- Updated dependencies [[`7d709c8`](https://github.com/codedazur/toolkit/commit/7d709c8be6ea8b0573443e9cc138d7b909412a30)]:
  - @codedazur/cdk-site-distribution@0.4.0

## 0.8.0

### Minor Changes

- [`d557d82`](https://github.com/codedazur/toolkit/commit/d557d822ffe8e42b0907f1d4e1a2b243f3430674) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - The AllViewer origin request policy is now used by default.

### Patch Changes

- Updated dependencies [[`d557d82`](https://github.com/codedazur/toolkit/commit/d557d822ffe8e42b0907f1d4e1a2b243f3430674)]:
  - @codedazur/cdk-site-distribution@0.3.0

## 0.7.0

### Minor Changes

- [`4f8716c`](https://github.com/codedazur/toolkit/commit/4f8716c534265493e708ede8239bd47d38ff83a4) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - The cache policy now defaults to the recommended policy for an Application Load Balancer origin.

### Patch Changes

- Updated dependencies [[`4f8716c`](https://github.com/codedazur/toolkit/commit/4f8716c534265493e708ede8239bd47d38ff83a4), [`4f8716c`](https://github.com/codedazur/toolkit/commit/4f8716c534265493e708ede8239bd47d38ff83a4)]:
  - @codedazur/cdk-site-distribution@0.2.0

## 0.6.4

### Patch Changes

- Updated dependencies [[`fdbd655`](https://github.com/codedazur/toolkit/commit/fdbd65536edc88074817e9256f99f30a5e1c3680)]:
  - @codedazur/cdk-site-distribution@0.1.6

## 0.6.3

### Patch Changes

- Updated dependencies [[`1c02632`](https://github.com/codedazur/toolkit/commit/1c026324d77c3ebeb81f9722a41a88cf8947d2c0)]:
  - @codedazur/cdk-site-distribution@0.1.5

## 0.6.2

### Patch Changes

- [`0f0bad2`](https://github.com/codedazur/toolkit/commit/0f0bad20fec5c212979b24f1c67d7cbf5427c016) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - The load blancer is now internet-facing.

- Updated dependencies [[`58b894d`](https://github.com/codedazur/toolkit/commit/58b894d62bfd01f852233a95b75ffa538a5bc7f1)]:
  - @codedazur/cdk-site-distribution@0.1.4

## 0.6.1

### Patch Changes

- Updated dependencies [[`1296f15`](https://github.com/codedazur/toolkit/commit/1296f15e14e538c4a64f827435335251c547940e)]:
  - @codedazur/cdk-site-distribution@0.1.3

## 0.6.0

### Minor Changes

- [`4bbe16d`](https://github.com/codedazur/toolkit/commit/4bbe16ddf6880fa33649d70f45144e8c7d7c82de) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Container environment and secrets are now supported.

## 0.5.2

### Patch Changes

- [`49582be`](https://github.com/codedazur/toolkit/commit/49582be94f1f39d57a359fb2ae69c303f0503871) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Updated dependencies.

## 0.5.1

### Patch Changes

- [`d9e51b0`](https://github.com/codedazur/toolkit/commit/d9e51b0e2fb36d64c641ae341124b0fb2bd298df) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - An unused certificate resource was removed.

- Updated dependencies [[`d9e51b0`](https://github.com/codedazur/toolkit/commit/d9e51b0e2fb36d64c641ae341124b0fb2bd298df)]:
  - @codedazur/cdk-site-distribution@0.1.2

## 0.5.0

### Minor Changes

- [`d1f3d51`](https://github.com/codedazur/toolkit/commit/d1f3d512d31d659ffdc115147d9631057fe8d073) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Support for a custom domain name was added.

### Patch Changes

- [`17034ee`](https://github.com/codedazur/toolkit/commit/17034ee5fcbc026fc779a12130572d515d2b8298) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Dependency versions were made explicit.

- [`737fe0d`](https://github.com/codedazur/toolkit/commit/737fe0ddd4d353db1e005d2dab886a4a60bc02d8) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - The build environment prop was renamed to arguments.

- Updated dependencies [[`17034ee`](https://github.com/codedazur/toolkit/commit/17034ee5fcbc026fc779a12130572d515d2b8298), [`d1f3d51`](https://github.com/codedazur/toolkit/commit/d1f3d512d31d659ffdc115147d9631057fe8d073)]:
  - @codedazur/cdk-site-distribution@0.1.0

## 0.4.0

### Minor Changes

- [`17d19aea004254b214364caef8fa02f9a6019f8f`](https://github.com/codedazur/toolkit/commit/17d19aea004254b214364caef8fa02f9a6019f8f) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Buildtime and runtime environment variables are now supported.

## 0.3.0

### Minor Changes

- [`65df2eb3de20375752533b8cb8bdca4e80d90b26`](https://github.com/codedazur/toolkit/commit/65df2eb3de20375752533b8cb8bdca4e80d90b26) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Support an explicit Dockerfile path relative to the build context.

### Patch Changes

- [`159c44ca20e60328695f18423bbffbadd7d31295`](https://github.com/codedazur/toolkit/commit/159c44ca20e60328695f18423bbffbadd7d31295) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - The CDK output directory is now ignored by default.

## 0.2.0

### Minor Changes

- [`603c25a`](https://github.com/codedazur/toolkit/commit/603c25a4e1920c0ac50c83742c1384f7cca5653b) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - The DockerCluster now supports auto-scaling.

## 0.1.0

### Minor Changes

- [`bcb3361`](https://github.com/codedazur/toolkit/commit/bcb33613b40edcfb0097d961fa16511035c18b83) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Experimental release.
