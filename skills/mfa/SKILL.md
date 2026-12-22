---
name: mfa
description: Use when adding MFA or step-up to a Vue app built with @auth0/auth0-vue — popup step-up via Universal Login, or a custom-UI MFA API flow.
metadata:
  library_version: 2.16.0
---

# @auth0/auth0-vue — MFA

**Minimum version:** 2.6.0, with `@auth0/auth0-spa-js` 2.13.0+ resolved (auth0-vue 2.6–2.7 accept `^2.10.0`, and spa-js 2.10–2.12 have no `mfa` client). auth0-vue 2.8.0+ requires spa-js `^2.21.0`. Flow 1 needs spa-js 2.16.0+ (see below).

Default to popup step-up (Flow 1). Use the MFA API (Flow 2) only when you need a custom enroll/challenge UI. Access the SDK via `useAuth0()` or `this.$auth0`.

## Flow 1 — popup step-up (default)

Not `acr_values`/`max_age`: with `interactiveErrorHandler: 'popup'` (with or without `useRefreshTokens` when the installed `@auth0/auth0-spa-js` is 2.17.0 or later; on spa-js 2.16 it needs `useRefreshTokens`), `getAccessTokenSilently` opens a Universal Login popup automatically on `mfa_required` and resolves once MFA completes.

```js
import { createAuth0 } from '@auth0/auth0-vue';

app.use(createAuth0({
  domain: '...', clientId: '...',
  authorizationParams: { redirect_uri: window.location.origin },
  useRefreshTokens: true, // optional for popup step-up; required for the MFA API flow
  interactiveErrorHandler: 'popup',
}));
```

Request the API `audience` plus the high-value `scope`, and proceed only after the call resolves:

```ts
import { useAuth0 } from '@auth0/auth0-vue';
import { PopupCancelledError, PopupTimeoutError, PopupOpenError } from '@auth0/auth0-spa-js';

const { getAccessTokenSilently } = useAuth0(); // in setup()

async function transferFunds() {
  try {
    await getAccessTokenSilently({ authorizationParams: { audience: 'https://api.example.com', scope: 'transfer:funds' } });
  } catch (e) {
    if (e instanceof PopupCancelledError || e instanceof PopupTimeoutError || e instanceof PopupOpenError) return; // abort
    throw e;
  }
  await doTransfer(); // only after step-up succeeded
}
```

The `Popup*Error` classes come from `@auth0/auth0-spa-js`, a direct dependency of `@auth0/auth0-vue` (auth0-vue does not re-export them as values). `PopupOpenError` means the browser blocked the popup; tell the user to allow popups. `loginWithPopup`, which the handler calls, must run from a user-initiated event such as a button click. Don't check `amr` in the browser; the API enforces the scope server-side.

## Flow 2 — MFA API (custom UI)

Needs `useRefreshTokens: true`: only the refresh-token path returns an `mfa_token`. Don't set `interactiveErrorHandler: 'popup'` here: it intercepts `mfa_required` and opens the popup instead of throwing. `getAccessTokenSilently` throws `MfaRequiredError` (`import { MfaRequiredError } from '@auth0/auth0-vue'`) with `mfa_token` and `mfa_requirements` (`.enroll` → set up a factor; `.challenge` → already enrolled). `mfa` comes from `useAuth0()`.

- `mfa.getAuthenticators(mfaToken)` → `Authenticator[]` (`{ id, authenticatorType: 'otp'|'oob'|'recovery-code', oobChannel?, active, name? }`)
- `mfa.getEnrollmentFactors(mfaToken)` → `{ type }[]`
- `mfa.enroll({ mfaToken, factorType: 'otp'|'sms'|'email'|'voice'|'push' })` → OTP: `{ barcodeUri, secret, recoveryCodes? }`; OOB: `{ oobCode }` (`phoneNumber` E.164 for sms/voice, `email` for email)
- `mfa.challenge({ mfaToken, challengeType: 'otp'|'oob', authenticatorId })` → `{ challengeType, oobCode?, bindingMethod? }` (`oobCode` only for `'oob'`); pick the type from the authenticator's `authenticatorType`. Challenge an enrolled `oob` factor before verify; its `oobCode` comes from the challenge. An enrolled `otp` factor needs no challenge: go straight to `verify({ mfaToken, otp })`. A just-enrolled factor verifies with its enrollment response (`oobCode` for OOB, the app's `otp` for OTP). A `'recovery-code'` authenticator is never challenged: go straight to `verify({ mfaToken, recoveryCode })`.
- `mfa.verify({ mfaToken, otp })` / `({ mfaToken, oobCode, bindingCode? })` / `({ mfaToken, recoveryCode })` → token data, cached in the SDK. A recovery-code verify may return a new `recovery_code`; show it once.

After a successful verify, `await checkSession()`; `mfa.verify()` does not update `isAuthenticated`, `user` or `idTokenClaims`. `checkSession()` uses the default audience. The stepped-up token is in `verify()`'s result and is cached under the original request's audience/scope, so call `getAccessTokenSilently` with the same `authorizationParams` to read it.

Errors: `MfaListAuthenticatorsError`, `MfaEnrollmentError`, `MfaChallengeError`, `MfaVerifyError`, `MfaEnrollmentFactorsError`.

## Gotchas

- Treat `mfa_token` as a bearer credential: never put it in a URL, never log it, keep it only in memory briefly.
- Show `barcodeUri`, the OTP `secret` and recovery codes once; never persist them.
- MFA context (scope, audience, `mfa_requirements`) is kept in memory per `mfa_token` for 10 minutes and removed after a successful `verify`. After a reload or expiry, `getAuthenticators` throws `MfaListAuthenticatorsError` (`invalid_request`), and `getEnrollmentFactors` / `verify` throw `MfaEnrollmentFactorsError` / `MfaVerifyError` (`mfa_context_not_found`). Call `getAccessTokenSilently` again for a new `mfa_token`. `enroll` and `challenge` don't use the context.

Tenant MFA setup, the step-up protocol values (`acr_values`, `max_age=0`), `amr` claim values, and MFA error codes are SDK-independent and not covered here.
