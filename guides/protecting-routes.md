# Protecting routes

[EXAMPLES.md](../EXAMPLES.md#protecting-a-route) shows the basic navigation guard. This guide covers what
decides whether it works: plugin order, where the user lands after login, loading states and redirect loops.

A route guard controls navigation in the browser only. Anyone can read your bundle, so the API behind a protected
page must validate the access token itself.

## Register the router first

```ts
const app = createApp(App);

app.use(router); // 1. the router
app.use(createAuth0({ /* ... */ })); // 2. then the Auth0 plugin

app.mount('#app');
```

When the plugin is installed it reads `$router` and, after a login callback, calls `router.push(target)`. Install
it before the router and there is no router to push to: the SDK then only rewrites the URL, so the address bar changes
to `/profile` while the app still shows the callback route's view.

## The guard

Use the guard as a `beforeEnter` on the routes you want to protect:

```ts
import { authGuard, createAuthGuard } from '@auth0/auth0-vue';

{ path: '/profile', component: Profile, beforeEnter: authGuard }

// Equivalent, but lets you pass options. All of these forms are supported:
createAuthGuard();                          // uses the installed plugin
createAuthGuard(app);                       // for a specific Vue app
createAuthGuard({ app, redirectLoginOptions }); // route-specific login options
```

What the guard does (see `src/guard.ts`):

- If the SDK is still loading, it **waits** until loading finishes. Do not add your own `isLoading` check to the
  guard.
- If the user is authenticated, it lets the navigation through.
- Otherwise it calls `loginWithRedirect` with `appState.target` set to the route's `fullPath` (query string
  included) and cancels the navigation. After login the plugin sends the user to that `target`.
- `redirectLoginOptions` is passed to `loginWithRedirect`, for example `authorizationParams: { connection }` to skip
  the Auth0 login page ([FAQ 6](../FAQ.md#6-skip-the-auth0-login-page)). If you also pass `appState.target`, yours
  wins.

## Where the user lands after login

By default the SDK sends the user to `/` once it has exchanged the code for tokens
([FAQ 3](../FAQ.md#3-user-is-redirected-to--after-successful-sign-in-with-redirect)). The guard overrides that for
the route it protects. A login button of your own must do the same:

```ts
const route = useRoute();
loginWithRedirect({ appState: { target: route.fullPath } });
```

The `redirect_uri` you configure is only where Auth0 sends the user to hand back `code` and `state`. It has to be a
**public** route. If it is protected, there is no user yet when the SDK lands there, the guard starts another
login, and the app loops ([FAQ 4](../FAQ.md#4-getting-an-infinite-redirect-loop-between-my-application-and-auth0)).
A loop is not a loading problem and adding `isLoading` checks does not fix it.

If processing the callback fails (for example a state mismatch), the plugin sends the user to `errorPath` (default
`/`) and exposes the error through `error` from `useAuth0()`. Set `errorPath` to a page that can show it.

## Loading and error states

`isAuthenticated` is `false` until the SDK has checked the session, so a page that renders on it alone flashes the
logged-out view for signed-in users. Wait for `isLoading`:

```vue
<script setup lang="ts">
import { useAuth0 } from '@auth0/auth0-vue';

const { isLoading, isAuthenticated, error, loginWithRedirect } = useAuth0();
</script>

<template>
  <p v-if="isLoading">Loading…</p>
  <p v-else-if="error">Authentication error: {{ error.message }}</p>
  <slot v-else-if="isAuthenticated" />
  <button v-else @click="loginWithRedirect()">Log in</button>
</template>
```

## Without vue-router

If the app has no router, protect a component by redirecting once loading has finished:

```ts
const { isLoading, isAuthenticated, loginWithRedirect } = useAuth0();

watch([isLoading, isAuthenticated], () => {
  if (!isLoading.value && !isAuthenticated.value) {
    loginWithRedirect({ appState: { target: window.location.pathname + window.location.search } });
  }
}, { immediate: true });
```

## Logout

Pass `returnTo` and add the same URL to **Allowed Logout URLs**. Compute it in the script, not in the template:

```ts
const logoutAndReturn = () => logout({ logoutParams: { returnTo: window.location.origin } });
```

## Several Vue apps on one page

The guard looks up the plugin it was created for. With more than one app, create it with
`createAuthGuard(app)`, and see [Protecting a route when using multiple Vue
applications](../EXAMPLES.md#protecting-a-route-when-using-multiple-vue-applications).
