// Cookie options for the auth cookies.
// refreshToken is only ever read on the server, so it is httpOnly.
// accessToken is NOT httpOnly on purpose: after a premium payment the browser rewrites it
// (app/pricing/payment-success). Move that into a server action, then add httpOnly here.
const secure = process.env.NODE_ENV === "production";

export const accessCookieOptions = {
  httpOnly: false,
  secure,
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24, // 1 day
};

export const refreshCookieOptions = {
  httpOnly: true,
  secure,
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 365, // 1 year
};
