import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import { cookies } from "next/headers";
import axiosInstance from "../lib/AxiosInstance";
import { createLoginLogoutHistory } from "../services/login-history";
import { accessCookieOptions, refreshCookieOptions } from "./cookieOptions";

// GitHub only puts the email on the profile when the user made it public. Otherwise ask the
// API for the primary verified address (needs the user:email scope requested below).
const fetchGithubEmail = async (accessToken?: string) => {
  if (!accessToken) return null;

  const res = await fetch("https://api.github.com/user/emails", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/vnd.github+json",
    },
  });

  if (!res.ok) return null;

  const emails: { email: string; primary: boolean; verified: boolean }[] =
    await res.json();

  return (
    emails.find((e) => e.primary && e.verified)?.email ??
    emails.find((e) => e.verified)?.email ??
    null
  );
};

export const AuthOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),

    GitHubProvider({
      clientId: process.env.GITHUB_ID as string,
      clientSecret: process.env.GITHUB_SECRET as string,
      authorization: { params: { scope: "read:user user:email" } },
    }),
  ],
  callbacks: {
    async signIn({ profile, account }: any) {
      if (!profile || !account) return false;

      const isGoogle = account.provider === "google";
      const isGithub = account.provider === "github";

      if (!isGoogle && !isGithub) return false;

      // Never trust an email the provider has not verified.
      if (isGoogle && profile.email_verified === false) return false;

      try {
        const email: string | null =
          profile.email ??
          (isGithub ? await fetchGithubEmail(account.access_token) : null);

        // The login page shows a message for this error code.
        if (!email) return "/login?error=NoEmail";

        const { data } = await axiosInstance.post(
          "/auth/social-login",
          {
            username: profile.name || profile.login || email.split("@")[0],
            email,
            profilePhoto: isGoogle ? profile.picture : profile.avatar_url,
          },
          { headers: { "x-internal-key": process.env.INTERNAL_AUTH_KEY } }
        );

        const { accessToken, refreshToken } = data?.data ?? {};

        if (!accessToken || !refreshToken) return false;

        cookies().set("accessToken", accessToken, accessCookieOptions);
        cookies().set("refreshToken", refreshToken, refreshCookieOptions);

        // Login history is a nice-to-have: never block a successful login on it.
        try {
          await createLoginLogoutHistory({ actionType: "login" });
        } catch (historyError: any) {
          console.error("[auth] login history failed:", historyError?.message);
        }

        return true;
      } catch (error: any) {
        // Log the message only: the full axios error contains request headers (keys, tokens).
        console.error(
          "[auth] social login failed:",
          error?.response?.data?.message || error?.message
        );
        return false;
      }
    },
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },
  debug: process.env.NEXTAUTH_DEBUG === "true",
  secret: process.env.NEXTAUTH_SECRET as string,
};
