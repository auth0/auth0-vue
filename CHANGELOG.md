# Change Log

## [v2.16.0](https://github.com/auth0/auth0-vue/tree/v2.16.0) (2026-12-18)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.15.0...v2.16.0)

**Added**
- feat(myaccount): add password management support [\#818](https://github.com/auth0/auth0-vue/pull/818) ([siddhikotak](https://github.com/siddhikotak))

**Note:** this release includes auth0-spa-js 2.32.0, so an empty, missing or malformed `domain` now throws when the plugin is installed (`app.use(createAuth0(...))`), instead of failing on the first request.

## [v2.15.0](https://github.com/auth0/auth0-vue/tree/v2.15.0) (2026-12-02)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.14.0...v2.15.0)

**Added**
- feat: export NetworkError and TimeoutError from auth0-spa-js [\#801](https://github.com/auth0/auth0-vue/pull/801) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

**Note:** this release includes auth0-spa-js 2.31.0, so token request timeouts now throw `TimeoutError` with the message `Timeout`. `NetworkError` and `TimeoutError` both extend `GenericError`, so catch-all `instanceof GenericError` checks now match them.

## [v2.14.0](https://github.com/auth0/auth0-vue/tree/v2.14.0) (2026-11-17)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.13.0...v2.14.0)

**Added**
- feat: add revokeRefreshToken functionality and update documentation [\#778](https://github.com/auth0/auth0-vue/pull/778) ([siddhikotak](https://github.com/siddhikotak))

## [v2.13.0](https://github.com/auth0/auth0-vue/tree/v2.13.0) (2026-10-30)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.12.0...v2.13.0)

**Added**
- feat(myaccount): add getUserProfile and updateUserProfile methods [\#772](https://github.com/auth0/auth0-vue/pull/772) ([siddhikotak](https://github.com/siddhikotak))

## [v2.12.0](https://github.com/auth0/auth0-vue/tree/v2.12.0) (2026-10-23)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.11.0...v2.12.0)

**Added**
- feat: add identifier verification support for passkey signup [\#763](https://github.com/auth0/auth0-vue/pull/763) ([siddhikotak](https://github.com/siddhikotak))

## [v2.11.0](https://github.com/auth0/auth0-vue/tree/v2.11.0) (2026-09-28)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.10.0...v2.11.0)

**Added**
- feat(experiment-center): add Experiment Center variant override support [\#731](https://github.com/auth0/auth0-vue/pull/731) ([siddhikotak](https://github.com/siddhikotak))

## [v2.10.0](https://github.com/auth0/auth0-vue/tree/v2.10.0) (2026-09-17)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.9.0...v2.10.0)

**Added**
- feat: add Enterprise Connect support [\#713](https://github.com/auth0/auth0-vue/pull/713) ([gyaneshgouraw](https://github.com/gyaneshgouraw))
- docs: Document Ephemeral Sessions limitation [\#670](https://github.com/auth0/auth0-vue/pull/670) ([NandanPrabhu](https://github.com/NandanPrabhu))

**Fixed**
- ⚠️ **BREAKING** fix: align getAccessTokenSilently return type with auth0-spa-js [\#722](https://github.com/auth0/auth0-vue/pull/722) ([gyaneshgouraw](https://github.com/gyaneshgouraw))

## [v2.9.0](https://github.com/auth0/auth0-vue/tree/v2.9.0) (2026-07-20)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.8.0...v2.9.0)

**Added**
- feat: add support for Online Access (Online Refresh Tokens) [\#636](https://github.com/auth0/auth0-vue/pull/636) ([NandanPrabhu](https://github.com/NandanPrabhu))

## [v2.8.0](https://github.com/auth0/auth0-vue/tree/v2.8.0) (2026-07-03)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.7.0...v2.8.0)

**Added**
- feat: add Passkeys and MyAccount API support [\#628](https://github.com/auth0/auth0-vue/pull/628) ([cschetan77](https://github.com/cschetan77))

## [v2.7.0](https://github.com/auth0/auth0-vue/tree/v2.7.0) (2026-05-07)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.6.1...v2.7.0)

**Added**
- feat: add custom token exchange support [\#618](https://github.com/auth0/auth0-vue/pull/618) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

**Fixed**
- fix: respect appState.target when no router is present [\#619](https://github.com/auth0/auth0-vue/pull/619) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

## [v2.6.1](https://github.com/auth0/auth0-vue/tree/v2.6.1) (2026-05-04)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.6.0...v2.6.1)

**Fixed**
- fix: ensure to use pathname instead of '/' when clearing query parameters [\#544](https://github.com/auth0/auth0-vue/pull/544) ([frederikprijck](https://github.com/frederikprijck))
- fix: merge appState in Auth Guard [\#543](https://github.com/auth0/auth0-vue/pull/543) ([frederikprijck](https://github.com/frederikprijck))

## [v2.6.0](https://github.com/auth0/auth0-vue/tree/v2.6.0) (2026-04-28)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.5.0...v2.6.0)

**Added**
- feat: add Multi-Factor Authentication (MFA) support [\#602](https://github.com/auth0/auth0-vue/pull/602) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))
- feat: add support for vue-router v5 [\#541](https://github.com/auth0/auth0-vue/pull/541) ([frederikprijck](https://github.com/frederikprijck))

## [v2.5.0](https://github.com/auth0/auth0-vue/tree/v2.5.0) (2025-12-12)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.4.0...v2.5.0)

**Added**
- feat: add DPoP support with fetcher API [\#500](https://github.com/auth0/auth0-vue/pull/500) ([yogeshchoudhary147](https://github.com/yogeshchoudhary147))

## [v2.4.0](https://github.com/auth0/auth0-vue/tree/v2.4.0) (2024-12-02)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.3.3...v2.4.0)

**Added**
- added RL workflow [\#428](https://github.com/auth0/auth0-vue/pull/428) ([tusharpandey13](https://github.com/tusharpandey13))

**Changed**
- ci: changed pull_request_target to pull_request and removed the authorize step [\#420](https://github.com/auth0/auth0-vue/pull/420) ([desusai7](https://github.com/desusai7))
- Update codeowner file with new GitHub team name [\#416](https://github.com/auth0/auth0-vue/pull/416) ([stevenwong-okta](https://github.com/stevenwong-okta))
- Bump vue from 3.3.12 to 3.3.13 [\#348](https://github.com/auth0/auth0-vue/pull/348) ([dependabot[bot]](https://github.com/apps/dependabot))
- Bump vue from 3.3.11 to 3.3.12 [\#347](https://github.com/auth0/auth0-vue/pull/347) ([dependabot[bot]](https://github.com/apps/dependabot))
- Bump eslint from 8.55.0 to 8.56.0 [\#346](https://github.com/auth0/auth0-vue/pull/346) ([dependabot[bot]](https://github.com/apps/dependabot))
- Bump browserstack-cypress-cli from 1.27.0 to 1.28.0 [\#342](https://github.com/auth0/auth0-vue/pull/342) ([dependabot[bot]](https://github.com/apps/dependabot))
- Bump github/codeql-action from 2 to 3 [\#343](https://github.com/auth0/auth0-vue/pull/343) ([dependabot[bot]](https://github.com/apps/dependabot))
- Bump rollup-plugin-visualizer from 5.10.0 to 5.11.0 [\#338](https://github.com/auth0/auth0-vue/pull/338) ([dependabot[bot]](https://github.com/apps/dependabot))

**Fixed**
- chore: use declare module 'vue' to fix type issues [\#419](https://github.com/auth0/auth0-vue/pull/419) ([andreasgangso](https://github.com/andreasgangso))
- Update automated release process to latest version [\#344](https://github.com/auth0/auth0-vue/pull/344) ([frederikprijck](https://github.com/frederikprijck))
- Use outputs for capturing release-notes [\#341](https://github.com/auth0/auth0-vue/pull/341) ([frederikprijck](https://github.com/frederikprijck))
- Ensure tag-exists action works as intended [\#340](https://github.com/auth0/auth0-vue/pull/340) ([frederikprijck](https://github.com/frederikprijck))
- Align release process by supporting release-directory [\#339](https://github.com/auth0/auth0-vue/pull/339) ([frederikprijck](https://github.com/frederikprijck))

## [v2.3.3](https://github.com/auth0/auth0-vue/tree/v2.3.3) (2023-12-11)
[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.3.2...v2.3.3)

**Changed**
- Update Auth0-SPA-JS to latest version [\#335](https://github.com/auth0/auth0-vue/pull/335) ([frederikprijck](https://github.com/frederikprijck))

## [v2.3.2](https://github.com/auth0/auth0-vue/tree/v2.3.2) (2023-10-31)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.3.1...v2.3.2)

**Fixed**

- Use export type and import type to allow verbatimModuleSyntax [\#303](https://github.com/auth0/auth0-vue/pull/303) ([frederikprijck](https://github.com/frederikprijck))

## [v2.3.1](https://github.com/auth0/auth0-vue/tree/v2.3.1) (2023-08-22)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.3.0...v2.3.1)

**Fixed**

- bump auth0-spa-js to latest version [\#253](https://github.com/auth0/auth0-vue/pull/253) ([frederikprijck](https://github.com/frederikprijck))

## [v2.3.0](https://github.com/auth0/auth0-vue/tree/v2.3.0) (2023-07-24)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.2.1...v2.3.0)

**Added**

- Support Organization Name [\#242](https://github.com/auth0/auth0-vue/pull/242) ([frederikprijck](https://github.com/frederikprijck))

**Changed**

- Avoid using readonly for public exposed reactive properties [\#243](https://github.com/auth0/auth0-vue/pull/243) ([frederikprijck](https://github.com/frederikprijck))

## [v2.2.1](https://github.com/auth0/auth0-vue/tree/v2.2.1) (2023-07-07)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.2.0...v2.2.1)

**Fixed**

- Improve TypeScript types when using strict set to true [\#235](https://github.com/auth0/auth0-vue/pull/235) ([frederikprijck](https://github.com/frederikprijck))

## [v2.2.0](https://github.com/auth0/auth0-vue/tree/v2.2.0) (2023-04-06)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.1.0...v2.2.0)

**Added**

- Gracefully handle errors upon plugin installation [\#224](https://github.com/auth0/auth0-vue/pull/224) ([frederikprijck](https://github.com/frederikprijck))

## [v2.1.0](https://github.com/auth0/auth0-vue/tree/v2.1.0) (2023-03-10)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.0.2...v2.1.0)

**Added**

- Add RedirectLoginOptions to createAuthGuard [\#209](https://github.com/auth0/auth0-vue/pull/209) ([june07](https://github.com/june07))

**Fixed**

- Correctly expose SDK API from CJS bundle [\#219](https://github.com/auth0/auth0-vue/pull/219) ([frederikprijck](https://github.com/frederikprijck))

## [v2.0.2](https://github.com/auth0/auth0-vue/tree/v2.0.2) (2023-02-22)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.0.1...v2.0.2)

**Fixed**

- Map redirect_uri on config to authorizationParams [\#211](https://github.com/auth0/auth0-vue/pull/211) ([ewanharris](https://github.com/ewanharris))

## [v2.0.1](https://github.com/auth0/auth0-vue/tree/v2.0.1) (2023-01-31)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v2.0.0...v2.0.1)

**Fixed**

- Add exports field to package.json [\#201](https://github.com/auth0/auth0-vue/pull/201) ([frederikprijck](https://github.com/frederikprijck))

## [v2.0.0](https://github.com/auth0/auth0-vue/tree/v2.0.0-beta.0) (2023-01-19)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v1.0.3...v2.0.0)

Auth0-Vue v2 includes many significant changes compared to v1:

- Remove polyfills from bundles
- Introduce `authorizationParams` and `logoutParams` to hold properties sent to Auth0
- Remove `buildAuthorizeUrl` and `buildLogoutUrl`
- Remove `redirectMethod`, and replace by `openUrl`
- Remove `localOnly` from `logout` in favor of `openUrl`
- Rework `ignoreCache` to `cacheMode` and introduce `cache-only`
- Use form-encoded data by default
- Do not fallback to refreshing tokens via iframe method by default
- Remove `advancedOptions.defaultScope` and replace with `scope`

As with any major version bump, v2 of Auth0-Vue contains a set of breaking changes. **Please review [the migration guide](./MIGRATION_GUIDE.md) thoroughly to understand the changes required to migrate your application to v2.**

## [v1.0.3](https://github.com/auth0/auth0-vue/tree/v1.0.3) (2023-01-12)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v1.0.2...v1.0.3)

**Security**

- Upgrade @auth0/auth0-spa-js to 1.22.6 [\#191](https://github.com/auth0/auth0-vue/pull/191) ([ewanharris](https://github.com/ewanharris))

This patch release is identical to `1.0.2` but has been released to ensure tooling no longer detects a vulnerable version of jsonwebtoken being used by `@auth0/auth0-spa-js`.

Even though `1.22.5` of `@auth0/auth0-spa-js` was not vulnerable for the related [CVE](https://unit42.paloaltonetworks.com/jsonwebtoken-vulnerability-cve-2022-23529/) because of the fact that `jsonwebtoken` is a devDependency of `@auth0/auth0-spa-js`, we are cutting a release to ensure build tools no longer report our SDK's that use `@auth0/auth0-spa-js` as vulnerable to the mentioned CVE.

## [v2.0.0-beta.0](https://github.com/auth0/auth0-vue/tree/v2.0.0-beta.0) (2022-12-13)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v1.0.2...v2.0.0-beta.0)

Auth0-Vue v2 includes many significant changes compared to v1:

- Remove polyfills from bundles
- Introduce `authorizationParams` and `logoutParams` to hold properties sent to Auth0
- Remove `buildAuthorizeUrl` and `buildLogoutUrl`
- Remove `redirectMethod`, and replace by `openUrl`
- Remove `localOnly` from `logout` in favor of `openUrl`
- Rework `ignoreCache` to `cacheMode` and introduce `cache-only`
- Use form-encoded data by default
- Do not fallback to refreshing tokens via iframe method by default
- Remove `advancedOptions.defaultScope` and replace with `scope`

As with any major version bump, v2 of Auth0-Vue contains a set of breaking changes. **Please review [the migration guide](./MIGRATION_GUIDE.md) thoroughly to understand the changes required to migrate your application to v2.**

## [v1.0.2](https://github.com/auth0/auth0-vue/tree/v1.0.2) (2022-06-22)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v1.0.1...v1.0.2)

**Fixed**

- Do not refreshState when logging out using redirect [\#128](https://github.com/auth0/auth0-vue/pull/128) ([frederikprijck](https://github.com/frederikprijck))

## [v1.0.1](https://github.com/auth0/auth0-vue/tree/v1.0.1) (2022-05-02)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v1.0.0...v1.0.1)

**Changed**

- Merge plugin and proxy class to allow usage outside components [\#106](https://github.com/auth0/auth0-vue/pull/106) ([frederikprijck](https://github.com/frederikprijck))

**Fixed**

- Bind all methods of Auth0VueClient to this [\#110](https://github.com/auth0/auth0-vue/pull/110) ([frederikprijck](https://github.com/frederikprijck))

## [v1.0.0](https://github.com/auth0/auth0-vue/tree/v1.0.0) (2022-03-14)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v1.0.0-beta.2...v1.0.0)

This is the first version of the Auth0 SDK for Vue 3 applications, making integrating Auth0 as seamlessly as possible.

To learn more, have a look at the following documents:

- [Quickstart Guide](https://auth0.com/docs/quickstart/spa/vuejs)
- [API Reference](https://auth0.github.io/auth0-vue)

For support or to provide feedback, please [raise an issue on our issue tracker](https://github.com/auth0/auth0-vue/issues).

### Changes since v1.0.0-beta.2

**Added**

- Support a guard without calling createAuthGuard [\#80](https://github.com/auth0/auth0-vue/pull/80) ([frederikprijck](https://github.com/frederikprijck))

**Fixed**

- Refactor history.replaceState usage [\#89](https://github.com/auth0/auth0-vue/pull/89) ([Soviut](https://github.com/Soviut))
- FIX logout options not required [\#92](https://github.com/auth0/auth0-vue/pull/92) ([Soviut](https://github.com/Soviut))
- Ensure tarball contains all the required typings [\#77](https://github.com/auth0/auth0-vue/pull/77) ([frederikprijck](https://github.com/frederikprijck))

## [v1.0.0-beta.2](https://github.com/auth0/auth0-vue/tree/v1.0.0-beta.2) (2022-03-02)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v1.0.0-beta.1...v1.0.0-beta.2)

**Added**

- Support a guard without calling createAuthGuard [\#80](https://github.com/auth0/auth0-vue/pull/80) ([frederikprijck](https://github.com/frederikprijck))

## [v1.0.0-beta.1](https://github.com/auth0/auth0-vue/tree/v1.0.0-beta.1) (2022-02-25)

[Full Changelog](https://github.com/auth0/auth0-vue/compare/v1.0.0-beta.0...v1.0.0-beta.1)

**Fixed**

- Ensure tarball contains all the required typings [\#77](https://github.com/auth0/auth0-vue/pull/77) ([frederikprijck](https://github.com/frederikprijck))
