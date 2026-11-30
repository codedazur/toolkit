# @codedazur/cdk-next-app

## 2.1.6

### Patch Changes

- Updated dependencies []:
  - @codedazur/cdk-docker-cluster@2.3.6

## 2.1.5

### Patch Changes

- Updated dependencies []:
  - @codedazur/cdk-docker-cluster@2.3.5

## 2.1.4

### Patch Changes

- Updated dependencies []:
  - @codedazur/cdk-docker-cluster@2.3.4

## 2.1.3

### Patch Changes

- Updated dependencies []:
  - @codedazur/cdk-docker-cluster@2.3.3

## 2.1.2

### Patch Changes

- Updated dependencies []:
  - @codedazur/cdk-docker-cluster@2.3.2

## 2.1.1

### Patch Changes

- Updated dependencies []:
  - @codedazur/cdk-docker-cluster@2.3.1

## 2.1.0

### Minor Changes

- [#328](https://github.com/codedazur/toolkit/pull/328) [`8dde938`](https://github.com/codedazur/toolkit/commit/8dde9384190eb135972548e596d32542ddd884b0) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - The load balancer is now internal and connected to the CloudFront distribution as a VPC origin, so it can only be reached through the distribution. Upgrading an existing deployment replaces the load balancer, its listener and its target group.

### Patch Changes

- Updated dependencies [[`8dde938`](https://github.com/codedazur/toolkit/commit/8dde9384190eb135972548e596d32542ddd884b0)]:
  - @codedazur/cdk-docker-cluster@2.3.0

## 2.0.3

### Patch Changes

- Updated dependencies [[`046537d`](https://github.com/codedazur/toolkit/commit/046537dc2e7a6cb58703b2c058564a6eacef2008)]:
  - @codedazur/cdk-docker-cluster@2.2.0

## 2.0.2

### Patch Changes

- Updated dependencies [[`788c34a`](https://github.com/codedazur/toolkit/commit/788c34a5c321fcc1d6ebf831365111f4d8fb5573)]:
  - @codedazur/cdk-docker-cluster@2.1.1

## 2.0.1

### Patch Changes

- Updated dependencies [[`f361c4c`](https://github.com/codedazur/toolkit/commit/f361c4cbf2974360c9eeec0feb04c9c2cc33b730)]:
  - @codedazur/cdk-docker-cluster@2.1.0

## 2.0.0

### Major Changes

- [`4f12708`](https://github.com/codedazur/toolkit/commit/4f12708f7b35ce7e96af62c10a6f637e347c3c69) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Custom domain names with external DNS registry are now supported. A HostedZone will no longer be looked up and must be provided instead if needed.

### Patch Changes

- Updated dependencies [[`4f12708`](https://github.com/codedazur/toolkit/commit/4f12708f7b35ce7e96af62c10a6f637e347c3c69)]:
  - @codedazur/cdk-docker-cluster@2.0.0

## 1.1.2

### Patch Changes

- [`9546c16`](https://github.com/codedazur/toolkit/commit/9546c1604999d28552cda24cb998dae0e5d5cbe3) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Cache policies are now configured for the Next.js application.

- Updated dependencies [[`2734c9d`](https://github.com/codedazur/toolkit/commit/2734c9d2f1a6fbdbae8e7d676b1e06437200df23), [`62b823b`](https://github.com/codedazur/toolkit/commit/62b823bfb366f0b7b037b0485aafe7084fe3743f)]:
  - @codedazur/cdk-docker-cluster@1.1.2

## 1.1.1

### Patch Changes

- [`b24894a`](https://github.com/codedazur/toolkit/commit/b24894a2de01e596669c2b5aca51bc0b28533106) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Mark the package as side-effect-free for tree shaking.

- Updated dependencies [[`b24894a`](https://github.com/codedazur/toolkit/commit/b24894a2de01e596669c2b5aca51bc0b28533106)]:
  - @codedazur/cdk-docker-cluster@1.1.1

## 1.1.0

### Minor Changes

- Updated dependencies [[`88cf62c`](https://github.com/codedazur/toolkit/commit/88cf62c2f09ccd5a9d202a42f1c2a8405ec50ad0)]:
  - @codedazur/cdk-docker-cluster@1.1.0

## 1.0.0

### Major Changes

- [`fa32d93`](https://github.com/codedazur/toolkit/commit/fa32d934b57d6d3aab563881bfaf25b701d35437) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - If you provide your own distribution domain names, the `ARecord` resources now automatically delete existing records with the same name to prevent clashes with the least amount of downtime and manual work. Any existing domains will need to be removed and re-deployed once to make this work.
- Updated dependencies [[`fa32d93`](https://github.com/codedazur/toolkit/commit/fa32d934b57d6d3aab563881bfaf25b701d35437)]:
  - @codedazur/cdk-docker-cluster@1.0.0

## 0.3.7

### Patch Changes

- Updated dependencies [[`0cb5427`](https://github.com/codedazur/toolkit/commit/0cb5427497b00982e084df1a7c8cda29fa6eab33)]:
  - @codedazur/cdk-docker-cluster@0.9.9

## 0.3.6

### Patch Changes

- Updated dependencies [[`4409c40`](https://github.com/codedazur/toolkit/commit/4409c402a34f6102b136263c4b53746a4c1ccf0a)]:
  - @codedazur/cdk-docker-cluster@0.9.8

## 0.3.5

### Patch Changes

- Updated dependencies [[`0677286`](https://github.com/codedazur/toolkit/commit/067728639f61c225902795016f35540a1822e678)]:
  - @codedazur/cdk-docker-cluster@0.9.7

## 0.3.4

### Patch Changes

- Updated dependencies [[`315085a`](https://github.com/codedazur/toolkit/commit/315085a029c6f0f2f71b1a48ea223b0b78d316aa)]:
  - @codedazur/cdk-docker-cluster@0.9.6

## 0.3.3

### Patch Changes

- Updated dependencies [[`361f03c`](https://github.com/codedazur/toolkit/commit/361f03c2aafe7a2bc04789b433c99ca79350da2a)]:
  - @codedazur/cdk-docker-cluster@0.9.5

## 0.3.2

### Patch Changes

- [`55ddf9b`](https://github.com/codedazur/toolkit/commit/55ddf9b6d47be519a7ad7a932d20ec1526b5d1e2) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - The default api behavior is no longer overridden.

- Updated dependencies [[`55ddf9b`](https://github.com/codedazur/toolkit/commit/55ddf9b6d47be519a7ad7a932d20ec1526b5d1e2)]:
  - @codedazur/cdk-docker-cluster@0.9.4

## 0.3.1

### Patch Changes

- Updated dependencies [[`386a7c9`](https://github.com/codedazur/toolkit/commit/386a7c9615180fe642ea240ce7a90086d9a4b744)]:
  - @codedazur/cdk-docker-cluster@0.9.3

## 0.3.0

### Minor Changes

- [`ddef1e0`](https://github.com/codedazur/toolkit/commit/ddef1e023538d35ecf637a30e654f10ebb06d8d2) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Authentication is now disabled by default for the API route, even if authentication is prvided for the default behavior.

### Patch Changes

- Updated dependencies []:
  - @codedazur/cdk-docker-cluster@0.9.2

## 0.2.12

### Patch Changes

- Updated dependencies [[`afec6fd`](https://github.com/codedazur/toolkit/commit/afec6fdb40cfbbb4dc118c2fa6caacf1345f7875)]:
  - @codedazur/cdk-docker-cluster@0.9.1

## 0.2.11

### Patch Changes

- Updated dependencies [[`c8d5f0b`](https://github.com/codedazur/toolkit/commit/c8d5f0b86cb3eb1677d51a4531e8bcc948f8ea4b)]:
  - @codedazur/cdk-docker-cluster@0.9.0

## 0.2.10

### Patch Changes

- Updated dependencies [[`d557d82`](https://github.com/codedazur/toolkit/commit/d557d822ffe8e42b0907f1d4e1a2b243f3430674)]:
  - @codedazur/cdk-docker-cluster@0.8.0

## 0.2.9

### Patch Changes

- Updated dependencies [[`4f8716c`](https://github.com/codedazur/toolkit/commit/4f8716c534265493e708ede8239bd47d38ff83a4)]:
  - @codedazur/cdk-docker-cluster@0.7.0

## 0.2.8

### Patch Changes

- Updated dependencies [[`fdbd655`](https://github.com/codedazur/toolkit/commit/fdbd65536edc88074817e9256f99f30a5e1c3680)]:
  - @codedazur/cdk-docker-cluster@0.6.4

## 0.2.7

### Patch Changes

- Updated dependencies [[`1c02632`](https://github.com/codedazur/toolkit/commit/1c026324d77c3ebeb81f9722a41a88cf8947d2c0)]:
  - @codedazur/cdk-docker-cluster@0.6.3

## 0.2.6

### Patch Changes

- Updated dependencies [[`58b894d`](https://github.com/codedazur/toolkit/commit/58b894d62bfd01f852233a95b75ffa538a5bc7f1)]:
  - @codedazur/cdk-docker-cluster@0.6.2

## 0.2.5

### Patch Changes

- [`4bbe16d`](https://github.com/codedazur/toolkit/commit/4bbe16ddf6880fa33649d70f45144e8c7d7c82de) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Props were updated to match DockerCluster.

- Updated dependencies [[`4bbe16d`](https://github.com/codedazur/toolkit/commit/4bbe16ddf6880fa33649d70f45144e8c7d7c82de)]:
  - @codedazur/cdk-docker-cluster@0.6.0

## 0.2.4

### Patch Changes

- [`49582be`](https://github.com/codedazur/toolkit/commit/49582be94f1f39d57a359fb2ae69c303f0503871) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Updated dependencies.

- Updated dependencies [[`49582be`](https://github.com/codedazur/toolkit/commit/49582be94f1f39d57a359fb2ae69c303f0503871)]:
  - @codedazur/cdk-docker-cluster@0.5.2

## 0.2.3

### Patch Changes

- [`17034ee`](https://github.com/codedazur/toolkit/commit/17034ee5fcbc026fc779a12130572d515d2b8298) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Dependency versions were made explicit.

- Updated dependencies [[`d1f3d51`](https://github.com/codedazur/toolkit/commit/d1f3d512d31d659ffdc115147d9631057fe8d073), [`17034ee`](https://github.com/codedazur/toolkit/commit/17034ee5fcbc026fc779a12130572d515d2b8298), [`737fe0d`](https://github.com/codedazur/toolkit/commit/737fe0ddd4d353db1e005d2dab886a4a60bc02d8)]:
  - @codedazur/cdk-docker-cluster@0.5.0

## 0.2.2

### Patch Changes

- [`17d19aea004254b214364caef8fa02f9a6019f8f`](https://github.com/codedazur/toolkit/commit/17d19aea004254b214364caef8fa02f9a6019f8f) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - The version of the DockerCluster dependency is now explicit.

- Updated dependencies [[`17d19aea004254b214364caef8fa02f9a6019f8f`](https://github.com/codedazur/toolkit/commit/17d19aea004254b214364caef8fa02f9a6019f8f)]:
  - @codedazur/cdk-docker-cluster@0.4.0

## 0.2.1

### Patch Changes

- [`4aad27259400d8c8c4fd6825ee20ef970b6ad718`](https://github.com/codedazur/toolkit/commit/4aad27259400d8c8c4fd6825ee20ef970b6ad718) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - The construct name was corrected.

## 0.2.0

### Minor Changes

- [`36a8727`](https://github.com/codedazur/toolkit/commit/36a87277e9150970420b6ac046f297653f95f087) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - The NextApp now uses a DockerCluster instead of an AmplifyApp. This completely changes the entire infrastructure and is a major breaking change.

### Patch Changes

- Updated dependencies [[`bcb3361`](https://github.com/codedazur/toolkit/commit/bcb33613b40edcfb0097d961fa16511035c18b83)]:
  - @codedazur/cdk-docker-cluster@0.1.0

## 0.1.0

### Minor Changes

- [`dd2a6c9`](https://github.com/codedazur/toolkit/commit/dd2a6c9934b9b0ad2fb63e45e963d94d3ebf6dca) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Transpile TypeScript to CJS and ESM.

### Patch Changes

- Updated dependencies [[`dd2a6c9`](https://github.com/codedazur/toolkit/commit/dd2a6c9934b9b0ad2fb63e45e963d94d3ebf6dca)]:
  - @codedazur/cdk-amplify-app@0.1.0

## 0.0.2

### Patch Changes

- [`43029b6`](https://github.com/codedazur/toolkit/commit/43029b6f7d19422d889c0c608efd0064d584c2f3) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - Added a main index file.

## 0.0.1

### Patch Changes

- [#56](https://github.com/codedazur/toolkit/pull/56) [`61acacd`](https://github.com/codedazur/toolkit/commit/61acacd74af2bae5ec151df37dd7229f892d91ee) Thanks [@thijsdaniels](https://github.com/thijsdaniels)! - add NextApp CDK construct

- Updated dependencies [[`6a7da43`](https://github.com/codedazur/toolkit/commit/6a7da43a389d6e45740eea9d77f6e993340cb05c)]:
  - @codedazur/cdk-amplify-app@0.0.1
