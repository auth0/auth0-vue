---
name: enterprise-connect
description: Use when adding Enterprise Connect (customer-IdP SSO by email domain) to an app built with @auth0/auth0-vue — createAuth0 setup, domain discovery, work-email login and federated logout.
metadata:
  library_version: 2.16.0
---

# @auth0/auth0-vue — Enterprise Connect

**Minimum version:** 2.10.0

Discover with the `isFederatedDomain` package export, then call `useAuth0().loginWithRedirect` with `login_hint`. A bare `login_hint` redirect for every email is not Enterprise Connect.

```ts
// main.ts
import { createApp } from 'vue';
import { createAuth0 } from '@auth0/auth0-vue';
import App from './App.vue';

const app = createApp(App);
app.use(createAuth0({
  domain: import.meta.env.VITE_AUTH0_DOMAIN,
  clientId: import.meta.env.VITE_AUTH0_CLIENT_ID, // the B2B Integration's
  enterpriseConnect: true, // enables config warnings only
  authorizationParams: { redirect_uri: window.location.origin, scope: 'openid profile email' },
}));
app.mount('#app');
```

```vue
<script setup lang="ts">
import { useAuth0, isFederatedDomain } from '@auth0/auth0-vue';
const { loginWithRedirect, logout } = useAuth0();

async function signIn(email: string) {
  const emailDomain = email.trim().split('@')[1];
  if (emailDomain && (await isFederatedDomain(import.meta.env.VITE_AUTH0_DOMAIN, emailDomain))) {
    await loginWithRedirect({ authorizationParams: { login_hint: email.trim() } });
  } else {
    // not federated: continue to the app's existing login
  }
}

function signOut() { // SDK-authenticated user
  logout({ logoutParams: { federated: true, returnTo: `${window.location.origin}/login` } });
}
</script>
```

## Gotchas

- There is no `startEnterpriseLogin`. `isFederatedDomain` is imported from `@auth0/auth0-vue`, not taken from `useAuth0()`. It resolves `false` and never rejects, also when the domain isn't managed or the tenant hasn't enabled domain discovery, so route `false` to the existing login.
- The plugin processes the callback; don't call `handleRedirectCallback` yourself. `isAuthenticated` is `false` until `isLoading` is `false`.
- `logout` needs `logoutParams.federated: true`; the SDK default is not federated.
- No refresh token is issued, so `getAccessTokenSilently` won't renew the access token after it expires. Send the user back through `signIn`. Don't set `useRefreshTokens`, `offline_access` or a static `authorizationParams.organization`; the SDK warns on each.

Tenant setup (the B2B Integration, Local Resource Discovery, organizations and SSO tickets), the shared flow and logout rules, and the protocol values (`login_hint`, `org_id`, `federated`) are SDK-independent and not covered here.
