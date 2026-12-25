---
name: organizations
description: Use when adding Auth0 Organizations to a Vue app built with @auth0/auth0-vue — org login, accepting invitation links, and reading org_id.
metadata:
  library_version: 2.16.0
---

# @auth0/auth0-vue — Organizations

**Minimum version:** 2.0.0.

Same `authorizationParams` shape as auth0-spa-js; the invitation route forwards the link's own `organization`.

```js
import { computed } from 'vue';

const { loginWithRedirect, idTokenClaims } = useAuth0();

const params = new URLSearchParams(window.location.search);
const invitation = params.get('invitation');
const organization = params.get('organization');
loginWithRedirect({
  authorizationParams: invitation && organization ? { organization, invitation } : { organization: 'org_abc123' },
});

const orgId = computed(() => idTokenClaims.value?.org_id); // idTokenClaims fills in asynchronously
```

The route guard never reads `invitation`/`organization` from the URL and skips login when already authenticated. For guarded routes pass the org via `createAuthGuard({ app, redirectLoginOptions: { authorizationParams: { organization } } })` or `createAuth0({ authorizationParams: { organization } })`.

Tenant setup (application organization settings, connections, invitation prerequisites), the invitation link format, and `org_id`/`org_name` token semantics are SDK-independent and not covered here.
