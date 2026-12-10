import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";

// NextAuth sends failed Google/GitHub sign-ins back to /login?error=<code>.
const MESSAGES: Record<string, string> = {
  NoEmail:
    "We could not read a verified email from your account. Make an email public or verified on the provider and try again.",
  AccessDenied: "Sign in was not completed. Please try again.",
  OAuthAccountNotLinked: "That email is already linked to a different sign-in method.",
};

export const useAuthErrorToast = () => {
  const error = useSearchParams().get("error");

  useEffect(() => {
    if (error) {
      toast.error(MESSAGES[error] ?? "Sign in failed. Please try again.");
    }
  }, [error]);
};
