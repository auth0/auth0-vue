import { App } from 'vue';
import { createAuth0 } from '../src/index';
import type {
  PasswordAuthenticationMethod,
  PasswordEnrollmentChallengeOptions,
  PasswordEnrollmentChallengeResponse,
  PasswordEnrollmentVerifyOptions,
  PasswordPolicy
} from '../src/index';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest
} from '@jest/globals';

const myAccountGetFactorsMock = jest.fn<any>().mockResolvedValue([{ status: 'enabled', type: 'passkey' }]);
const myAccountGetAuthenticationMethodsMock = jest.fn<any>().mockResolvedValue([{ id: 'method-1', type: 'passkey' }]);
const myAccountGetAuthenticationMethodMock = jest.fn<any>().mockResolvedValue({ id: 'test-method-id', type: 'passkey' });
const myAccountUpdateAuthenticationMethodMock = jest.fn<any>().mockResolvedValue({ id: 'test-method-id', name: 'My Passkey' });
const myAccountDeleteAuthenticationMethodMock = jest.fn<any>().mockResolvedValue(undefined);
const myAccountEnrollmentChallengeMock = jest.fn<any>().mockResolvedValue({
  id: 'test-challenge-id',
  auth_session: 'test-auth-session',
  location: 'https://example.auth0.com/me/v1/authentication-methods/test-challenge-id'
});
const myAccountEnrollmentVerifyMock = jest.fn<any>().mockResolvedValue({ id: 'test-method-id', type: 'passkey' });
const myAccountGetUserProfileMock = jest.fn<any>().mockResolvedValue({
  user_id: 'auth0|123',
  given_name: 'Alice',
  email: 'alice@example.com',
  email_verified: true,
  profile_policy: {
    '/given_name': { access: 'read_write', source: 'user' }
  }
});
const myAccountUpdateUserProfileMock = jest.fn<any>().mockResolvedValue({
  given_name: 'Alice',
  nickname: 'wonderland_alice',
  profile_policy: {
    '/given_name': { access: 'read_write', source: 'user' }
  }
});

const checkSessionMock = jest.fn<any>().mockResolvedValue(null);
const handleRedirectCallbackMock = jest.fn<any>().mockResolvedValue(null);
const isAuthenticatedMock = jest.fn<any>().mockResolvedValue(false);
const getUserMock = jest.fn<any>().mockResolvedValue(null);
const getIdTokenClaimsMock = jest.fn<any>().mockResolvedValue(null);
const getTokenSilentlyMock = jest.fn<any>().mockResolvedValue(null);

jest.mock('vue', () => {
  const originalModule = jest.requireActual('vue');
  return {
    __esModule: true,
    ...(originalModule as any),
    inject: jest.fn()
  };
});

jest.mock('@auth0/auth0-spa-js', () => {
  return {
    Auth0Client: jest.fn().mockImplementation(() => {
      return {
        checkSession: checkSessionMock,
        handleRedirectCallback: handleRedirectCallbackMock,
        loginWithRedirect: jest.fn<any>().mockResolvedValue(null),
        loginWithPopup: jest.fn<any>().mockResolvedValue(null),
        logout: jest.fn<any>(),
        isAuthenticated: isAuthenticatedMock,
        getUser: getUserMock,
        getIdTokenClaims: getIdTokenClaimsMock,
        getTokenSilently: getTokenSilentlyMock,
        getTokenWithPopup: jest.fn<any>().mockResolvedValue(null),
        getDpopNonce: jest.fn<any>().mockResolvedValue(undefined),
        setDpopNonce: jest.fn<any>().mockResolvedValue(undefined),
        generateDpopProof: jest.fn<any>().mockResolvedValue('mock-proof'),
        loginWithCustomTokenExchange: jest.fn<any>().mockResolvedValue({}),
        createFetcher: jest.fn<any>().mockReturnValue({}),
        mfa: {
          setMFAAuthDetails: jest.fn(),
          getAuthenticators: jest.fn<any>().mockResolvedValue([]),
          enroll: jest.fn<any>().mockResolvedValue({}),
          challenge: jest.fn<any>().mockResolvedValue({}),
          verify: jest.fn<any>().mockResolvedValue({}),
          getEnrollmentFactors: jest.fn<any>().mockResolvedValue([])
        },
        passkey: {
          signup: jest.fn<any>().mockResolvedValue({ access_token: 'passkey-token' }),
          login: jest.fn<any>().mockResolvedValue({ access_token: 'passkey-token' })
        },
        myAccount: {
          getFactors: myAccountGetFactorsMock,
          getAuthenticationMethods: myAccountGetAuthenticationMethodsMock,
          getAuthenticationMethod: myAccountGetAuthenticationMethodMock,
          updateAuthenticationMethod: myAccountUpdateAuthenticationMethodMock,
          deleteAuthenticationMethod: myAccountDeleteAuthenticationMethodMock,
          enrollmentChallenge: myAccountEnrollmentChallengeMock,
          enrollmentVerify: myAccountEnrollmentVerifyMock,
          getUserProfile: myAccountGetUserProfileMock,
          updateUserProfile: myAccountUpdateUserProfileMock
        }
      };
    }),
    MyAccountApiError: class MyAccountApiError extends Error {
      public type: string;
      public status: number;
      public title: string;
      public detail: string;
      public validation_errors?: any[];
      constructor({ type, status, title, detail, validation_errors }: any) {
        super(detail);
        this.name = 'MyAccountApiError';
        this.type = type;
        this.status = status;
        this.title = title;
        this.detail = detail;
        this.validation_errors = validation_errors;
      }
    }
  };
});

describe('MyAccount API', () => {
  const savedLocation = window.location;
  const savedHistory = window.history;
  let appMock: App<any>;

  beforeEach(() => {
    delete (window as any).location;
    window.location = Object.assign(new URL('https://example.org'), {
      ancestorOrigins: '',
      assign: jest.fn(),
      reload: jest.fn(),
      replace: jest.fn()
    }) as any;

    delete (window as any).history;
    window.history = {
      replaceState: jest.fn()
    } as any;

    appMock = {
      config: {
        globalProperties: {}
      },
      provide: jest.fn()
    } as any;
  });

  afterEach(() => {
    Object.defineProperty(window, 'location', {
      value: savedLocation,
      writable: true,
      configurable: true
    });
    window.history = savedHistory;
  });

  describe('Basic Availability', () => {
    it('should expose myAccount client after plugin install', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      expect(plugin.myAccount).toBeDefined();
      expect(plugin.myAccount.getFactors).toBeDefined();
      expect(plugin.myAccount.getAuthenticationMethods).toBeDefined();
      expect(plugin.myAccount.getAuthenticationMethod).toBeDefined();
      expect(plugin.myAccount.updateAuthenticationMethod).toBeDefined();
      expect(plugin.myAccount.deleteAuthenticationMethod).toBeDefined();
      expect(plugin.myAccount.enrollmentChallenge).toBeDefined();
      expect(plugin.myAccount.enrollmentVerify).toBeDefined();
      expect(plugin.myAccount.getUserProfile).toBeDefined();
      expect(plugin.myAccount.updateUserProfile).toBeDefined();
    });
  });

  describe('getFactors', () => {
    it('should return list of factors', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      const factors = await plugin.myAccount.getFactors();

      expect(Array.isArray(factors)).toBe(true);
      expect(myAccountGetFactorsMock).toHaveBeenCalled();
    });
  });

  describe('getAuthenticationMethods', () => {
    it('should return list of authentication methods without filter', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      const methods = await plugin.myAccount.getAuthenticationMethods();

      expect(Array.isArray(methods)).toBe(true);
      expect(myAccountGetAuthenticationMethodsMock).toHaveBeenCalled();
    });

    it('should forward type filter to underlying client', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      await plugin.myAccount.getAuthenticationMethods('passkey');

      expect(myAccountGetAuthenticationMethodsMock).toHaveBeenCalledWith('passkey');
    });
  });

  describe('getAuthenticationMethod', () => {
    it('should return a single authentication method by id', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      const method = await plugin.myAccount.getAuthenticationMethod('test-method-id');

      expect(method).toBeDefined();
      expect((method as any).id).toBe('test-method-id');
      expect(myAccountGetAuthenticationMethodMock).toHaveBeenCalledWith('test-method-id');
    });
  });

  describe('updateAuthenticationMethod', () => {
    it('should update and return the authentication method', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      const updated = await plugin.myAccount.updateAuthenticationMethod('test-method-id', { name: 'My Passkey' });

      expect((updated as any).id).toBe('test-method-id');
      expect(myAccountUpdateAuthenticationMethodMock).toHaveBeenCalledWith('test-method-id', { name: 'My Passkey' });
    });
  });

  describe('deleteAuthenticationMethod', () => {
    it('should delete authentication method without returning a value', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      await expect(
        plugin.myAccount.deleteAuthenticationMethod('test-method-id')
      ).resolves.toBeUndefined();
      expect(myAccountDeleteAuthenticationMethodMock).toHaveBeenCalledWith('test-method-id');
    });

    it('should delete a password authentication method', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      await expect(
        plugin.myAccount.deleteAuthenticationMethod('password|pwd_a1b2c3d4e5f6')
      ).resolves.toBeUndefined();
      expect(myAccountDeleteAuthenticationMethodMock).toHaveBeenCalledWith(
        'password|pwd_a1b2c3d4e5f6'
      );
    });

    it('should propagate MyAccountApiError when the password is the last primary method', async () => {
      const { MyAccountApiError } = await import('@auth0/auth0-spa-js') as any;
      myAccountDeleteAuthenticationMethodMock.mockRejectedValueOnce(
        new MyAccountApiError({
          type: 'https://auth0.com/api-errors/A0E-400-0001',
          status: 400,
          title: 'Bad Request',
          detail: 'Cannot delete last primary authentication method'
        })
      );

      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      await expect(
        plugin.myAccount.deleteAuthenticationMethod('password|pwd_a1b2c3d4e5f6')
      ).rejects.toMatchObject({
        name: 'MyAccountApiError',
        status: 400,
        detail: 'Cannot delete last primary authentication method'
      });
    });
  });

  describe('enrollmentChallenge', () => {
    it('should return enrollment challenge response', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      const challenge = await plugin.myAccount.enrollmentChallenge({ type: 'totp' });

      expect((challenge as any).id).toBe('test-challenge-id');
      expect((challenge as any).auth_session).toBe('test-auth-session');
      expect(myAccountEnrollmentChallengeMock).toHaveBeenCalledWith({ type: 'totp' });
    });

    it('should return the password policy for a password challenge', async () => {
      const policy: PasswordPolicy = {
        complexity: {
          min_length: 8,
          character_types: ['lowercase', 'uppercase', 'number', 'special'],
          character_type_rule: 'all',
          identical_characters: 'block',
          sequential_characters: 'block',
          max_length_exceeded: 'error'
        },
        profile_data: { active: true, blocked_fields: ['name', 'email'] },
        history: { active: true, size: 5 },
        dictionary: { active: true, default: 'en_10k' }
      };
      const passwordChallenge: PasswordEnrollmentChallengeResponse = {
        type: 'password',
        id: 'password|new',
        location: 'https://example.auth0.com/me/v1/authentication-methods/password%7Cnew',
        auth_session: 'session-abc',
        policy
      };
      myAccountEnrollmentChallengeMock.mockResolvedValueOnce(passwordChallenge);
      const options: PasswordEnrollmentChallengeOptions = {
        type: 'password',
        connection: 'Username-Password-Authentication',
        identity_user_id: 'auth0|64e6abc'
      };

      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      const challenge = await plugin.myAccount.enrollmentChallenge(options);

      expect(myAccountEnrollmentChallengeMock).toHaveBeenCalledWith(options);
      expect(challenge).toEqual(passwordChallenge);
      // Narrowing on `type` is how TypeScript users reach `policy`
      expect(challenge.type === 'password' && challenge.policy).toEqual(policy);
    });

    it('should propagate MyAccountApiError when self-service password changes are disabled', async () => {
      const { MyAccountApiError } = await import('@auth0/auth0-spa-js') as any;
      myAccountEnrollmentChallengeMock.mockRejectedValueOnce(
        new MyAccountApiError({
          type: 'https://auth0.com/api-errors/A0E-400-0001',
          status: 400,
          title: 'Bad Request',
          detail: 'Self service password updating is disabled'
        })
      );

      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      await expect(
        plugin.myAccount.enrollmentChallenge({ type: 'password' })
      ).rejects.toMatchObject({
        name: 'MyAccountApiError',
        status: 400,
        detail: 'Self service password updating is disabled'
      });
    });
  });

  describe('enrollmentVerify', () => {
    it('should verify enrollment and return authentication method', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      const result = await plugin.myAccount.enrollmentVerify({
        type: 'totp',
        location: 'https://example.auth0.com/me/v1/authentication-methods/test-challenge-id',
        auth_session: 'test-auth-session',
        otp_code: '123456'
      } as any);

      expect((result as any).id).toBe('test-method-id');
      expect(myAccountEnrollmentVerifyMock).toHaveBeenCalled();
    });

    it('should set the password and return the password authentication method', async () => {
      const passwordMethod: PasswordAuthenticationMethod = {
        id: 'password|pwd_a1b2c3d4e5f6',
        type: 'password',
        identity_user_id: 'auth0|64e6abc',
        last_password_reset: '2026-05-11T14:30:00.000Z',
        created_at: '2025-01-15T10:00:00.000Z',
        usage: ['primary']
      };
      myAccountEnrollmentVerifyMock.mockResolvedValueOnce(passwordMethod);
      const options: PasswordEnrollmentVerifyOptions = {
        type: 'password',
        location: 'https://example.auth0.com/me/v1/authentication-methods/password%7Cnew',
        auth_session: 'session-abc',
        new_password: 'SecretPassword123!'
      };

      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      const method = await plugin.myAccount.enrollmentVerify(options);

      expect(myAccountEnrollmentVerifyMock).toHaveBeenCalledWith(options);
      expect(method).toEqual(passwordMethod);
    });

    it.each([
      'Password is too weak',
      'Password is too common',
      'Password has previously been used',
      'Password contains user information',
      'Invalid or expired session'
    ])('should propagate MyAccountApiError with detail "%s" when password verify is rejected', async detail => {
      const { MyAccountApiError } = await import('@auth0/auth0-spa-js') as any;
      myAccountEnrollmentVerifyMock.mockRejectedValueOnce(
        new MyAccountApiError({
          type: 'https://auth0.com/api-errors/A0E-400-0001',
          status: 400,
          title: 'Bad Request',
          detail
        })
      );

      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      await expect(
        plugin.myAccount.enrollmentVerify({
          type: 'password',
          location: 'https://example.auth0.com/me/v1/authentication-methods/password%7Cnew',
          auth_session: 'session-abc',
          new_password: 'weak'
        })
      ).rejects.toMatchObject({ name: 'MyAccountApiError', status: 400, detail });
    });
  });

  describe('getUserProfile', () => {
    it('should return the user profile with profile_policy', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      const profile = await plugin.myAccount.getUserProfile();

      expect(profile.user_id).toBe('auth0|123');
      expect(profile.given_name).toBe('Alice');
      expect(profile.email_verified).toBe(true);
      expect(profile.profile_policy?.['/given_name']).toEqual({
        access: 'read_write',
        source: 'user'
      });
      expect(myAccountGetUserProfileMock).toHaveBeenCalledWith();
    });

    it('should forward fields to underlying client', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      await plugin.myAccount.getUserProfile({
        fields: ['given_name', 'family_name', 'profile_policy']
      });

      expect(myAccountGetUserProfileMock).toHaveBeenCalledWith({
        fields: ['given_name', 'family_name', 'profile_policy']
      });
    });

    it('should forward includeFields: false to underlying client', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      await plugin.myAccount.getUserProfile({
        fields: ['profile_policy'],
        includeFields: false
      });

      expect(myAccountGetUserProfileMock).toHaveBeenCalledWith({
        fields: ['profile_policy'],
        includeFields: false
      });
    });

    it('should propagate MyAccountApiError when the profile endpoints are not enabled', async () => {
      const { MyAccountApiError } = await import('@auth0/auth0-spa-js') as any;
      const error = new MyAccountApiError({
        type: 'https://auth0.com/api-errors/A0E-403-0003',
        status: 403,
        title: 'Not Entitled',
        detail: 'This feature is currently not enabled'
      });
      myAccountGetUserProfileMock.mockRejectedValueOnce(error);

      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      const promise = plugin.myAccount.getUserProfile();

      await expect(promise).rejects.toBeInstanceOf(MyAccountApiError);
      await expect(promise).rejects.toMatchObject({
        status: 403,
        title: 'Not Entitled'
      });
    });
  });

  describe('updateUserProfile', () => {
    it('should update and return the full profile', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      const updated = await plugin.myAccount.updateUserProfile({
        given_name: 'Alice',
        nickname: 'wonderland_alice'
      });

      expect(updated.nickname).toBe('wonderland_alice');
      expect(updated.profile_policy).toBeDefined();
      expect(myAccountUpdateUserProfileMock).toHaveBeenCalledWith({
        given_name: 'Alice',
        nickname: 'wonderland_alice'
      });
    });

    it('should forward an empty update without modification', async () => {
      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      await plugin.myAccount.updateUserProfile({});

      expect(myAccountUpdateUserProfileMock).toHaveBeenCalledWith({});
    });

    it('should propagate MyAccountApiError with validation_errors for read-only fields', async () => {
      const { MyAccountApiError } = await import('@auth0/auth0-spa-js') as any;
      const error = new MyAccountApiError({
        type: 'A0E-400-0008',
        status: 400,
        title: 'read_only_field',
        detail: 'Field is read-only',
        validation_errors: [
          {
            pointer: '/given_name',
            detail: 'Field is managed by the identity provider',
            source: 'managed_by_identity_provider'
          }
        ]
      });
      myAccountUpdateUserProfileMock.mockRejectedValueOnce(error);

      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      const promise = plugin.myAccount.updateUserProfile({ given_name: 'Alice' });

      await expect(promise).rejects.toBeInstanceOf(MyAccountApiError);
      await expect(promise).rejects.toMatchObject({
        status: 400,
        title: 'read_only_field',
        validation_errors: [
          { pointer: '/given_name', source: 'managed_by_identity_provider' }
        ]
      });
    });

    it('should propagate MyAccountApiError when the profile endpoints are not enabled', async () => {
      const { MyAccountApiError } = await import('@auth0/auth0-spa-js') as any;
      const error = new MyAccountApiError({
        type: 'https://auth0.com/api-errors/A0E-403-0003',
        status: 403,
        title: 'Not Entitled',
        detail: 'This feature is currently not enabled'
      });
      myAccountUpdateUserProfileMock.mockRejectedValueOnce(error);

      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      await expect(
        plugin.myAccount.updateUserProfile({ given_name: 'Alice' })
      ).rejects.toMatchObject({ name: 'MyAccountApiError', status: 403 });
    });

    it('should not change user until new tokens are fetched with cacheMode off', async () => {
      getUserMock.mockResolvedValueOnce({ sub: 'auth0|123', given_name: 'Old' });

      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      const updated = await plugin.myAccount.updateUserProfile({ given_name: 'Alice' });

      expect(updated.given_name).toBe('Alice');
      expect(plugin.user.value?.given_name).toBe('Old');

      // The new ID token from the token response has the updated values
      getUserMock.mockResolvedValueOnce({ sub: 'auth0|123', given_name: 'Alice' });

      await plugin.getAccessTokenSilently({ cacheMode: 'off' });

      expect(getTokenSilentlyMock).toHaveBeenCalledWith({ cacheMode: 'off' });
      expect(plugin.user.value?.given_name).toBe('Alice');
    });
  });

  describe('Error Handling', () => {
    it('should propagate errors thrown by myAccount methods', async () => {
      const { MyAccountApiError } = await import('@auth0/auth0-spa-js') as any;
      const error = new MyAccountApiError({
        type: 'https://auth0.com/docs/errors#insufficient-scope',
        status: 403,
        title: 'Forbidden',
        detail: 'Insufficient scope'
      });
      myAccountGetAuthenticationMethodsMock.mockRejectedValueOnce(error);

      const plugin = createAuth0({ domain: '', clientId: '' });
      plugin.install(appMock);

      await new Promise(resolve => setTimeout(resolve, 0));

      await expect(
        plugin.myAccount.getAuthenticationMethods()
      ).rejects.toBeInstanceOf(MyAccountApiError);
    });
  });
});
