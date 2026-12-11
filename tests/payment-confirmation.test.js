import { beforeEach, describe, expect, mock, test } from 'bun:test';

const jar = new Map();
const writes = [];
const cookieStore = {
  get: (name) => jar.has(name) ? { value: jar.get(name) } : undefined,
  set: (name, value, options) => { jar.set(name, value); writes.push({ name, value, options }); },
  delete: (name) => jar.delete(name),
};
const get = mock();
const refresh = mock();
const currentUser = mock();
const post = mock();
mock.module('next/headers', () => ({ cookies: () => cookieStore }));
mock.module('next/navigation', () => ({ redirect: (url) => { throw new Error(`REDIRECT:${url}`); } }));
mock.module('../src/lib/AxiosInstance', () => ({ default: { get, post } }));
mock.module('../src/services/authService', () => ({ getNewAccessToken: refresh, getCurrentUser: currentUser }));
const { confirmPayment, pay, signInForPayment } = await import('../src/services/payment');

beforeEach(() => {
  jar.clear(); writes.length = 0;
  jar.set('accessToken', 'old-access'); jar.set('refreshToken', 'refresh-cookie');
  get.mockReset(); post.mockReset(); refresh.mockReset(); currentUser.mockReset();
});

describe('payment return confirmation', () => {
  test('verifies stored paid status, refreshes the cookie and returns the premium user', async () => {
    get.mockResolvedValue({ data: { data: { status: 'PAID' } } });
    refresh.mockResolvedValue({ accessToken: 'new-premium-access' });
    currentUser.mockResolvedValue({ _id: 'user-1', isPremiumUser: true });
    const result = await confirmPayment('transaction-1');
    expect(result.status).toBe('PAID');
    expect(result.user.isPremiumUser).toBe(true);
    expect(writes[0].value).toBe('new-premium-access');
    expect(writes[0].options).toMatchObject({ path: '/', sameSite: 'lax' });
    expect(get.mock.calls[0][0]).toBe('/payments/status/transaction-1');
  });

  test.each(['PENDING', 'FAILED'])('never refreshes premium access for %s', async (status) => {
    get.mockResolvedValue({ data: { data: { status } } });
    const result = await confirmPayment('transaction-1');
    expect(result.status).toBe(status);
    expect(result.user).toBeUndefined();
    expect(refresh).not.toHaveBeenCalled();
    expect(writes).toHaveLength(0);
  });

  test('keeps a verified payment paid when the account refresh fails', async () => {
    get.mockResolvedValue({ data: { data: { status: 'PAID' } } });
    refresh.mockRejectedValue(new Error('refresh expired'));
    expect(await confirmPayment('transaction-1')).toMatchObject({ status: 'PAID', needsSignIn: true });
  });

  test('an inaccessible transaction never displays success', async () => {
    get.mockRejectedValue(new Error('not found'));
    expect(await confirmPayment('transaction-1')).toMatchObject({ status: 'UNKNOWN' });
    expect(refresh).not.toHaveBeenCalled();
  });

  test('signed-out return asks for the original account', async () => {
    jar.clear();
    expect(await confirmPayment('transaction-1')).toMatchObject({ status: 'UNKNOWN', needsSignIn: true });
    expect(get).not.toHaveBeenCalled();
  });

  test('missing access cookie is recovered using the refresh cookie', async () => {
    jar.delete('accessToken');
    refresh.mockResolvedValue({ accessToken: 'recovered-access' });
    get.mockResolvedValue({ data: { data: { status: 'PENDING' } } });
    expect((await confirmPayment('transaction-1')).status).toBe('PENDING');
    expect(jar.get('accessToken')).toBe('recovered-access');
  });

  test('reauthentication clears stale cookies and preserves the return URL without tokens', async () => {
    await expect(signInForPayment('transaction-1')).rejects.toThrow('REDIRECT:/login?redirect=%2Fpricing%2Fpayment-success%2Ftransaction-1');
    expect(jar.size).toBe(0);
  });

  test('checkout errors return a useful message in production-safe data', async () => {
    post.mockRejectedValue({ isAxiosError: true, response: { data: { message: 'The payment provider took too long to respond.' } } });
    expect(await pay(500)).toEqual({ success: false, message: 'The payment provider took too long to respond.' });
  });
});
