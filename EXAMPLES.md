# Examples using auth0-vue

- [Add login to your application](#add-login-to-your-application)
- [Display the user profile](#display-the-user-profile)
- [Add logout to your application](#add-logout-to-your-application)
- [Calling an API](#calling-an-api)
- [Accessing ID Token claims](#accessing-id-token-claims)
- [Error Handling](#error-handling)
- [Protecting a route](#protecting-a-route)
- [Protecting a route when using multiple Vue applications](#protecting-a-route-when-using-multiple-vue-applications)
- [Accessing Auth0Client outside of a component](#accessing-auth0client-outside-of-a-component)
- [Organizations](#organizations)
- [Device-bound tokens with DPoP](#device-bound-tokens-with-dpop)
- [Online Access (Online Refresh Tokens)](#online-access-online-refresh-tokens)
- [Multi-Resource Refresh Tokens (MRRT)](#multi-resource-refresh-tokens-mrrt)
- [Revoke Refresh Token](#revoke-refresh-token)
- [Multi-Factor Authentication (MFA)](#multi-factor-authentication-mfa)
- [Step-Up Authentication](#step-up-authentication)
- [Custom Token Exchange](#custom-token-exchange)
- [Passkeys](#passkeys)
- [MyAccount API](#myaccount-api)
- [Enterprise Connect](#enterprise-connect)
- [Experiment Center](#experiment-center)
- [Session Expiry from Upstream IdP (IPSIE)](#session-expiry-from-upstream-idp-ipsie)

## Add login to your application

In order to add login to your application you can use the `loginWithRedirect` function that is exposed on the return value of `useAuth0`, which you can access in your component's `setup` function.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { loginWithRedirect } = useAuth0();

      return {
        login: () => {
          loginWithRedirect();
        }
      };
    }
  };
</script>
```

Once setup returns the correct method, you can call that method from your component's HTML.

```html
<template>
  <div>
    <button @click="login">Log in</button>
  </div>
</template>
```

<details>
  <summary>Using Options API</summary>

```html
<template>
  <div>
    <button @click="login">Log in</button>
  </div>
</template>

<script>
  export default {
    methods: {
      login() {
        this.$auth0.loginWithRedirect();
      }
    }
  };
</script>
```

</details>

## Display the user profile

To display the user's information, you can use the reactive `user` property exposed by the return value of `useAuth0`, which you can access in your component's `setup` function.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { loginWithRedirect, user } = useAuth0();

      return {
        login: () => {
          loginWithRedirect();
        },
        user
      };
    }
  };
</script>
```

Once setup returns the SDK's reactive property, you can access that property from your component's HTML.

```html
<template>
  <div>
    <h2>User Profile</h2>
    <button @click="login">Log in</button>
    <pre>
        <code>{{ user }}</code>
      </pre>
  </div>
</template>
```

Note: Ensure the user is authenticated by implementing [login in your application](#add-login-to-your-application) before accessing the user's profile.

<details>
  <summary>Using Options API</summary>

```html
<template>
  <div>
    <h2>User Profile</h2>
    <button @click="login">Log in</button>
    <pre>
      <code>{{ user }}</code>
    </pre>
  </div>
</template>

<script>
  export default {
    data: function () {
      return {
        user: this.$auth0.user
      };
    },
    methods: {
      login() {
        this.$auth0.loginWithRedirect();
      }
    }
  };
</script>
```

</details>

## Add logout to your application

Adding logout to your application you be done by using the `logout` function that is exposed on the return value of `useAuth0`, which you can access in your component's `setup` function.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { logout } = useAuth0();

      return {
        logout: () => {
          logout({ logoutParams: { returnTo: window.location.origin } });
        }
      };
    }
  };
</script>
```

Once setup returns the correct method, you can call that method from your component's HTML.

```html
<template>
  <div>
    <button @click="logout">Log out</button>
  </div>
</template>
```

<details>
  <summary>Using Options API</summary>

```html
<template>
  <div>
    <button @click="logout">Log out</button>
  </div>
</template>

<script>
  export default {
    methods: {
      logout() {
        this.$auth0.logout({
          logoutParams: { returnTo: window.location.origin }
        });
      }
    }
  };
</script>
```

</details>

## Calling an API

To call an API, configure the plugin by setting the `audience` to the API Identifier of the API in question:

```js
import { createAuth0 } from '@auth0/auth0-vue';

const app = createApp(App);

app.use(
  createAuth0({
    domain: '<AUTH0_DOMAIN>',
    clientId: '<AUTH0_CLIENT_ID>',
    authorizationParams: {
      redirect_uri: '<MY_CALLBACK_URL>',
      audience: '<AUTH0_AUDIENCE>'
    }
  })
);

app.mount('#app');
```

After configuring the plugin, you will need to retrieve an Access Token and set it on the `Authorization` header of your request.

Retrieving an Access Token can be done by using the `getAccessTokenSilently` function that is exposed on the return value of `useAuth0`, which you can access in your component's `setup` function.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { getAccessTokenSilently } = useAuth0();

      return {
        doSomethingWithToken: async () => {
          const token = await getAccessTokenSilently();
          const response = await fetch('https://api.example.com/posts', {
            headers: {
              Authorization: `Bearer ${token}`
            }
          });
          const data = await response.json();
        }
      };
    }
  };
</script>
```

<details>
  <summary>Using Options API</summary>

```html
<script>
  export default {
    methods: {
      async doSomethingWithToken() {
        const token = await this.$auth0.getAccessTokenSilently();
        const response = await fetch('https://api.example.com/posts', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        const data = await response.json();
      }
    }
  };
</script>
```

</details>

## Accessing ID token claims

To get access to the user's claims, you can use the reactive `idTokenClaims` property exposed by the return value of `useAuth0`, which you can access in your component's `setup` function.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { loginWithRedirect, idTokenClaims } = useAuth0();

      return {
        login: () => {
          loginWithRedirect();
        },
        idTokenClaims
      };
    }
  };
</script>
```

Once setup returns the SDK's reactive property, you can access that property from your component's HTML.

```html
<template>
  <div>
    <h2>ID Token Claims</h2>
    <button @click="login">Log in</button>
    <pre>
      <code>{{ idTokenClaims }}</code>
    </pre>
  </div>
</template>
```

<details>
  <summary>Using Options API</summary>

```html
<template>
  <div>
    <h2>ID Token Claims</h2>
    <button @click="login">Log in</button>
    <pre>
      <code>{{ idTokenClaims }}</code>
    </pre>
  </div>
</template>
<script>
  export default {
    data: function () {
      return {
        idTokenClaims: this.$auth0.idTokenClaims
      };
    },
    methods: {
      login() {
        this.$auth0.loginWithRedirect();
      }
    }
  };
</script>
```

</details>

## Error handling

When using this SDK, it could be the case that it is unable to correctly handle the authentication flow for a variety of reasons (e.g. an expired session with Auth0 when trying to get a token silently). In these situations, calling the actual methods will result in an exception being thrown (e.g. `login_required`). On top of that, these errors are made available through the SDK's reactive `error` property:

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { error } = useAuth0();

      return {
        error
      };
    }
  };
</script>
```

Once setup returns the SDK's `error` property, you can access that property from your component's HTML.

```html
<template>
  <div>
    <h2>Error Handling</h2>
    <pre>
      <code>{{ error?.error }}</code>
    </pre>
  </div>
</template>
```

<details>
  <summary>Using Options API</summary>

```html
<template>
  <div>
    <h2>Error Handling</h2>
    <pre>
      <code>{{ error?.error }}</code>
    </pre>
  </div>
</template>
<script>
  export default {
    data: function () {
      return {
        error: this.$auth0.error
      };
    }
  };
</script>
```

</details>

### Handling network errors

If the request to Auth0's token endpoint fails (for example, the device is offline or a browser extension blocks it), `getAccessTokenSilently` throws a `NetworkError` after retrying. If the request times out, it throws a `TimeoutError` instead. Without refresh tokens, `getAccessTokenSilently` first loads an iframe, which can't detect network failures, so being offline usually gives a `TimeoutError`.

These errors don't mean the user's session is invalid, so show an offline message or retry later instead of asking the user to log in again:

```html
<script>
  import { useAuth0, NetworkError, TimeoutError } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { getAccessTokenSilently } = useAuth0();

      return {
        callApi: async () => {
          try {
            const token = await getAccessTokenSilently();
            // call your API
          } catch (e) {
            if (e instanceof NetworkError || e instanceof TimeoutError) {
              // temporary network issue: show an offline message or retry later
              return;
            }
            throw e;
          }
        }
      };
    }
  };
</script>
```

If the login callback fails this way, the `error` from `useAuth0()` is a `NetworkError` or `TimeoutError`. The login can't be retried, so start a new one once the network is back.

## Protecting a route

If you are using our Auth0-Vue SDK with [Vue-Router](https://next.router.vuejs.org/), you can protect a route by using the [Navigation Guard](https://next.router.vuejs.org/guide/advanced/navigation-guards.html) provided by the SDK.

> ⚠️ **Note**: the order in which the Router and Auth0 Vue plugin are registered is important. You must register the Router before the Auth0 SDK or you might see unexpected behavior.

```ts
import { createApp } from 'vue';
import { createRouter, createWebHashHistory } from 'vue-router';
import { createAuth0, authGuard } from '@auth0/auth0-vue';

const app = createApp(App);
app.use(createRouter({
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/profile',
      name: 'profile',
      component: Profile,
      beforeEnter: authGuard
    }
  ],
  history: createWebHashHistory()
}));
app.use(createAuth0({ ... }));
app.mount('#app');
```

Applying the guard to a route, as shown above, will only allow access to authenticated users. When a non-authenticated user tries to access a protected route, the SDK will redirect the user to Auth0 and redirect them back to your application's `redirect_uri` (which is configured in `createAuth0`, see [Configuring the plugin](#configuring-the-plugin)). Once the SDK is done processing the response from Auth0 and exchanging it for tokens, the SDK will redirect the user back to the protected route they were trying to access initially.

> ⚠️ If you are using multiple Vue applications with our SDK on a single page, using the above guard does not support a situation where the Auth0 Domain and ClientID would be different. In that case, read [our guide on protecting a route when using multiple Vue applications](https://github.com/auth0/auth0-vue/blob/main/EXAMPLES.md#1-protecting-a-route-when-using-multiple-vue-applications).

## Protecting a route when using multiple Vue applications

When using multiple Vue applications that use their own version of the Auth0Plugin (using a different Domain and/or Client ID), an instance of the Vue Application needs to be passed down to the `createAuthGuard()` function exposed by the SDK.

```jsx
import { createApp } from 'vue';
import { createRouter, createWebHashHistory } from 'vue-router';
import { createAuth0, createAuthGuard } from '@auth0/auth0-vue';
import App from './App.vue';
import Home from './components/Home.vue';
import Profile from './components/Profile.vue';

const app = createApp(App);
app.use(
  createRouter({
    linkActiveClass: 'btn-primary',
    routes: [
      {
        path: '/',
        name: 'home',
        component: Home
      },
      {
        path: '/profile',
        name: 'profile',
        component: Profile,
        beforeEnter: createAuthGuard(app)
      }
    ],
    history: createWebHashHistory()
  })
);
app.use(
  createAuth0({
    domain,
    clientId
  })
);
app.mount('#app');
```

Doing the above ensures every guard is connected to the Auth0Plugin that's configured in the same Vue application.

## Accessing Auth0Client outside of a component

To be able to access `Auth0Client` outside of the component, there are a couple of things you need to do.

First of all, start with moving the creation of the plugin to an external file:

```ts
export const auth0 = createAuth0({ ... });
```

Next, you can import the exported plugin instance when configuring the Vue app.

```ts
import { auth0 } from './auth0';

createApp(App).use(auth0).mount('#app');
```

However, you can now also import the exported plugin instance anywhere else and access it's methods

```ts
import { auth0 } from './auth0';

export async function getAccessTokenSilentlyOutsideComponent(options) {
  return auth0.getAccessTokenSilently(options);
}
```

This would allow you to interact with our SDK from outside of components, such as Axios interceptors.

**Note**: Be aware that none of the above is specific to our SDK, but would translate to any plugin in Vue.

## Organizations

[Organizations](https://auth0.com/docs/organizations) is a set of features that provide better support for developers who build and maintain SaaS and Business-to-Business (B2B) applications.

Note that Organizations is currently only available to customers on our Enterprise and Startup subscription plans.

### Log in to an organization

Log in to an organization by specifying the `organization` parameter when registering the plugin:

```js
app.use(
  createAuth0({
    domain: '<AUTH0_DOMAIN>',
    clientId: '<AUTH0_CLIENT_ID>',
    authorizationParams: {
      redirect_uri: '<MY_CALLBACK_URL>',
      organization: 'YOUR_ORGANIZATION_ID_OR_NAME'
    }
  })
);
```

You can also specify the organization when logging in:

```js
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { loginWithRedirect, loginWithPopup } = useAuth0();

      return {
        login: () => {
          // Using a redirect
          loginWithRedirect({
            authorizationParams: {
              organization: 'YOUR_ORGANIZATION_ID_OR_NAME',
            }
          });

          // Using a popup window
          loginWithPopup({
            authorizationParams: {
              organization: 'YOUR_ORGANIZATION_ID_OR_NAME',
            }
          })
        }
      };
    }
  };
</script>
```

### Accept user invitations

Accept a user invitation through the SDK by creating a route within your application that can handle the user invitation URL, and log the user in by passing the `organization` and `invitation` parameters from this URL. You can either use `loginWithRedirect` or `loginWithPopup` as needed.

```js
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { loginWithRedirect, loginWithPopup } = useAuth0();
      const route = useRoute();
      const { organization, invitation } = route.params;

      return {
        login: () => {
          // Using a redirect
          loginWithRedirect({
            authorizationParams: {
              organization,
              invitation,
            }
          });

          // Using a popup window
          loginWithPopup({
            authorizationParams: {
              organization,
              invitation,
            }
          })
        }
      };
    }
  };
</script>
```

## Enterprise Connect

Enterprise Connect lets a B2B SaaS layer enterprise SSO (SAML, OIDC federation) on top of its own auth server without replacing it. Auth0 acts as a relay: it authenticates the enterprise user against their IdP and returns an enriched ID token, which the SDK caches like any other login.

> [!IMPORTANT]
> Enterprise Connect is an Early Access feature. The tenant setup (entitlements, connection type, and the claims a token carries) depends on your Auth0 configuration and may change. Confirm the tenant-side requirements with your Auth0 contact. The SDK surface described here is stable.

### How the flow works

1. The user enters their email. Your app calls `isFederatedDomain` with the email domain to run [WebFinger](https://datatracker.ietf.org/doc/html/rfc7033) discovery.
2. If the domain is managed by Auth0 for enterprise SSO, call `loginWithRedirect` with the email as `login_hint` so Auth0 can resolve the connection and organization. If it is not managed, fall back to your own login.
3. The user authenticates at their identity provider and is redirected back to your callback.
4. The plugin handles the callback automatically on install (as with a normal login). The ID token is verified and cached; read the claims with `idTokenClaims` / `user`.

> [!IMPORTANT]
> `isFederatedDomain` is a routing hint, not a security control. It returns `false` on any failure (a 429, a network error, or a genuinely unmanaged domain all look the same), so a discovery failure routes the user to your fallback login rather than granting access. It never, on its own, signs anyone in: the callback must still complete, and if you serve multiple customers you should validate the resulting claims (see [Validate the organization](#validate-the-organization)).

### Configure the SDK

Register the plugin as usual and set `enterpriseConnect: true`.

```js
app.use(
  createAuth0({
    domain: '<AUTH0_DOMAIN>',
    clientId: '<AUTH0_CLIENT_ID>',
    enterpriseConnect: true,
    authorizationParams: {
      redirect_uri: '<MY_CALLBACK_URL>',
      scope: 'openid profile email' // no offline_access -- EC issues no refresh token
      // Do not set organization -- HRD resolves it from login_hint
    }
  })
);
```

Set `enterpriseConnect: true` to put the SDK into this mode.

Enterprise Connect issues no refresh token, so the access token expires (24h by default) with no silent renewal. Plan to re-authenticate the user through the login flow when the token expires; `getAccessTokenSilently` will not refresh it.

Treat Enterprise Connect as identity only: extract the ID token claims after login and issue your own application session or API tokens from them. Do not rely on the Auth0 access token for long-lived API authorization.

### Login

`isFederatedDomain` is a standalone export (it runs before any client session exists), so import it directly from the package. Check the email domain, then start the redirect with the email as `login_hint`:

```js
<script>
  import { useAuth0, isFederatedDomain } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { loginWithRedirect } = useAuth0();

      return {
        login: async email => {
          const emailDomain = email.split('@')[1];

          // 1. Discover whether the domain is managed for enterprise SSO
          const federated = await isFederatedDomain('<AUTH0_DOMAIN>', emailDomain);

          if (!federated) {
            // Domain is not managed by Auth0; fall back to your own login.
            // e.g. router.push({ name: 'login', query: { email } })
            return;
          }

          // 2. Redirect to Auth0 with the email as login_hint. Home Realm
          //    Discovery resolves the connection and organization from the
          //    domain -- do not pass organization yourself, or you break
          //    multi-customer setups.
          await loginWithRedirect({
            authorizationParams: { login_hint: email }
          });
        }
      };
    }
  };
</script>
```

### Validate the organization

> [!NOTE]
> We recommend validating `org_id` after the callback. WebFinger discovery and `login_hint` route the login; they do not, on their own, establish which customer the user belongs to. If your app serves multiple organizations, read `org_id` from the ID token claims and check it against your own list of known organizations. This is an application-level authorization decision, not a check the SDK enforces.

```js
<script>
  import { useAuth0 } from '@auth0/auth0-vue';
  import { watch } from 'vue';

  export default {
    setup() {
      const { idTokenClaims, logout } = useAuth0();

      // `allowedOrgs` is a placeholder for illustration -- replace it with your
      // own list of org_id values that this app is allowed to serve.
      const allowedOrgs = ['org_...'];

      watch(idTokenClaims, claims => {
        if (claims && !allowedOrgs.includes(claims.org_id)) {
          logout({ logoutParams: { federated: true } });
        }
      });
    }
  };
</script>
```

Because this runs in the browser, treat it as a routing/UX guard, not a security boundary: a user controls their own client. Enforce the real `org_id` check server-side on every API call that trusts the token. If you serve exactly one organization today, this is still a single check worth keeping: an app that skips it silently lets in users from other tenants the day it onboards a second customer.

### Logout

EC logout must use `federated: true` to terminate the enterprise IdP session (SAML SLO). Without it the IdP session stays alive and the next login silently reuses the previous user:

```js
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { logout } = useAuth0();

      return {
        logout: () =>
          logout({
            logoutParams: {
              federated: true,
              returnTo: window.location.origin
            }
          })
      };
    }
  };
</script>
```

The `returnTo` URL must be registered in your application's **Allowed Logout URLs** in the Auth0 Dashboard. The SDK sends the client ID to the logout endpoint, so Auth0 validates `returnTo` against that application's list; an unregistered value fails validation rather than falling back. If you omit `returnTo`, Auth0 uses the first allowed logout URL.

## Device-bound tokens with DPoP

**Demonstrating Proof-of-Possession** —or simply **DPoP**— is a recent OAuth 2.0 extension defined in [RFC9449](https://datatracker.ietf.org/doc/html/rfc9449).

It defines a mechanism for securely binding tokens to a specific device using cryptographic signatures. Without it, **a token leak caused by XSS or other vulnerabilities could allow an attacker to impersonate the real user.**

To support DPoP in `auth0-vue`, some APIs available in modern browsers are required:

- [Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Crypto): allows to create and use cryptographic keys, which are used to generate the proofs (i.e. signatures) required for DPoP.

- [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API): enables the use of cryptographic keys [without exposing the private material](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto#storing_keys).

The following OAuth 2.0 flows are currently supported by `auth0-vue`:

- [Authorization Code Flow](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow) (`authorization_code`).

- [Refresh Token Flow](https://auth0.com/docs/secure/tokens/refresh-tokens) (`refresh_token`).

> [!IMPORTANT]
> Currently, only the `ES256` algorithm is supported.

### Enabling DPoP

DPoP is disabled by default. To enable it, set the `useDpop` option to `true` when configuring the plugin. For example:

```js
import { createAuth0 } from '@auth0/auth0-vue';

const app = createApp(App);

app.use(
  createAuth0({
    domain: '<AUTH0_DOMAIN>',
    clientId: '<AUTH0_CLIENT_ID>',
    useDpop: true, // 👈
    authorizationParams: {
      redirect_uri: '<MY_CALLBACK_URL>',
    },
  })
);

app.mount('#app');
```

After enabling DPoP, **every new session using a supported OAuth 2.0 flow in Auth0 will begin transparently to use tokens that are cryptographically bound to the current browser**.

> [!IMPORTANT]
> DPoP will only be used for new user sessions created after enabling it. Any previously existing sessions will continue using non-DPoP tokens until the user logs in again.
>
> You decide how to handle this transition. For example, you might require users to log in again the next time they use your application.

> [!NOTE]
> Using DPoP requires storing some temporary data in the user's browser. When you log the user out with `logout()`, this data is deleted.

> [!TIP]
> If all your clients are already using DPoP, you may want to increase security by making Auth0 reject any non-DPoP interactions. See [the docs on Sender Constraining](https://auth0.com/docs/secure/sender-constraining/configure-sender-constraining) for details.

### Using DPoP in your own requests

You use a DPoP token the same way as a "traditional" access token, except it must be sent to the server with an `Authorization: DPoP <token>` header instead of the usual `Authorization: Bearer <token>`.

For internal requests sent by `auth0-vue` to Auth0, simply enable the `useDpop` option and **every interaction with Auth0 will be protected**.

However, **to use DPoP with a custom, external API, some additional work is required**. The SDK provides some low-level methods to help with this:

- `getDpopNonce()`
- `setDpopNonce()`
- `generateDpopProof()`

However, due to the nature of how DPoP works, **this is not a trivial task**:

- When a nonce is missing or expired, the request may need to be retried.
- Received nonces must be stored and managed.
- DPoP headers must be generated and included in every request, and regenerated for retries.

Because of this, we recommend using the provided `createFetcher()` method with `fetchWithAuth()`, which **handles all of this for you**.

#### Simple usage

The `fetchWithAuth()` method is a drop-in replacement for the native `fetch()` function from the Fetch API, so if you're already using it, the change will be minimal.

For example, if you had this code:

```js
const response = await fetch('https://api.example.com/foo', {
  method: 'GET',
  headers: { 'user-agent': 'My Client 1.0' },
});

console.log(response.status);
console.log(response.headers);
console.log(await response.json());
```

You would change it as follows:

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { createFetcher } = useAuth0();

      return {
        fetchData: async () => {
          const fetcher = createFetcher({
            dpopNonceId: 'my_api_request',
          });

          const response = await fetcher.fetchWithAuth('https://api.example.com/foo', {
            method: 'GET',
            headers: { 'user-agent': 'My Client 1.0' },
          });

          console.log(response.status);
          console.log(response.headers);
          console.log(await response.json());
        },
      };
    },
  };
</script>
```

<details>
  <summary>Using Options API</summary>

```html
<script>
  export default {
    methods: {
      async fetchData() {
        const fetcher = this.$auth0.createFetcher({
          dpopNonceId: 'my_api_request',
        });

        const response = await fetcher.fetchWithAuth('https://api.example.com/foo', {
          method: 'GET',
          headers: { 'user-agent': 'My Client 1.0' },
        });

        console.log(response.status);
        console.log(response.headers);
        console.log(await response.json());
      },
    },
  };
</script>
```

</details>

When using `fetchWithAuth()`, the following will be handled for you automatically:

- Use `getAccessTokenSilently()` to get the access token to inject in the headers.
- Generate and inject DPoP headers when needed.
- Store and update any DPoP nonces.
- Handle retries caused by a rejected nonce.

> [!IMPORTANT]
> If DPoP is enabled, a `dpopNonceId` **must** be present in the `createFetcher()` parameters, since it's used to keep track of the DPoP nonces for each request.

#### Advanced usage

If you need something more complex than the example above, you can provide a custom implementation in the `fetch` property.

However, since `auth0-vue` needs to make decisions based on HTTP responses, your implementation **must return an object with _at least_ two properties**:

1. `status`: the response status code as a number.
2. `headers`: the response headers as a plain object or as a Fetch API's Headers-like interface.

Whatever it returns, it will be passed as the output of the `fetchWithAuth()` method.

Your implementation will be called with a standard, ready-to-use [Request](https://developer.mozilla.org/en-US/docs/Web/API/Request) object, which will contain any headers needed for authorization and DPoP usage (if enabled). Depending on your needs, you can use this object directly or treat it as a container with everything required to make the request your own way.

##### Having a base URL

If you need to make requests to different endpoints of the same API, passing a `baseUrl` to `createFetcher()` can be useful:

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { createFetcher } = useAuth0();

      const fetcher = createFetcher({
        dpopNonceId: 'my-api',
        baseUrl: 'https://api.example.com',
      });

      return {
        getFoo: async () => fetcher.fetchWithAuth('/foo'), // => https://api.example.com/foo
        getBar: async () => fetcher.fetchWithAuth('/bar'), // => https://api.example.com/bar
        getXyz: async () => fetcher.fetchWithAuth('/xyz'), // => https://api.example.com/xyz

        // If the passed URL is absolute, `baseUrl` will be ignored for convenience:
        getFromOtherApi: async () => fetcher.fetchWithAuth('https://other-api.example.com/foo'),
      };
    },
  };
</script>
```

<details>
  <summary>Using Options API</summary>

```html
<script>
  export default {
    data() {
      return {
        fetcher: this.$auth0.createFetcher({
          dpopNonceId: 'my-api',
          baseUrl: 'https://api.example.com',
        }),
      };
    },
    methods: {
      async getFoo() {
        return this.fetcher.fetchWithAuth('/foo'); // => https://api.example.com/foo
      },
      async getBar() {
        return this.fetcher.fetchWithAuth('/bar'); // => https://api.example.com/bar
      },
      async getXyz() {
        return this.fetcher.fetchWithAuth('/xyz'); // => https://api.example.com/xyz
      },
      async getFromOtherApi() {
        // If the passed URL is absolute, `baseUrl` will be ignored for convenience:
        return this.fetcher.fetchWithAuth('https://other-api.example.com/foo');
      },
    },
  };
</script>
```

</details>

##### Multiple API endpoints

When working with multiple APIs, create separate fetchers for each. Each fetcher manages its own nonces independently:

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { createFetcher } = useAuth0();

      // Create separate fetchers for different APIs
      const internalApi = createFetcher({
        dpopNonceId: 'internal-api',
        baseUrl: 'https://internal.example.com',
      });

      const partnerApi = createFetcher({
        dpopNonceId: 'partner-api',
        baseUrl: 'https://partner.example.com',
      });

      return {
        fetchInternalData: async () => {
          const response = await internalApi.fetchWithAuth('/data');
          return response.json();
        },
        fetchPartnerData: async () => {
          const response = await partnerApi.fetchWithAuth('/resources');
          return response.json();
        },
        fetchAllData: async () => {
          const [internal, partner] = await Promise.all([
            internalApi.fetchWithAuth('/data'),
            partnerApi.fetchWithAuth('/resources'),
          ]);
          return {
            internal: await internal.json(),
            partner: await partner.json(),
          };
        },
      };
    },
  };
</script>
```

<details>
  <summary>Using Options API</summary>

```html
<script>
  export default {
    data() {
      return {
        internalApi: this.$auth0.createFetcher({
          dpopNonceId: 'internal-api',
          baseUrl: 'https://internal.example.com',
        }),
        partnerApi: this.$auth0.createFetcher({
          dpopNonceId: 'partner-api',
          baseUrl: 'https://partner.example.com',
        }),
      };
    },
    methods: {
      async fetchInternalData() {
        const response = await this.internalApi.fetchWithAuth('/data');
        return response.json();
      },
      async fetchPartnerData() {
        const response = await this.partnerApi.fetchWithAuth('/resources');
        return response.json();
      },
      async fetchAllData() {
        const [internal, partner] = await Promise.all([
          this.internalApi.fetchWithAuth('/data'),
          this.partnerApi.fetchWithAuth('/resources'),
        ]);
        return {
          internal: await internal.json(),
          partner: await partner.json(),
        };
      },
    },
  };
</script>
```

</details>

##### POST/PUT/DELETE requests

The fetcher supports all HTTP methods and automatically includes DPoP proofs:

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { createFetcher } = useAuth0();

      const fetcher = createFetcher({
        dpopNonceId: 'my-api',
        baseUrl: 'https://api.example.com',
      });

      return {
        createPost: async (postData) => {
          const response = await fetcher.fetchWithAuth('/posts', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(postData),
          });
          return response.json();
        },
        updatePost: async (postId, postData) => {
          const response = await fetcher.fetchWithAuth(`/posts/${postId}`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(postData),
          });
          return response.json();
        },
        deletePost: async (postId) => {
          await fetcher.fetchWithAuth(`/posts/${postId}`, {
            method: 'DELETE',
          });
        },
      };
    },
  };
</script>
```

<details>
  <summary>Using Options API</summary>

```html
<script>
  export default {
    data() {
      return {
        fetcher: this.$auth0.createFetcher({
          dpopNonceId: 'my-api',
          baseUrl: 'https://api.example.com',
        }),
      };
    },
    methods: {
      async createPost(postData) {
        const response = await this.fetcher.fetchWithAuth('/posts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(postData),
        });
        return response.json();
      },
      async updatePost(postId, postData) {
        const response = await this.fetcher.fetchWithAuth(`/posts/${postId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(postData),
        });
        return response.json();
      },
      async deletePost(postId) {
        await this.fetcher.fetchWithAuth(`/posts/${postId}`, {
          method: 'DELETE',
        });
      },
    },
  };
</script>
```

</details>

##### Manual DPoP management

For scenarios requiring full control over DPoP proof generation and nonce management, you can use the low-level methods:

```html
<script>
  import { useAuth0, UseDpopNonceError } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { getAccessTokenSilently, getDpopNonce, setDpopNonce, generateDpopProof } = useAuth0();

      return {
        manualDpopRequest: async () => {
          try {
            // 1. Get access token
            const token = await getAccessTokenSilently();

            // 2. Get DPoP nonce for the API
            const nonce = await getDpopNonce('my-api');

            // 3. Generate DPoP proof
            const proof = await generateDpopProof({
              url: 'https://api.example.com/data',
              method: 'POST',
              accessToken: token,
              nonce,
            });

            // 4. Make request with DPoP headers
            const response = await fetch('https://api.example.com/data', {
              method: 'POST',
              headers: {
                Authorization: `DPoP ${token}`,
                DPoP: proof,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ data: 'example' }),
            });

            // 5. Update nonce if server provides a new one
            const newNonce = response.headers.get('DPoP-Nonce');
            if (newNonce) {
              await setDpopNonce(newNonce, 'my-api');
            }

            return response.json();
          } catch (error) {
            if (error instanceof UseDpopNonceError) {
              console.error('DPoP nonce validation failed:', error.message);
            }
            throw error;
          }
        },
      };
    },
  };
</script>
```

<details>
  <summary>Using Options API</summary>

```html
<script>
  import { UseDpopNonceError } from '@auth0/auth0-vue';

  export default {
    methods: {
      async manualDpopRequest() {
        try {
          // 1. Get access token
          const token = await this.$auth0.getAccessTokenSilently();

          // 2. Get DPoP nonce for the API
          const nonce = await this.$auth0.getDpopNonce('my-api');

          // 3. Generate DPoP proof
          const proof = await this.$auth0.generateDpopProof({
            url: 'https://api.example.com/data',
            method: 'POST',
            accessToken: token,
            nonce,
          });

          // 4. Make request with DPoP headers
          const response = await fetch('https://api.example.com/data', {
            method: 'POST',
            headers: {
              Authorization: `DPoP ${token}`,
              DPoP: proof,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ data: 'example' }),
          });

          // 5. Update nonce if server provides a new one
          const newNonce = response.headers.get('DPoP-Nonce');
          if (newNonce) {
            await this.$auth0.setDpopNonce(newNonce, 'my-api');
          }

          return response.json();
        } catch (error) {
          if (error instanceof UseDpopNonceError) {
            console.error('DPoP nonce validation failed:', error.message);
          }
          throw error;
        }
      },
    },
  };
</script>
```

</details>

## Online Access (Online Refresh Tokens)

> [!NOTE]
> Online Access (Online Refresh Tokens) support via SDKs is currently in Early Access. To request access to this feature, contact your Auth0 representative.

**Online Refresh Tokens (ORTs)** are a refresh token type bound to the lifetime of the user's Auth0 session, unlike rotating offline refresh tokens. An ORT is:

- **Session-bound** — valid only while the underlying Auth0 session is active. When the session ends (logout, idle/absolute session expiry, or an admin revoking the session), the ORT stops working.
- **Non-rotating** — refreshing an access token with an ORT does **not** issue a new refresh token; the same ORT is reused for the life of the session.

Read more about [Online Refresh Tokens](https://auth0.com/docs/secure/tokens/refresh-tokens/online-refresh-tokens/online-refresh-tokens) to decide whether this fits your application.

> [!IMPORTANT]
> Online access requires DPoP. Sender-constraining the token via [DPoP](#device-bound-tokens-with-dpop) is mandatory because the ORT is non-rotating — binding it to the browser's key pair is what mitigates token replay if it is exfiltrated. You must set `useDpop: true` explicitly; the SDK does not enable it for you.
>
> This also requires `allow_online_access` to be enabled on the resource server you log in with.

> [!WARNING]
> Online Refresh Tokens do not currently support resource servers with **Ephemeral Sessions** enabled. If a resource server has both `allow_online_access` and "Allow for Ephemeral Sessions" enabled, the authorization server issues an Online Refresh Token at login that is then rejected with `invalid_grant` (`"Unknown or invalid refresh token"`) on the very next refresh — this is a known backend limitation, not a client-side defect. Until Ephemeral Sessions support is added for Online Refresh Tokens, disable "Allow for Ephemeral Sessions" on any resource server used with `refreshTokenMode: RefreshTokenMode.Online`.

### Enabling Online Access

Set `refreshTokenMode` to `RefreshTokenMode.Online` together with `useRefreshTokens: true` and `useDpop: true`:

```js
import { createAuth0, RefreshTokenMode } from '@auth0/auth0-vue';

const app = createApp(App);

app.use(
  createAuth0({
    domain: '<AUTH0_DOMAIN>',
    clientId: '<AUTH0_CLIENT_ID>',
    useRefreshTokens: true, // required — online access is a refresh-token grant
    refreshTokenMode: RefreshTokenMode.Online, // 👈
    useDpop: true, // required — DPoP is mandatory for online access
    authorizationParams: {
      redirect_uri: '<MY_CALLBACK_URL>',
    },
  })
);

app.mount('#app');
```

`refreshTokenMode` defaults to `RefreshTokenMode.Offline` (rotating refresh tokens). Enabling online mode causes the underlying SDK to:

- Send the `online_access` scope to the authorization server (instead of `offline_access`) — you do **not** need to add it to `authorizationParams.scope` yourself.
- Route token renewal through the `refresh_token` grant against `/oauth/token` rather than a hidden iframe.
- Store the non-rotating ORT in the existing cache and reuse it on every refresh, never replacing it.

### Configuration validation

If `refreshTokenMode: RefreshTokenMode.Online` is set without `useRefreshTokens: true` and `useDpop: true`, the underlying `Auth0Client` constructor throws an `InvalidConfigurationError`:

```js
import { InvalidConfigurationError } from '@auth0/auth0-vue';

try {
  app.use(
    createAuth0({
      domain: '<AUTH0_DOMAIN>',
      clientId: '<AUTH0_CLIENT_ID>',
      refreshTokenMode: RefreshTokenMode.Online,
      useRefreshTokens: true, // missing useDpop: true
    })
  );
} catch (e) {
  if (e instanceof InvalidConfigurationError) {
    console.error(e.error_description); // includes the suggested fix
  }
}
```

### Using Online Access with MRRT

Online access is compatible with Multi-Resource Refresh Tokens (MRRT): a single ORT can be exchanged for access tokens across the audiences allowed by your refresh-token policies. The ORT remains non-rotating throughout.

```js
app.use(
  createAuth0({
    domain: '<AUTH0_DOMAIN>',
    clientId: '<AUTH0_CLIENT_ID>',
    useRefreshTokens: true,
    refreshTokenMode: RefreshTokenMode.Online,
    useDpop: true,
    useMrrt: true, // 👈
    authorizationParams: {
      redirect_uri: '<MY_CALLBACK_URL>',
      audience: 'https://api.example.com',
    },
  })
);
```

> [!IMPORTANT]
> In order for MRRT to work, it needs a previous configuration setting the refresh token policies.
> Visit [configure and implement MRRT](https://auth0.com/docs/secure/tokens/refresh-tokens/multi-resource-refresh-token/configure-and-implement-multi-resource-refresh-token).

If the authorization server grants fewer scopes than requested during an MRRT cross-audience exchange, `getAccessTokenSilently` throws a `MissingScopesError`. Catch it to handle downscoped responses gracefully:

```js
import { MissingScopesError } from '@auth0/auth0-vue';

const { getAccessTokenSilently } = useAuth0();

try {
  const token = await getAccessTokenSilently({
    authorizationParams: { audience: 'https://api2.example.com' }
  });
} catch (e) {
  if (e instanceof MissingScopesError) {
    // server granted fewer scopes than requested for this audience
  }
}
```

## Multi-Resource Refresh Tokens (MRRT)

> [!NOTE]
> MRRT requires `useRefreshTokens: true` and a tenant configured with [Multi-Resource Refresh Token policies](https://auth0.com/docs/secure/tokens/refresh-tokens/multi-resource-refresh-token/configure-and-implement-multi-resource-refresh-token).

**Multi-Resource Refresh Tokens (MRRT)** allow a single refresh token to be exchanged for access tokens targeting different API audiences, without requiring the user to log in again. This is useful when your application needs tokens for multiple APIs that fall under the same Auth0 tenant's refresh-token policy.

### Enabling MRRT

Set `useMrrt: true` alongside `useRefreshTokens: true` when configuring the plugin:

```js
import { createAuth0 } from '@auth0/auth0-vue';

const app = createApp(App);

app.use(
  createAuth0({
    domain: '<AUTH0_DOMAIN>',
    clientId: '<AUTH0_CLIENT_ID>',
    useRefreshTokens: true,  // required — MRRT relies on the refresh token grant
    useMrrt: true,           // enable MRRT
    authorizationParams: {
      redirect_uri: '<MY_CALLBACK_URL>',
      audience: 'https://api.example.com'  // primary API audience
    }
  })
);

app.mount('#app');
```

### Requesting tokens for a different audience

Once MRRT is enabled, call `getAccessTokenSilently` with a different `audience`. The SDK will use the existing refresh token to obtain an access token for that audience without requiring a new login:

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { getAccessTokenSilently } = useAuth0();

      return {
        fetchFromSecondApi: async () => {
          // The SDK exchanges the existing refresh token for a token
          // scoped to this audience — no new login required
          const token = await getAccessTokenSilently({
            authorizationParams: { audience: 'https://api2.example.com' }
          });

          const response = await fetch('https://api2.example.com/data', {
            headers: { Authorization: `Bearer ${token}` }
          });
          return response.json();
        }
      };
    }
  };
</script>
```

### Error handling

If the authorization server grants fewer scopes than requested during an MRRT cross-audience exchange, `getAccessTokenSilently` throws a `MissingScopesError`. Catch it to handle downscoped responses gracefully:

```js
import { MissingScopesError } from '@auth0/auth0-vue';

const { getAccessTokenSilently } = useAuth0();

try {
  const token = await getAccessTokenSilently({
    authorizationParams: { audience: 'https://api2.example.com' }
  });
} catch (e) {
  if (e instanceof MissingScopesError) {
    // The server granted fewer scopes than requested for this audience.
    // Redirect the user to log in and request the missing scopes.
  }
}
```

Set `useRefreshTokensFallback: true` to have the SDK automatically fall back to a hidden iframe instead of throwing when scopes are missing:

```js
app.use(
  createAuth0({
    domain: '<AUTH0_DOMAIN>',
    clientId: '<AUTH0_CLIENT_ID>',
    useRefreshTokens: true,
    useMrrt: true,
    useRefreshTokensFallback: true,  // fall back to iframe on missing scopes
    authorizationParams: {
      redirect_uri: '<MY_CALLBACK_URL>',
      audience: 'https://api.example.com'
    }
  })
);
```

## Revoke Refresh Token

Invalidate the current refresh token via the `/oauth/revoke` endpoint. Once revoked, the token can no longer be used to obtain new access tokens. This is useful when you want to stop silent token renewal — for example, after a password change or detecting suspicious activity — without performing a full logout.

> [!NOTE]
> This is a no-op if `useRefreshTokens` is not enabled.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { revokeRefreshToken } = useAuth0();

      return {
        revoke: async () => {
          try {
            await revokeRefreshToken();
          } catch (e) {
            console.error(e);
          }
        }
      };
    }
  };
</script>
```

```html
<template>
  <div>
    <button @click="revoke">Revoke Refresh Token</button>
  </div>
</template>
```

<details>
  <summary>Using Options API</summary>

```html
<template>
  <div>
    <button @click="revoke">Revoke Refresh Token</button>
  </div>
</template>

<script>
  export default {
    methods: {
      async revoke() {
        try {
          await this.$auth0.revokeRefreshToken();
        } catch (e) {
          console.error(e);
        }
      }
    }
  };
</script>
```

</details>

To target a specific audience, pass it as an option. When omitted, the audience configured in `authorizationParams` is used:

```js
const { revokeRefreshToken } = useAuth0();

await revokeRefreshToken({ audience: 'https://api.example.com' });
```

> [!IMPORTANT]
> With [MRRT](#multi-resource-refresh-tokens-mrrt) enabled, a single refresh token can cover multiple audiences — revoking it for one audience invalidates it for every audience that shares it.

Errors thrown by `revokeRefreshToken` are captured in the `error` ref returned by `useAuth0()`, in addition to being re-thrown.

> [!NOTE]
> Revoking the refresh token does not end the session — `isAuthenticated` remains `true` and the current access token stays valid until it expires. After that, `getAccessTokenSilently` throws an error with `error: 'missing_refresh_token'`. If `useRefreshTokensFallback` is enabled, the SDK instead falls back to a hidden iframe, which can still obtain new tokens silently while the Auth0 session is active. To immediately tear down the session, call `logout()` after revoking:
> ```js
> const { revokeRefreshToken, logout } = useAuth0();
> await revokeRefreshToken();
> await logout({ openUrl: false });
> ```
>
> With [Online Access](#online-access-online-refresh-tokens) (`refreshTokenMode: RefreshTokenMode.Online`), revoking the Online Refresh Token also ends the Auth0 session and clears the local cache, so `isAuthenticated` becomes `false` and `user` and `idTokenClaims` are cleared right away.

## Multi-Factor Authentication (MFA)

The `mfa` property on the object returned by `useAuth0` gives access to all MFA operations. MFA flows are triggered when `getAccessTokenSilently` throws a `MfaRequiredError`.

> **Prerequisites:** MFA requires refresh token rotation to be enabled in the Auth0 client configuration (`useRefreshTokens: true`).

### Setup

Configure your Auth0 client with refresh tokens:

```js
import { createAuth0 } from '@auth0/auth0-vue';

const app = createApp(App);

app.use(
  createAuth0({
    domain: '<AUTH0_DOMAIN>',
    clientId: '<AUTH0_CLIENT_ID>',
    authorizationParams: {
      redirect_uri: window.location.origin
    },
    useRefreshTokens: true
  })
);
```

### Handling the MFA Required Error

When `getAccessTokenSilently` results in an MFA requirement, it throws `MfaRequiredError`. Check `mfa_requirements.enroll` first — if it is non-empty the user must enroll a new factor before they can authenticate; otherwise proceed with a challenge against an existing authenticator:

```html
<script>
  import { useAuth0, MfaRequiredError } from '@auth0/auth0-vue';
  import { ref } from 'vue';

  export default {
    setup() {
      const { getAccessTokenSilently, mfa } = useAuth0();
      const mfaToken = ref(null);

      const fetchToken = async () => {
        try {
          const token = await getAccessTokenSilently({
            authorizationParams: { audience: 'https://api.example.com' }
          });
          console.log('Access token:', token);
        } catch (e) {
          if (e instanceof MfaRequiredError) {
            mfaToken.value = e.mfa_token;

            if (e.mfa_requirements?.enroll?.length) {
              // User has no authenticators yet — show enrollment UI
              const factors = await mfa.getEnrollmentFactors(e.mfa_token);
              // present factors to the user (see Enrollment Flow below)
            } else {
              // User is already enrolled — show challenge UI
              const authenticators = await mfa.getAuthenticators(e.mfa_token);
              // present authenticators to the user (see Challenge Flow below)
            }
          }
        }
      };

      return { fetchToken, mfaToken };
    }
  };
</script>
```

### Challenge Flow

Use the challenge flow when the user already has an enrolled authenticator.

> **Note:** `mfa.verify()` returns raw tokens but does **not** automatically update Vue's reactive state (`isAuthenticated`, `user`, `idTokenClaims`). Call `checkSession()` after a successful `verify()` to refresh the auth state in your components.

#### OTP (TOTP / Authenticator App)

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';
  import { ref } from 'vue';

  export default {
    setup() {
      const { mfa, checkSession } = useAuth0();
      const otpCode = ref('');

      const verifyOtp = async (mfaToken) => {
        // For OTP, no challenge call is required — the user enters
        // the code directly from their authenticator app.
        await mfa.verify({
          mfaToken,
          otp: otpCode.value
        });
        // Refresh Vue reactive state (isAuthenticated, user, etc.)
        await checkSession();
      };

      return { otpCode, verifyOtp };
    }
  };
</script>
```

#### SMS / Email OTP

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';
  import { ref } from 'vue';

  export default {
    setup() {
      const { mfa, checkSession } = useAuth0();
      const bindingCode = ref('');
      const oobCode = ref('');

      const sendChallenge = async (mfaToken, authenticatorId) => {
        const challenge = await mfa.challenge({
          mfaToken,
          challengeType: 'oob',
          authenticatorId
        });
        oobCode.value = challenge.oobCode;
      };

      const verifyOob = async (mfaToken) => {
        await mfa.verify({
          mfaToken,
          oobCode: oobCode.value,
          bindingCode: bindingCode.value
        });
        // Refresh Vue reactive state (isAuthenticated, user, etc.)
        await checkSession();
      };

      return { bindingCode, oobCode, sendChallenge, verifyOob };
    }
  };
</script>
```

#### Recovery Code

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';
  import { ref } from 'vue';

  export default {
    setup() {
      const { mfa, checkSession } = useAuth0();
      const recoveryCode = ref('');

      const verifyRecoveryCode = async (mfaToken) => {
        const tokens = await mfa.verify({
          mfaToken,
          recoveryCode: recoveryCode.value
        });
        // Auth0 rotates the recovery code on use — save the replacement or the
        // user will be locked out if they need to fall back again.
        if (tokens.recovery_code) {
          console.warn('Save your new recovery code:', tokens.recovery_code);
        }
        // Refresh Vue reactive state (isAuthenticated, user, etc.)
        await checkSession();
      };

      return { recoveryCode, verifyRecoveryCode };
    }
  };
</script>
```

### Enrollment Flow

Use the enrollment flow when the user has no authenticators yet. Call `getEnrollmentFactors` to discover what they can enroll in.

#### Discover Enrollment Options

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';
  import { ref } from 'vue';

  export default {
    setup() {
      const { mfa } = useAuth0();
      const enrollmentFactors = ref([]);

      const loadEnrollmentOptions = async (mfaToken) => {
        enrollmentFactors.value = await mfa.getEnrollmentFactors(mfaToken);
        // e.g. [{ type: 'otp' }, { type: 'phone' }, { type: 'push-notification' }]
      };

      return { enrollmentFactors, loadEnrollmentOptions };
    }
  };
</script>
```

#### Enroll TOTP

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';
  import { ref } from 'vue';

  export default {
    setup() {
      const { mfa } = useAuth0();
      const barcodeUri = ref('');
      const secret = ref('');

      const enrollTotp = async (mfaToken) => {
        const enrollment = await mfa.enroll({
          mfaToken,
          factorType: 'otp'
        });
        barcodeUri.value = enrollment.barcodeUri; // Render as QR code
        secret.value = enrollment.secret;         // Show as manual entry fallback
      };

      return { barcodeUri, secret, enrollTotp };
    }
  };
</script>
```

#### Enroll SMS

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { mfa } = useAuth0();

      const enrollSms = async (mfaToken, phoneNumber) => {
        await mfa.enroll({
          mfaToken,
          factorType: 'sms',
          phoneNumber // E.164 format, e.g. '+12025551234'
        });
        // An OOB code is sent via SMS — prompt the user to enter it
      };

      return { enrollSms };
    }
  };
</script>
```

### Error Handling

The `mfa` client throws typed errors for each operation:

```html
<script>
  import {
    useAuth0,
    MfaRequiredError,
    MfaListAuthenticatorsError,
    MfaEnrollmentError,
    MfaChallengeError,
    MfaVerifyError,
    MfaEnrollmentFactorsError
  } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { getAccessTokenSilently, mfa } = useAuth0();

      const handleMfaFlow = async () => {
        try {
          await getAccessTokenSilently();
        } catch (e) {
          if (!(e instanceof MfaRequiredError)) throw e;

          try {
            const authenticators = await mfa.getAuthenticators(e.mfa_token);
            // ... drive challenge/enrollment UI
          } catch (mfaError) {
            if (mfaError instanceof MfaListAuthenticatorsError) {
              console.error('Failed to list authenticators:', mfaError.error_description);
            } else if (mfaError instanceof MfaVerifyError) {
              console.error('Verification failed:', mfaError.error_description);
            } else if (mfaError instanceof MfaEnrollmentError) {
              console.error('Enrollment failed:', mfaError.error_description);
            } else if (mfaError instanceof MfaChallengeError) {
              console.error('Challenge failed:', mfaError.error_description);
            } else if (mfaError instanceof MfaEnrollmentFactorsError) {
              console.error('Failed to retrieve enrollment factors:', mfaError.error_description);
            }
          }
        }
      };

      return { handleMfaFlow };
    }
  };
</script>
```

### Options API

All MFA operations are also available via the Options API using `this.$auth0.mfa`:

```html
<script>
  import { MfaRequiredError } from '@auth0/auth0-vue';

  export default {
    data() {
      return {
        mfaToken: null,
        authenticators: []
      };
    },
    methods: {
      async fetchToken() {
        try {
          await this.$auth0.getAccessTokenSilently({
            authorizationParams: { audience: 'https://api.example.com' }
          });
        } catch (e) {
          if (e instanceof MfaRequiredError) {
            this.mfaToken = e.mfa_token;
            if (e.mfa_requirements?.enroll?.length) {
              // User needs to enroll — show enrollment UI
            } else {
              // User is already enrolled — show challenge UI
              this.authenticators = await this.$auth0.mfa.getAuthenticators(e.mfa_token);
            }
          }
        }
      },
      async verifyOtp(otpCode) {
        await this.$auth0.mfa.verify({
          mfaToken: this.mfaToken,
          otp: otpCode
        });
        // Refresh Vue reactive state (isAuthenticated, user, etc.)
        await this.$auth0.checkSession();
      }
    }
  };
</script>
```

## Step-Up Authentication

Step-Up Authentication is an alternative to building a custom MFA UI. When `interactiveErrorHandler: 'popup'` is configured, `getAccessTokenSilently()` automatically handles any `mfa_required` error by opening a Universal Login popup for the user to complete MFA — the token is then returned transparently with no extra code needed in your components.

### Setup

```js
import { createAuth0 } from '@auth0/auth0-vue';

const app = createApp(App);

app.use(
  createAuth0({
    domain: '<AUTH0_DOMAIN>',
    clientId: '<AUTH0_CLIENT_ID>',
    authorizationParams: {
      redirect_uri: window.location.origin
    },
    useRefreshTokens: true,
    interactiveErrorHandler: 'popup'
  })
);
```

### Usage

With `interactiveErrorHandler: 'popup'` set, no special error handling is needed. If Auth0 requires MFA, the SDK opens Universal Login in a popup automatically:

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { getAccessTokenSilently } = useAuth0();

      const fetchToken = async () => {
        // If MFA is required, the SDK opens a popup automatically.
        // The token is returned once the user completes authentication.
        const token = await getAccessTokenSilently({
          authorizationParams: { audience: 'https://api.example.com' }
        });
        console.log('Access token:', token);
      };

      return { fetchToken };
    }
  };
</script>
```

If there is a problem with the popup, `getAccessTokenSilently` will throw one of `PopupOpenError`, `PopupCancelledError`, or `PopupTimeoutError`.

## Custom Token Exchange

Exchange an external token for Auth0 tokens using the Custom Token Exchange grant ([RFC 8693](https://www.rfc-editor.org/rfc/rfc8693)). This establishes a full Auth0 session — after a successful exchange, `isAuthenticated` will be `true` and `user` will be populated.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { loginWithCustomTokenExchange, isAuthenticated, user } = useAuth0();

      const exchangeToken = async (externalToken) => {
        try {
          await loginWithCustomTokenExchange({
            subject_token: externalToken,
            subject_token_type: 'urn:your-company:legacy-system-token',
            audience: 'https://api.example.com/',
            scope: 'openid profile email'
          });
        } catch (e) {
          console.error('Token exchange failed:', e);
        }
      };

      return { exchangeToken, isAuthenticated, user };
    }
  };
</script>
```

<details>
  <summary>Using Options API</summary>

```html
<script>
  export default {
    methods: {
      async exchangeToken(externalToken) {
        try {
          await this.$auth0.loginWithCustomTokenExchange({
            subject_token: externalToken,
            subject_token_type: 'urn:your-company:legacy-system-token',
            audience: 'https://api.example.com/',
            scope: 'openid profile email'
          });
        } catch (e) {
          console.error('Token exchange failed:', e);
        }
      }
    }
  };
</script>
```

</details>

**Notes:**
- `subject_token_type` must be a namespaced URI under your organization's control. Well-known prefixes such as `urn:ietf:params:oauth:*`, `urn:auth0:*`, and `https://auth0.com/*` are reserved and should not be used for custom token types. See the [Auth0 Custom Token Exchange documentation](https://auth0.com/docs/authenticate/login/custom-token-exchange) for details.
- The external token must be validated in an Auth0 Action using strong cryptographic verification.
- `audience` and `scope` fall back to the SDK's configured defaults if not provided.

## Passkeys

Passkeys provide password-less authentication using platform biometrics (Face ID, Touch ID, Windows Hello) or security keys via the WebAuthn standard. The SDK supports two flows:

- **Signup**: Register a new user with a passkey
- **Login**: Authenticate an existing user with a passkey

- [Setup](#setup-2)
- [Important: Use Refresh Tokens with Passkeys](#important-use-refresh-tokens-with-passkeys)
- [Signup with Passkey](#signup-with-passkey)
- [Login with Passkey](#login-with-passkey)
- [Granular Passkey APIs](#granular-passkey-apis)
- [Identifier Verification](#identifier-verification)
- [Complete Passkey Flow Example](#complete-passkey-flow-example)
- [Passkey Error Handling](#passkey-error-handling)

### Setup

Before using passkeys, ensure the following are configured in your [Auth0 Dashboard](https://manage.auth0.com):

1. **Enable passkey authentication method**: Go to **Authentication** > **Database** > your connection > **Authentication Methods** > **Passkey**.
2. **Enable the WebAuthn passkey grant**: Go to your **Application** > **Advanced Settings** > **Grant Types** and enable the **Passkey** grant.
3. **Custom domain required**: Passkeys are bound to an origin (domain). A [custom domain](https://auth0.com/docs/customize/custom-domains) must be configured — passkeys will not work on the default `*.auth0.com` domain.

### Important: Use Refresh Tokens with Passkeys

> **Important:** When using passkeys, you **must** configure `createAuth0` with `useRefreshTokens: true`.

Passkey authentication uses a direct token exchange (`/oauth/token` with the WebAuthn grant type) and does **not** create an Auth0 session cookie. Without refresh tokens, `getAccessTokenSilently()` will fail with `login_required` when the access token expires — or worse, silently return tokens for a different user if a prior redirect-based session cookie exists.

```js
// main.js
import { createApp } from 'vue';
import { createAuth0 } from '@auth0/auth0-vue';

const app = createApp(App);

app.use(
  createAuth0({
    domain: 'YOUR_AUTH0_DOMAIN',
    clientId: 'YOUR_AUTH0_CLIENT_ID',
    useRefreshTokens: true, // Required for passkey-based sessions
    authorizationParams: {
      redirect_uri: window.location.origin
    }
  })
);
```

It is also recommended to enable **Refresh Token Rotation** in your Auth0 Dashboard under **Applications** > your app > **Settings** > **Refresh Token Rotation**.

### Signup with Passkey

Register a new user with a passkey. The SDK handles the entire flow internally — requesting a challenge from Auth0, triggering the browser's WebAuthn credential creation ceremony, and exchanging the credential for tokens. After a successful call, `isAuthenticated`, `user`, and `getAccessTokenSilently()` all work as expected.

At least one user identifier (`email`, `phoneNumber`, or `username`) is required. Which identifiers are accepted depends on what is configured on your database connection.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { passkey } = useAuth0();

      const signupWithPasskey = async () => {
        await passkey.signup({
          email: 'user@example.com' // required — at least one of: email, phoneNumber, username
        });
      };

      return { signupWithPasskey };
    }
  };
</script>
```

All supported options:

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { passkey } = useAuth0();

      const signupWithPasskey = async () => {
        await passkey.signup({
          // Identifiers — at least one required
          email: 'user@example.com',
          phoneNumber: '+15551234567', // E.164 format
          username: 'janedoe',

          // Profile fields — all optional
          name: 'Jane Doe',           // display name
          givenName: 'Jane',
          familyName: 'Doe',
          nickname: 'janie',
          picture: 'https://example.com/avatar.png',
          userMetadata: { plan: 'pro' }, // stored in user_metadata on the Auth0 user

          // Context — optional
          realm: 'Username-Password-Authentication', // database connection name
          organization: 'org_abc123',
          deliveryMethod: 'text', // 'text' (SMS) or 'voice' — phone OTP channel, see Identifier Verification

          // Token control — optional
          scope: 'openid profile email read:products',
          audience: 'https://api.example.com'
        });
      };

      return { signupWithPasskey };
    }
  };
</script>
```

### Login with Passkey

Authenticate an existing user with their registered passkey. A single call handles the entire assertion flow.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { passkey } = useAuth0();

      const loginWithPasskey = async () => {
        await passkey.login();
        // Or with optional params:
        // await passkey.login({ realm, organization, scope, audience });
      };

      return { loginWithPasskey };
    }
  };
</script>
```

### Granular Passkey APIs

If you need control over the WebAuthn ceremony (for example, to show your own UI between steps), use the granular APIs. Get a challenge, run `navigator.credentials.create()` or `navigator.credentials.get()` yourself, then exchange the credential for tokens with `getTokenWithPasskey()`.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { passkey } = useAuth0();

      const granularSignup = async () => {
        const challenge = await passkey.getSignupChallenge({ email: 'user@example.com' });

        const credential = await navigator.credentials.create({
          publicKey: challenge.publicKey
        });

        if (!credential) {
          throw new Error('Credential creation cancelled');
        }

        await passkey.getTokenWithPasskey({
          authSession: challenge.authSession,
          credential
        });
      };

      const granularLogin = async () => {
        const challenge = await passkey.getLoginChallenge();

        const credential = await navigator.credentials.get({
          publicKey: challenge.publicKey
        });

        if (!credential) {
          throw new Error('Credential request cancelled');
        }

        await passkey.getTokenWithPasskey({
          authSession: challenge.authSession,
          credential
        });
      };

      return { granularSignup, granularLogin };
    }
  };
</script>
```

> [!NOTE]
> `getTokenWithPasskey()` updates `isAuthenticated`, `user`, and `idTokenClaims` just like `signup()` and `login()`. `getSignupChallenge()` and `getLoginChallenge()` do not change the auth state.

### Identifier Verification

Your database connection can ask new users to verify their email or phone number with a one-time code (OTP) during passkey signup. This is off by default and is turned on from the server side. When it's on, the server sends the codes and gives tokens only after they are correct.

The SDK supports this in both signup flows. The codes are collected **before** the passkey prompt, and the user sees the passkey prompt only once, even if they type a wrong code.

#### With `signup()`

`signup()` stops before the passkey prompt and throws `PasskeyVerificationRequiredError`. Ask the user for a code for each identifier in `error.verificationRequired`, then call `continueSignup()`:

```html
<template>
  <form v-if="!verificationRequired.length" @submit.prevent="startSignup">
    <input v-model="email" type="email" placeholder="Email" required />
    <button type="submit">Sign up with Passkey</button>
  </form>
  <form v-else @submit.prevent="submitCodes">
    <label v-for="identifier in verificationRequired" :key="identifier">
      Code sent to your {{ identifier }}
      <input
        v-model="codes[identifier]"
        inputmode="numeric"
        autocomplete="one-time-code"
        required
      />
    </label>
    <button type="submit">Verify and create passkey</button>
  </form>
  <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
</template>

<script>
  import { reactive, ref } from 'vue';
  import {
    useAuth0,
    PasskeyVerificationRequiredError,
    PasskeyGetTokenError,
    PasskeyError
  } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { passkey } = useAuth0();
      const email = ref('');
      const verificationRequired = ref([]);
      const codes = reactive({});
      const errorMessage = ref('');

      const startSignup = async () => {
        errorMessage.value = '';
        try {
          await passkey.signup({ email: email.value });
          // No verification needed: the user is now signed in
        } catch (error) {
          if (error instanceof PasskeyVerificationRequiredError) {
            // Stopped before the passkey prompt
            verificationRequired.value = error.verificationRequired; // e.g. ['email']
          } else {
            errorMessage.value = error.message;
          }
        }
      };

      const submitCodes = async () => {
        // Send codes only for the identifiers that are still required
        const verification = Object.fromEntries(
          verificationRequired.value.map(identifier => [identifier, codes[identifier]])
        );

        try {
          // The first call shows the passkey prompt. Retries reuse the same passkey
          await passkey.continueSignup(verification);
          verificationRequired.value = [];
          errorMessage.value = '';
          // isAuthenticated and user are now updated automatically
        } catch (error) {
          if (error instanceof PasskeyGetTokenError && error.isRetryable) {
            // Wrong code, session still active. Ask again for these identifiers only
            verificationRequired.value = error.verificationRequired;
            verificationRequired.value.forEach(identifier => (codes[identifier] = ''));
            errorMessage.value = 'That code is not correct. Please try again.';
          } else if (
            error instanceof PasskeyError &&
            error.code === 'missing_verification_code'
          ) {
            // Nothing was sent and the pending signup is kept. Keep the form open
            errorMessage.value = 'Enter a code for each field.';
          } else {
            verificationRequired.value = [];
            errorMessage.value = 'Signup could not be completed. Please start again.';
          }
        }
      };

      return { email, verificationRequired, codes, errorMessage, startSignup, submitCodes };
    }
  };
</script>
```

> [!NOTE]
> The pending signup is kept in memory only. If the page reloads, `continueSignup()` throws a `PasskeyError` with code `no_pending_signup`. Call `signup()` again to start over.

> [!NOTE]
> Like other passkey errors, `PasskeyVerificationRequiredError` is also captured in the `error` ref returned by `useAuth0()`. If your app shows `error` globally, skip this error there. The `error` ref is cleared once `continueSignup()` succeeds.

#### With the granular APIs

Check `verificationRequired` on the challenge and collect the codes **before** calling `navigator.credentials.create()`. Pass them as `verification` to `getTokenWithPasskey()`. On a retry, send the **same** `credential` with `error.authSession` and new codes for `error.verificationRequired`:

```html
<script>
  import { useAuth0, PasskeyGetTokenError } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { passkey } = useAuth0();

      const granularSignupWithVerification = async email => {
        const challenge = await passkey.getSignupChallenge({ email });

        // Collect codes first, so the passkey prompt shows only once
        let codes = challenge.verificationRequired
          ? await askUserForCodes(challenge.verificationRequired) // your UI, e.g. { email: '123456' }
          : undefined;

        const credential = await navigator.credentials.create({
          publicKey: challenge.publicKey
        });

        if (!credential) {
          throw new Error('Credential creation cancelled');
        }

        let authSession = challenge.authSession;
        // The server limits the attempts. Retry only while the error is retryable
        for (;;) {
          try {
            return await passkey.getTokenWithPasskey({
              authSession,
              credential, // same credential on every retry
              verification: codes
            });
          } catch (error) {
            if (!(error instanceof PasskeyGetTokenError && error.isRetryable)) {
              throw error;
            }
            authSession = error.authSession;
            codes = await askUserForCodes(error.verificationRequired);
          }
        }
      };

      return { granularSignupWithVerification };
    }
  };
</script>
```

#### Which errors can be retried

| Error | Retry? | What to do |
|---|---|---|
| `PasskeyGetTokenError` with `isRetryable: true` (wrong code, session still active) | Yes | The error has `code`, `authSession` and `verificationRequired`. Ask for new codes for `error.verificationRequired`. With the granular APIs, also pass `error.authSession` and the same `credential` |
| `PasskeyError` with code `missing_verification_code` (a code is missing or empty) | Yes | Call the same method again with a code for each identifier. Nothing was sent, so the session is still active |
| `MfaRequiredError` | No | Finish with MFA using `error.mfa_token`. See [Multi-Factor Authentication](#multi-factor-authentication-mfa) |
| Any other error, for example an expired code or session, or a `PasskeyGetTokenError` with `isRetryable: false` | No | Start the signup again with `signup()` |


The server decides how many attempts are allowed. A wrong code is retryable only while the error response includes an auth session (`isRetryable: true`). When the attempts run out, the error is no longer retryable, so start the signup again.

#### Phone delivery method

For phone verification, pass `deliveryMethod: 'text'` (SMS) or `'voice'` to `signup()` or `getSignupChallenge()` to choose how the code is sent.

```js
await passkey.signup({ phoneNumber: '+14155550100', deliveryMethod: 'voice' });
```

### Complete Passkey Flow Example

If the connection requires identifier verification, `signup()` throws `PasskeyVerificationRequiredError` (it is not a `PasskeyError`). Handle it as shown in [Identifier Verification](#identifier-verification).

```html
<template>
  <div v-if="isAuthenticated">
    <p>Welcome, {{ user.name }}!</p>
  </div>
  <div v-else>
    <button @click="handleSignup">Sign up with Passkey</button>
    <button @click="handleLogin">Sign in with Passkey</button>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
  </div>
</template>

<script>
  import { ref } from 'vue';
  import {
    useAuth0,
    PasskeyError,
    PasskeyRegisterError,
    PasskeyVerificationRequiredError
  } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { passkey, isAuthenticated, user } = useAuth0();
      const errorMessage = ref('');

      const handleSignup = async () => {
        try {
          await passkey.signup({ email: 'user@example.com' });
          // isAuthenticated and user are now updated automatically
        } catch (error) {
          if (error instanceof PasskeyVerificationRequiredError) {
            // Collect codes for error.verificationRequired and call
            // passkey.continueSignup(). See Identifier Verification
          } else if (error instanceof PasskeyRegisterError) {
            errorMessage.value = `Registration failed: ${error.message}`;
          } else if (error instanceof PasskeyError) {
            errorMessage.value = `Passkey error: ${error.message}`;
          }
        }
      };

      const handleLogin = async () => {
        try {
          await passkey.login();
          // isAuthenticated and user are now updated automatically
        } catch (error) {
          if (error instanceof PasskeyError) {
            errorMessage.value = `Passkey error: ${error.message}`;
          }
        }
      };

      return { isAuthenticated, user, errorMessage, handleSignup, handleLogin };
    }
  };
</script>
```

<details>
  <summary>Using Options API</summary>

```html
<script>
  import {
    PasskeyError,
    PasskeyRegisterError,
    PasskeyVerificationRequiredError
  } from '@auth0/auth0-vue';

  export default {
    data() {
      return { errorMessage: '' };
    },
    methods: {
      async handleSignup() {
        try {
          await this.$auth0.passkey.signup({ email: 'user@example.com' });
        } catch (error) {
          if (error instanceof PasskeyVerificationRequiredError) {
            // Collect codes for error.verificationRequired and call
            // this.$auth0.passkey.continueSignup(). See Identifier Verification
          } else if (error instanceof PasskeyRegisterError) {
            this.errorMessage = `Registration failed: ${error.message}`;
          } else if (error instanceof PasskeyError) {
            this.errorMessage = `Passkey error: ${error.message}`;
          }
        }
      },
      async handleLogin() {
        try {
          await this.$auth0.passkey.login();
        } catch (error) {
          if (error instanceof PasskeyError) {
            this.errorMessage = `Passkey error: ${error.message}`;
          }
        }
      }
    }
  };
</script>
```

</details>

### Passkey Error Handling

All passkey methods throw typed errors for precise error handling:

```html
<script>
  import { useAuth0, PasskeyError, PasskeyRegisterError, PasskeyChallengeError } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { passkey } = useAuth0();

      const signupWithPasskey = async () => {
        try {
          await passkey.signup({ email: 'user@example.com' });
        } catch (error) {
          if (error instanceof PasskeyRegisterError) {
            // Registration ceremony failed (e.g. user cancelled biometric prompt)
            console.error('Registration failed:', error.message);
          } else if (error instanceof PasskeyChallengeError) {
            // Could not obtain the WebAuthn challenge from Auth0
            console.error('Challenge error:', error.message);
          } else if (error instanceof PasskeyError) {
            // General passkey error
            console.error('Passkey error:', error.message);
          }
        }
      };

      const loginWithPasskey = async () => {
        try {
          await passkey.login();
        } catch (error) {
          if (error instanceof PasskeyError) {
            console.error('Login failed:', error.message);
          }
        }
      };

      return { signupWithPasskey, loginWithPasskey };
    }
  };
</script>
```

If your tenant requires MFA after a passkey login, `passkey.login()` will throw an `MfaRequiredError`. Handle it using the MFA API:

```html
<script>
  import { useAuth0, PasskeyError, MfaRequiredError } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { passkey, mfa } = useAuth0();

      const loginWithPasskey = async () => {
        try {
          await passkey.login();
        } catch (error) {
          if (error instanceof MfaRequiredError) {
            // MFA step-up required — proceed with the MFA API
            const mfaToken = error.mfa_token;
            const authenticators = await mfa.getAuthenticators(mfaToken);
            // continue with challenge/verify flow — see the MFA section for full examples
          } else if (error instanceof PasskeyError) {
            console.error('Login failed:', error.message);
          }
        }
      };

      return { loginWithPasskey };
    }
  };
</script>
```

> **Tip:** Both `signup()` and `login()` throw an error if the user cancels the biometric prompt. Wrap calls in `try/catch` to handle cancellation, network failures, or misconfigured connections.

When identifier verification is required and the user enters a wrong code, `continueSignup()` and `getTokenWithPasskey()` throw a `PasskeyGetTokenError` with `isRetryable: true`. Collect new codes for `error.verificationRequired` and call `continueSignup()` again (the same passkey is reused), or call `getTokenWithPasskey()` again with `error.authSession` and the same `credential`. See [Identifier Verification](#identifier-verification). Other token exchange failures are thrown as before (or an `MfaRequiredError` for `mfa_required`).

```js
import { PasskeyGetTokenError } from '@auth0/auth0-vue';

try {
  await passkey.continueSignup(codes);
} catch (error) {
  if (error instanceof PasskeyGetTokenError && error.isRetryable) {
    // Wrong code, session still active. Ask again for error.verificationRequired
  } else {
    throw error;
  }
}
```

## MyAccount API

The MyAccount API lets you manage the current user's profile, authentication methods, factors, and connected accounts directly from your Vue application.

> **Note:** The MyAccount API requires the MyAccount audience (`https://{your-domain}/me/`) and the corresponding scopes in your `authorizationParams`. If your app uses a custom API audience alongside MyAccount, you will also need refresh tokens and MRRT.

- [Setup](#setup-3)
- [Factors](#factors)
- [Authentication Methods](#authentication-methods)
- [Enrollment](#enrollment)
- [Profile](#profile)
- [MyAccount Error Handling](#myaccount-error-handling)

### Setup

The MyAccount API uses the `https://<YOUR_AUTH0_DOMAIN>/me/` audience. If your app is also configured with a different API audience, add `useRefreshTokens: true` and `useMrrt: true` so the SDK can automatically obtain a MyAccount-scoped token via the refresh token grant without requiring a separate login.

Configure your Auth0 client with the MyAccount audience and required scopes:

```js
// main.js
import { createApp } from 'vue';
import { createAuth0 } from '@auth0/auth0-vue';

const app = createApp(App);

app.use(
  createAuth0({
    domain: 'YOUR_AUTH0_DOMAIN',
    clientId: 'YOUR_AUTH0_CLIENT_ID',
    authorizationParams: {
      redirect_uri: window.location.origin,
      audience: 'https://YOUR_AUTH0_DOMAIN/me/',
      scope: 'openid profile email read:me:factors read:me:authentication_methods create:me:authentication_methods update:me:authentication_methods delete:me:authentication_methods read:me:profile update:me:profile'
    }
  })
);
```

If your application also calls a separate API, configure MRRT so both audiences share the same refresh token:

```js
app.use(
  createAuth0({
    domain: 'YOUR_AUTH0_DOMAIN',
    clientId: 'YOUR_AUTH0_CLIENT_ID',
    useRefreshTokens: true,
    useMrrt: true,  // allows the refresh token to be used across multiple audiences
    authorizationParams: {
      redirect_uri: window.location.origin,
      audience: 'https://api.example.com',  // your own API — MyAccount tokens are fetched automatically via MRRT
    }
  })
);
```

### Factors

Get the list of MFA factors and their enabled status for the current user.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      const loadFactors = async () => {
        const factors = await myAccount.getFactors();
        // [{ type: 'totp', usage: ['secondary'] }, ...]
        console.log(factors);
      };

      return { loadFactors };
    }
  };
</script>
```

### Authentication Methods

#### List all authentication methods

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      const loadMethods = async () => {
        const methods = await myAccount.getAuthenticationMethods();
        console.log(methods);
      };

      return { loadMethods };
    }
  };
</script>
```

#### Get a single authentication method by ID

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      const loadMethod = async (methodId) => {
        const method = await myAccount.getAuthenticationMethod(methodId);
        console.log(method);
      };

      return { loadMethod };
    }
  };
</script>
```

#### Update an authentication method

Rename a `totp` or `push-notification` method using the `name` field. For `phone` methods, update the preferred delivery channel using `preferred_authentication_method`.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      // Rename a totp or push-notification method
      const renameMethod = async (methodId) => {
        const updated = await myAccount.updateAuthenticationMethod(methodId, {
          name: 'My Authenticator App'
        });
        console.log(updated);
      };

      // Update preferred delivery channel for a phone method
      const updatePhoneMethod = async (methodId) => {
        const updated = await myAccount.updateAuthenticationMethod(methodId, {
          preferred_authentication_method: 'voice' // 'sms' | 'voice'
        });
        console.log(updated);
      };

      return { renameMethod, updatePhoneMethod };
    }
  };
</script>
```

#### Delete an authentication method

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      const deleteMethod = async (methodId) => {
        await myAccount.deleteAuthenticationMethod(methodId);
      };

      return { deleteMethod };
    }
  };
</script>
```

### Enrollment

Enrollment is a two-step flow: request a challenge, then verify the credential.

#### Passkey

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      const enrollPasskey = async () => {
        // Step 1: get the WebAuthn creation challenge
        const challenge = await myAccount.enrollmentChallenge({ type: 'passkey' });

        // Step 2: trigger the browser WebAuthn ceremony
        const credential = await navigator.credentials.create({
          publicKey: {
            ...challenge.authn_params_public_key,
            challenge: base64urlToBuffer(challenge.authn_params_public_key.challenge), // decode base64url → ArrayBuffer
            user: {
              ...challenge.authn_params_public_key.user,
              id: base64urlToBuffer(challenge.authn_params_public_key.user.id) // decode base64url → ArrayBuffer
            }
          }
        });

        // Step 3: verify and complete enrollment
        const method = await myAccount.enrollmentVerify({
          type: 'passkey',
          location: challenge.location,
          auth_session: challenge.auth_session,
          authn_response: serializeCredential(credential) // serialize PublicKeyCredential → plain object
        });

        console.log('Enrolled passkey:', method);
      };

      return { enrollPasskey };
    }
  };
</script>
```

> **Note:** The WebAuthn API requires binary buffers for `challenge` and `user.id`, and expects a plain serializable object when sending the credential back to Auth0. You will need two small helpers:
> - `base64urlToBuffer(str)` — converts a base64url string to `ArrayBuffer`. See [MDN: Base64 encoding and decoding](https://developer.mozilla.org/en-US/docs/Glossary/Base64) or use a library such as [`@simplewebauthn/browser`](https://simplewebauthn.dev).
> - `serializeCredential(credential)` — converts the `PublicKeyCredential` returned by `navigator.credentials.create()` into a plain JSON-serializable object. Most WebAuthn libraries provide this out of the box.

#### Email

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      const enrollEmail = async (email, otpCode) => {
        // Step 1: request OTP to the email address
        const challenge = await myAccount.enrollmentChallenge({
          type: 'email',
          email
        });

        // Step 2: verify with the OTP the user received
        await myAccount.enrollmentVerify({
          type: 'email',
          location: challenge.location,
          auth_session: challenge.auth_session,
          otp_code: otpCode
        });
      };

      return { enrollEmail };
    }
  };
</script>
```

#### Phone

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      const enrollPhone = async (phoneNumber, otpCode) => {
        // Step 1: request OTP to the phone number
        const challenge = await myAccount.enrollmentChallenge({
          type: 'phone',
          phone_number: phoneNumber,
          preferred_authentication_method: 'sms'
        });

        // Step 2: verify with the OTP the user received
        await myAccount.enrollmentVerify({
          type: 'phone',
          location: challenge.location,
          auth_session: challenge.auth_session,
          otp_code: otpCode
        });
      };

      return { enrollPhone };
    }
  };
</script>
```

#### TOTP (Authenticator App)

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      const enrollTotp = async (otpCode) => {
        // Step 1: get the TOTP secret and QR code URI
        const challenge = await myAccount.enrollmentChallenge({ type: 'totp' });
        // challenge.barcode_uri  — render as a QR code for the user to scan
        // challenge.manual_input_code — fallback manual entry code

        // Step 2: user scans QR code and enters the generated OTP to confirm
        await myAccount.enrollmentVerify({
          type: 'totp',
          location: challenge.location,
          auth_session: challenge.auth_session,
          otp_code: otpCode
        });
      };

      return { enrollTotp };
    }
  };
</script>
```

#### Password

> [!NOTE]
> Password management through the My Account API is currently in [Early Access](https://auth0.com/docs/troubleshoot/product-lifecycle/product-release-stages#early-access). The feature must be enabled for your tenant.

Users can set a password, change it, or remove it. The same two steps set a first password and change an existing one, and both need the `create:me:authentication_methods` scope. This works only for database connections, and not when the connection has self-service password changes disabled.

```html
<script>
  import { useAuth0, MyAccountApiError } from '@auth0/auth0-vue';
  import { ref } from 'vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();
      const challenge = ref(null);

      // Step 1: start, and get the connection's password policy
      const startPasswordChange = async () => {
        const result = await myAccount.enrollmentChallenge({
          type: 'password'
          // Optional: connection (the database connection name) and
          // identity_user_id (the identity to update, if the user has linked accounts)
        });

        // TypeScript needs this check before you can use result.policy
        if (result.type === 'password') {
          challenge.value = result;
          // Use challenge.value.policy to show the rules while the user types,
          // e.g. policy.complexity.min_length or policy.history.size
        }
      };

      // Step 2: verify, and set the new password
      const setPassword = async (newPassword) => {
        try {
          await myAccount.enrollmentVerify({
            type: 'password',
            location: challenge.value.location,
            auth_session: challenge.value.auth_session,
            new_password: newPassword // from your password form
          });
          // To look up or delete the password later, get its ID from
          // getAuthenticationMethods('password')
        } catch (err) {
          if (!(err instanceof MyAccountApiError)) throw err;
          // err.detail says why, e.g. 'Password is too weak' or
          // 'Invalid or expired session'. For a policy failure,
          // err.validation_errors lists the rules the password broke.

          // The auth_session works only once, so get a new one before the
          // user retries
          await startPasswordChange();
        }
      };

      return { challenge, startPasswordChange, setPassword };
    }
  };
</script>
```

The `auth_session` is short-lived and works only once. After any failed verify, including a password the policy rejects, call `enrollmentChallenge()` again (`startPasswordChange()` above) before the user retries.

In TypeScript, declare the ref as `ref<PasswordEnrollmentChallengeResponse | null>(null)`. `PasswordEnrollmentChallengeResponse` and `PasswordPolicy` are exported from `@auth0/auth0-vue`.

Passwords can't be changed with `updateAuthenticationMethod()`; use the two steps above. To remove a password, delete it. This needs the `delete:me:authentication_methods` scope (and `read:me:authentication_methods` to look up the ID). The API rejects the request unless the user has another primary authentication method, such as a passkey, and the database connection doesn't require a password.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      const removePassword = async () => {
        const [password] = await myAccount.getAuthenticationMethods('password');
        if (password) {
          await myAccount.deleteAuthenticationMethod(password.id);
        }
      };

      return { removePassword };
    }
  };
</script>
```

<a id="profile"></a>

### Profile [Beta]

> [!NOTE]
> The My Account Profile API is currently in [Beta](https://auth0.com/docs/troubleshoot/product-lifecycle/product-release-stages#beta). It might change before General Availability, and Auth0 does not support beta functionality for production use. The feature must be enabled for your tenant.

Read and update the current user's profile. `getUserProfile()` needs the `read:me:profile` scope, and `updateUserProfile()` needs `update:me:profile`. Add the scopes your app uses to the `scope` in your `authorizationParams` (see [Setup](#setup-3)).

> **Note:** The profile endpoints must be enabled for your tenant. If they aren't, or the scopes weren't granted, both methods fail: with a `MyAccountApiError` with `status` `403`, or with a `MissingScopesError` if you use refresh tokens with MRRT.

#### Get Profile

The response includes `profile_policy`, which describes each field. Use it to decide which fields the user can edit. `profile_policy` can be missing (for example, when you select `fields` without it), so fall back to an empty object:

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      const loadProfile = async () => {
        const profile = await myAccount.getUserProfile();
        // profile.given_name, profile.email, ...

        for (const [pointer, policy] of Object.entries(profile.profile_policy ?? {})) {
          const field = pointer.slice(1); // '/given_name' -> 'given_name'
          const editable = policy.access === 'read_write';
          // policy.reason — why the field is read-only, e.g. 'managed_by_identity_provider'
        }
      };

      return { loadProfile };
    }
  };
</script>
```

#### Select Fields

When you pass `fields`, `profile_policy` is only returned if you include it, and then only for the selected fields. Call `getUserProfile()` without `fields` to get the full policy.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      const loadProfileFields = async () => {
        // Only these fields, without profile_policy
        const basic = await myAccount.getUserProfile({
          fields: ['given_name', 'family_name', 'picture']
        });

        // These fields, with profile_policy for just these fields (for an edit form)
        const editable = await myAccount.getUserProfile({
          fields: ['given_name', 'family_name', 'profile_policy']
        });

        // Everything except profile_policy
        const withoutPolicy = await myAccount.getUserProfile({
          fields: ['profile_policy'],
          includeFields: false
        });
      };

      return { loadProfileFields };
    }
  };
</script>
```

#### Update Profile

Only the fields you send are changed. The response is the full updated profile. You can update `given_name`, `family_name`, `name`, `nickname` and `picture`. `email`, `phone_number` and `username` can't be changed here, and `null` isn't accepted for any field.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      const updateProfile = async () => {
        const updated = await myAccount.updateUserProfile({
          given_name: 'Alice',
          nickname: 'wonderland_alice'
        });
        console.log(updated);
      };

      return { updateProfile };
    }
  };
</script>
```

`updateUserProfile()` doesn't change `user` from `useAuth0()`. `user` comes from the ID token, so it keeps the old values until the SDK gets a new ID token. To show the new values right away, use the profile that `updateUserProfile()` returns. To update `user`, get new tokens with `getAccessTokenSilently({ cacheMode: 'off' })`:

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount, getAccessTokenSilently, user } = useAuth0();

      const updateAndRefreshUser = async () => {
        const updated = await myAccount.updateUserProfile({ given_name: 'Alice' });
        // updated.given_name is 'Alice', but user.value.given_name still has the old value

        await getAccessTokenSilently({ cacheMode: 'off' });
        // user.value now comes from the new ID token
      };

      return { user, updateAndRefreshUser };
    }
  };
</script>
```

If a field is read-only for this user (for example, `given_name` for a social login user), the request fails with a `MyAccountApiError` and nothing is saved. `err.validation_errors` says which field was rejected:

```html
<script>
  import { useAuth0, MyAccountApiError } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      const updateGivenName = async () => {
        try {
          await myAccount.updateUserProfile({ given_name: 'Alice' });
        } catch (err) {
          if (err instanceof MyAccountApiError) {
            err.validation_errors?.forEach(e => console.error(e.pointer, e.detail));
          }
        }
      };

      return { updateGivenName };
    }
  };
</script>
```

### MyAccount Error Handling

All MyAccount API errors throw `MyAccountApiError` with RFC 7807 fields.

```html
<script>
  import { useAuth0, MyAccountApiError } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { myAccount } = useAuth0();

      const enrollPasskey = async () => {
        try {
          const challenge = await myAccount.enrollmentChallenge({ type: 'passkey' });
          // ... complete enrollment
        } catch (err) {
          if (err instanceof MyAccountApiError) {
            console.error(err.status, err.title, err.detail);
            if (err.validation_errors) {
              err.validation_errors.forEach(e => console.error(e.field, e.detail));
            }
          }
        }
      };

      const deleteMethod = async (methodId) => {
        try {
          await myAccount.deleteAuthenticationMethod(methodId);
        } catch (err) {
          if (err instanceof MyAccountApiError) {
            console.error(err.status, err.title, err.detail);
          }
        }
      };

      return { enrollPasskey, deleteMethod };
    }
  };
</script>
```

<details>
  <summary>Using Options API</summary>

```html
<script>
  import { MyAccountApiError } from '@auth0/auth0-vue';

  export default {
    methods: {
      async loadFactors() {
        try {
          const factors = await this.$auth0.myAccount.getFactors();
          console.log(factors);
        } catch (err) {
          if (err instanceof MyAccountApiError) {
            console.error(err.status, err.title, err.detail);
          }
        }
      },
      async enrollPasskey() {
        try {
          const challenge = await this.$auth0.myAccount.enrollmentChallenge({ type: 'passkey' });
          // ... complete enrollment
        } catch (err) {
          if (err instanceof MyAccountApiError) {
            console.error(err.status, err.title, err.detail);
          }
        }
      },
      async loadProfile() {
        try {
          const profile = await this.$auth0.myAccount.getUserProfile();
          console.log(profile);
        } catch (err) {
          if (err instanceof MyAccountApiError) {
            console.error(err.status, err.title, err.detail);
          }
        }
      }
    }
  };
</script>
```

</details>

## Experiment Center

> [!NOTE]
> [Experiment Center](https://auth0.com/docs/customize/experiment-center/overview) support via SDKs is currently in Early Access. To request access to this feature, contact your Auth0 representative.

Experiment Center lets you A/B test your login flow. To force a specific variant - for testing or to apply a decision from a feature-flag service - pass `experiment_id` and `variation_id` via `authorizationParams`. Auth0 will use them instead of its server-side deterministic assignment. Both IDs are obtained from your Auth0 Dashboard or the Management API. You can also pass the optional `segment_id` when the experiment uses segment targeting.

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { loginWithRedirect } = useAuth0();

      return {
        login: () => {
          loginWithRedirect({
            authorizationParams: {
              experiment_id: 'YOUR_EXPERIMENT_ID',
              variation_id: 'YOUR_VARIATION_ID',
              // segment_id is optional
              segment_id: 'YOUR_SEGMENT_ID'
            }
          });
        }
      };
    }
  };
</script>
```

The same params work with `loginWithPopup`:

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { loginWithPopup } = useAuth0();

      return {
        login: () => {
          loginWithPopup({
            authorizationParams: {
              experiment_id: 'YOUR_EXPERIMENT_ID',
              variation_id: 'YOUR_VARIATION_ID',
              // segment_id is optional
              segment_id: 'YOUR_SEGMENT_ID'
            }
          });
        }
      };
    }
  };
</script>
```

> [!IMPORTANT]
> Pass these parameters per call on `loginWithRedirect` (or `loginWithPopup`), not on `createAuth0`'s `authorizationParams`. Setting them on the plugin pins every login - including silent `prompt=none` token-renewal calls - to the same variation, which cancels the A/B test. Experiment Center does not run on silent checks.

- **Testing:** drive the IDs from test automation (e.g. Cypress/Playwright) using values from a CI environment variable against a staging tenant. Do not hard-code them in shipped app code.
- **Production:** pass the variant decision from a feature-flag tool (e.g. LaunchDarkly) that has already decided which variant the user should see for this request.

The override applies only to this request; the next login without these params reverts to normal server-side assignment.

## Session Expiry from Upstream IdP (IPSIE)

When using an Okta or OIDC enterprise connection configured with `id_token_session_expiry_supported: true`, Auth0 includes a `session_expiry` claim in the ID token. This is an absolute Unix timestamp (seconds) that acts as a hard ceiling on the local session — the SDK will not return tokens or a user once this point in time is reached.

You can also emit the claim from a Post-Login Action:

```js
exports.onExecutePostLogin = async (event, api) => {
  // Value must be Unix seconds, not milliseconds.
  api.idToken.setCustomClaim('session_expiry', Math.floor(Date.now() / 1000) + 7200); // 2-hour ceiling
};
```

### Behavior

When the ceiling is reached, the reactive state returned by `useAuth0()` reflects the expired state on the next call to `getAccessTokenSilently` or `checkSession`, or on the next page load. There is no background timer or automatic re-check:

- `isAuthenticated` becomes `false`
- `user` becomes `undefined`
- `idTokenClaims` becomes `undefined`
- `getAccessTokenSilently()` returns `undefined` (no error thrown, `error` stays `null`)

If your routes are protected with `authGuard` (or `createAuthGuard`), no code changes are required — once the state has updated, the next navigation to a protected route redirects the user to login. The guard only runs on navigation, so a user sitting on a page that makes no token calls will remain authenticated in the Vue state until the next such call.

```ts
const router = createRouter({
  routes: [
    {
      path: '/profile',
      name: 'profile',
      component: Profile,
      // After the ceiling, the next navigation here redirects to login.
      beforeEnter: authGuard
    }
  ],
  history: createWebHashHistory()
});
```

To redirect the user as soon as the state changes, without waiting for a navigation, watch `isAuthenticated`:

```html
<script>
  import { watch } from 'vue';
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

      // Note: this also fires after `logout({ openUrl: false })`, so skip the
      // redirect if your app logs users out without leaving the page.
      watch(isAuthenticated, (authenticated, wasAuthenticated) => {
        if (wasAuthenticated && !authenticated && !isLoading.value) {
          loginWithRedirect();
        }
      });
    }
  };
</script>
```

### Reading the claim

`session_expiry` is a standard ID token claim and is available on the reactive `idTokenClaims` property. Note that `idTokenClaims` becomes `undefined` once the ceiling is reached — this is useful for displaying time remaining before expiry, not for detecting expiry itself.

```html
<script>
  import { computed } from 'vue';
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { idTokenClaims } = useAuth0();

      const sessionCeiling = computed(() =>
        idTokenClaims.value?.session_expiry
          ? new Date(idTokenClaims.value.session_expiry * 1000)
          : undefined
      );

      return {
        sessionCeiling
      };
    }
  };
</script>

<template>
  <p v-if="sessionCeiling">
    Your session ends at {{ sessionCeiling.toLocaleTimeString() }}
  </p>
</template>
```

### Upgrading existing apps

Once the feature is enabled, `user` and `getAccessTokenSilently()` can return `undefined` for a previously authenticated user when the ceiling is reached. Apps that assume these are always set after login should add null checks:

```html
<script>
  import { useAuth0 } from '@auth0/auth0-vue';

  export default {
    setup() {
      const { getAccessTokenSilently } = useAuth0();

      return {
        fetchData: async () => {
          const token = await getAccessTokenSilently();

          if (!token) {
            // Ceiling was reached — return here and let your route guard or
            // `isAuthenticated` watcher handle the redirect.
            // Calling loginWithRedirect() here as well risks a double redirect.
            return;
          }

          await fetch('/api/data', {
            headers: {
              Authorization: `Bearer ${token}`
            }
          });
        }
      };
    }
  };
</script>
```

<details>
  <summary>Using Options API</summary>

```html
<script>
  export default {
    methods: {
      async fetchData() {
        const token = await this.$auth0.getAccessTokenSilently();

        if (!token) {
          return;
        }

        await fetch('/api/data', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
      }
    }
  };
</script>
```

</details>

Using `authGuard` on protected routes is the simpler alternative — the redirect happens on the next navigation without the null check.
