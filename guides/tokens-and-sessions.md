# Tokens and sessions

How the SDK keeps users signed in, how to call an API with their access token, and what to do when that fails.
The SDK runs in the browser, so everything it holds is visible to your page's JavaScript.

## What persists across a page refresh

Tokens are kept **in memory** by default (`cacheLocation` defaults to `memory`), so a refresh clears them. When the
plugin is installed and the URL is not a login callback, it calls `checkSession()`, which asks Auth0 whether the
user still has a session and gets new tokens silently. That is why a user can stay signed in across refreshes
without anything in `localStorage`.

Silent authentication fails in some environments (browsers that block third-party cookies, MFA that needs the user,
Classic Universal Login with the Auth0 developer keys). [FAQ 1](../FAQ.md#1-user-is-not-logged-in-after-page-refresh)
lists the causes. If you hit them, the documented fix is refresh tokens together with a persistent cache:

```ts
createAuth0({
  domain: '<AUTH0_DOMAIN>',
  clientId: '<AUTH0_CLIENT_ID>',
  useRefreshTokens: true,
  cacheLocation: 'localstorage',
  authorizationParams: { redirect_uri: '<MY_CALLBACK_URL>' }
});
```

This stores ID and access tokens in `localStorage`, where any XSS can read them. The FAQ says it "changes the
security characteristics of your application and should not be used lightly". Do not set it by default, and do not
write your own code that stores tokens. Refresh tokens must also be enabled for the application in Auth0
(see `useRefreshTokens` in the `auth0-spa-js` options).

## Call an API

Set the API identifier as the `audience` when you create the plugin, then ask for a token when you need one:

```ts
createAuth0({
  domain: '<AUTH0_DOMAIN>',
  clientId: '<AUTH0_CLIENT_ID>',
  authorizationParams: {
    redirect_uri: '<MY_CALLBACK_URL>',
    audience: '<AUTH0_AUDIENCE>'
  }
});
```

```ts
const { getAccessTokenSilently } = useAuth0();

const token = await getAccessTokenSilently();
const response = await fetch('https://api.example.com/posts', {
  headers: { Authorization: `Bearer ${token}` }
});
```

- Request the token **each time** you call the API. The SDK returns the cached token and renews it when it
  expires, so you do not need to keep it.
- One audience is configured in the plugin. Asking for another audience on a single call
  (`getAccessTokenSilently({ authorizationParams: { audience } })`) is documented only together with Multi-Resource
  Refresh Tokens: see [MRRT in EXAMPLES.md](../EXAMPLES.md#multi-resource-refresh-tokens-mrrt).
- A `401` from your API usually means the `audience` in the plugin does not match the API identifier.
- Your API must validate the token (signature, issuer, audience, expiry). The SDK does not do that for you.

To use the SDK in a place that is not a component, such as an Axios interceptor, call it on the plugin instance.
`useAuth0()` only works inside a component's `setup`
([EXAMPLES](../EXAMPLES.md#accessing-auth0client-outside-of-a-component), [FAQ 5](../FAQ.md#5-accessing-information-outside-of-the-context-of-a-component)).

Register the plugin inline, as in the [README](../README.md), unless you need this. Only if you do, move the
`createAuth0(...)` call into its own module so both `main.ts` and the other code can import it:

```ts
// src/auth0.ts
export const auth0 = createAuth0({ /* ... */ });

// src/main.ts
app.use(router);
app.use(auth0);

// anywhere else
import { auth0 } from './auth0';
const token = await auth0.getAccessTokenSilently();
```

## Errors

Methods throw when something goes wrong, and the same error is exposed through the reactive `error` ref from
`useAuth0()` ([EXAMPLES](../EXAMPLES.md#error-handling)).

| Error | Meaning | What to do |
|---|---|---|
| `login_required` | The session with Auth0 has expired and the token cannot be renewed silently | Send the user to log in again with `loginWithRedirect()` |
| `Multifactor authentication required` | Silent renewal cannot get past an MFA step | Call `loginWithRedirect()` so the user can complete MFA ([FAQ 1](../FAQ.md#1-user-is-not-logged-in-after-page-refresh)) |
| `NetworkError`, `TimeoutError` (exported by the SDK) | The request to Auth0 failed or timed out. The session may still be valid | Show an offline message or retry later; do not force a new login ([EXAMPLES](../EXAMPLES.md#handling-network-errors)) |
| `MissingScopesError` | A cross-audience exchange (MRRT) granted fewer scopes than requested | See [MRRT error handling](../EXAMPLES.md#error-handling-1) |

## Reading the user and roles

`user` and `idTokenClaims` hold the claims of the ID token ([EXAMPLES](../EXAMPLES.md#accessing-id-token-claims)).
Roles or permissions appear there only if your tenant adds them to the ID token, for example with an Auth0 Action.
Auth0 recommends namespacing custom claims
([Create custom claims](https://auth0.com/docs/secure/tokens/json-web-tokens/create-custom-claims)). Use them to
shape the UI. Do not use them to authorize access to data: the browser can change what it shows.
