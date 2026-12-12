# Integrating `@auth0/auth0-vue`

This is the entry point for anyone integrating the SDK, human or AI coding agent. Read it first: it lists
what goes wrong most often and tells you which document to open for the rest. Installation, Auth0 application
setup and the basic login flow are in the [README](./README.md), so this file does not repeat them.

## What this SDK is

- A Vue 3 plugin for **single-page applications**. It wraps
  [`@auth0/auth0-spa-js`](https://github.com/auth0/auth0-spa-js) and uses the Authorization Code flow with PKCE
  (see `description` in `package.json`). Tokens are held in the browser, and there is no client secret.
- Users sign in through Auth0 Universal Login: `loginWithRedirect()` by default, or `loginWithPopup()`.
- It supports **Vue 3 only**. For Vue 2, see the [Vue 2 tutorial](./tutorial/vue2-login.md).
- The plugin reads `window` when it is installed, so it cannot run during server-side rendering. For Nuxt use
  [`@auth0/auth0-nuxt`](https://github.com/auth0/auth0-nuxt).
- It authenticates users in the browser. It does not protect your backend: an API must validate the access token
  itself.

## Mistakes that cost the most time

| Mistake | What to do instead |
|---|---|
| Creating the Auth0 application as a *Regular Web Application* | Create a **Single Page Application**, and make sure its Token Endpoint Authentication Method is `None` ([FAQ 2](./FAQ.md#2-user-is-not-logged-in-after-successful-sign-in-with-redirect)) |
| Setting only **Allowed Callback URLs** | Also set **Allowed Logout URLs** and **Allowed Web Origins** to your app's origin ([README](./README.md#configure-auth0)) |
| Using a protected route as `redirect_uri` | The `redirect_uri` must be a public route, or the app loops between itself and Auth0 ([FAQ 4](./FAQ.md#4-getting-an-infinite-redirect-loop-between-my-application-and-auth0)) |
| Registering the Auth0 plugin before the router | Call `app.use(router)` first, then `app.use(createAuth0(...))`. The plugin picks up `$router` when it is installed, and without it the SDK only rewrites the URL after login instead of navigating ([EXAMPLES](./EXAMPLES.md#protecting-a-route)) |
| Handling the login callback yourself with `handleRedirectCallback()` | The plugin does this when it is installed and the URL has `state` plus `code` or `error`, unless you set `skipRedirectCallback`. Calling it again for the same URL fails with `Invalid state` |
| Expecting to land on the protected page after login without `appState` | The SDK returns to `/` unless `appState.target` says otherwise. `createAuthGuard` sets it for you; for your own login button pass `appState: { target }` ([FAQ 3](./FAQ.md#3-user-is-redirected-to--after-successful-sign-in-with-redirect)) |
| Rendering auth-dependent UI before `isLoading` is `false` | Check `isLoading` first. `isAuthenticated` is `false` until the SDK has checked the session |
| Calling `getAccessTokenSilently()` for an API without an `audience` | Set `authorizationParams.audience` in `createAuth0`. A different audience per call needs MRRT ([EXAMPLES](./EXAMPLES.md#multi-resource-refresh-tokens-mrrt)) |
| Persisting tokens in `localStorage` to survive a refresh | Tokens are kept in memory by default. Read [Tokens and sessions](./guides/tokens-and-sessions.md) before changing `cacheLocation` |
| Using the SDK from a plain module or an Axios interceptor via `useAuth0()` | `useAuth0()` only works inside a component's `setup`. Export the plugin instance instead ([FAQ 5](./FAQ.md#5-accessing-information-outside-of-the-context-of-a-component)) |
| Importing `PopupCancelledError`, `PopupTimeoutError` or `PopupOpenError` from `@auth0/auth0-vue` (step-up with `interactiveErrorHandler: 'popup'`) | This package does not re-export them. Import them from `@auth0/auth0-spa-js`, which is a dependency of this package and is always installed with it ([EXAMPLES](./EXAMPLES.md#step-up-authentication)) |
| Treating the router guard as the security boundary | It only controls navigation in the browser. Authorize data on the server |

## Guides

Open the document that matches your task.

| Document | Read it when you need to |
|---|---|
| [Protecting routes](./guides/protecting-routes.md) | Guard routes with vue-router, return to the page the user asked for, show loading states, or fix a redirect loop |
| [Tokens and sessions](./guides/tokens-and-sessions.md) | Call an API with an access token, keep users signed in across refreshes, handle token errors, or use the SDK outside a component |
| [Examples](./EXAMPLES.md) | See full samples for login, logout, the user profile, ID token claims, organizations, DPoP, MFA, passkeys and more |
| [FAQ](./FAQ.md) | Diagnose a user who is not logged in after a refresh or a redirect |

For the types and the full method list, see the [API reference](https://auth0.github.io/auth0-vue/) or the type
declarations in this package (`dist/typings`).

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| User is signed out after a page refresh | Silent authentication failed. See [FAQ 1](./FAQ.md#1-user-is-not-logged-in-after-page-refresh) (third-party cookies, MFA, Classic Universal Login) |
| User returns from Auth0 but is still not authenticated | Look for a `401` on `oauth/token` in the Network tab. See [FAQ 2](./FAQ.md#2-user-is-not-logged-in-after-successful-sign-in-with-redirect) |
| `Invalid state` | The callback `state` has no matching stored login, for example because the callback was already processed (see the callback row above) or browser storage was cleared between the redirect and the return |
| Infinite redirect between the app and Auth0 | The `redirect_uri` points at a protected route. See [FAQ 4](./FAQ.md#4-getting-an-infinite-redirect-loop-between-my-application-and-auth0) |
| Logout does not return to the app | Pass `logoutParams: { returnTo }` and add that URL to **Allowed Logout URLs** |
| CORS errors on token or silent-auth requests | Add the app's origin to **Allowed Web Origins** |
| `Please ensure Auth0's Vue plugin is correctly installed.` in the console | A method was called before `app.use(createAuth0(...))`. Install the plugin before using the SDK |
| Values from `useAuth0()` look wrong outside a component | They are refs. Use `.value` in script, or see [FAQ 5](./FAQ.md#5-accessing-information-outside-of-the-context-of-a-component) |
