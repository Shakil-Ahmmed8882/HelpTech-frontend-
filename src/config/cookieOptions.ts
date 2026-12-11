// Cookie options for the auth cookies.
// refreshToken is only ever read on the server, so it is httpOnly.
// Payment confirmation refreshes these cookies through a server action.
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
