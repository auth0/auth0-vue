---
name: passkeys
description: Use when adding passkey sign-up/sign-in to an app built with @auth0/auth0-vue — in-app passkey buttons via the useAuth0 passkey API, or hosted Universal Login passkeys.
metadata:
  library_version: 2.16.0
---

# @auth0/auth0-vue — Passkeys

**Minimum version:** 2.8.0 (`passkey.continueSignup` for identifier verification: 2.12.0).

With Universal Login passkeys enabled on the connection, the existing `loginWithRedirect` needs no change. For passkey sign-up/sign-in inside the app's own UI, use `passkey.signup` / `passkey.login`.

```ts
import { createAuth0, useAuth0 } from '@auth0/auth0-vue';

app.use(createAuth0({
  domain: 'YOUR_CUSTOM_DOMAIN',
  clientId: 'YOUR_CLIENT_ID',
  authorizationParams: { redirect_uri: window.location.origin },
  useRefreshTokens: true,
}));

// in <script setup>
const { passkey } = useAuth0();
const signUp = () => passkey.signup({ email }); // or: passkey.login()
```

## Gotchas

- `useRefreshTokens: true` is required, and Refresh Token Rotation must be on for the application. A passkey login sets no Auth0 session cookie, so without it `getAccessTokenSilently()` fails with `login_required` or returns another session's user.
- With identifier verification enabled on the connection, `passkey.signup()` throws `PasskeyVerificationRequiredError`. Collect a code for every identifier in `error.verificationRequired` and pass them all: `passkey.continueSignup({ email: code })`, or `{ email: emailCode, phone: phoneCode }` when both are listed (2.12.0+). The first `continueSignup()` shows the passkey prompt. The pending signup is in memory only: after a reload `continueSignup()` throws `PasskeyError` `no_pending_signup`, so call `signup()` again. A missing code throws `missing_verification_code` and keeps the pending signup. A wrong code throws `PasskeyGetTokenError` with `isRetryable: true`; collect codes for `error.verificationRequired` and call `continueSignup()` again (the same passkey is reused). These errors, including `PasskeyVerificationRequiredError`, also land in `useAuth0().error`, so don't render that as a failure.

Tenant passkey setup (custom domain, passkey grant, connection settings, device settings), the shared protocol and the My Account enrollment prerequisites are SDK-independent and not covered here.
