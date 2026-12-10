"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@nextui-org/button";
import { Divider } from "@nextui-org/divider";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldValues, SubmitHandler } from "react-hook-form";
import AuthShell from "@/src/components/modules/auth/AuthShell";
import HTForm from "@/src/components/form/HTForm";
import HTInput from "@/src/components/form/HTInput";
import Loading from "@/src/components/UI/Loading";
import GoogleLoginBtn from "@/src/components/UI/buttons/GoogleLoginBtn";
import GithubLoginBtn from "@/src/components/UI/buttons/GithubLoginBtn";
import { EyeIcon } from "@/src/components/icons";
import { useUser } from "@/src/context/user.provider";
import { useUserRegistration } from "@/src/hooks/auth.hook";
import registerValidationSchema from "@/src/schemas/register.schema";

export default function RegisterPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const redirect = searchParams.get("redirect");
  const [provider, setProvider] = useState<"google" | "github" | null>(null);
  const { setIsLoading: setUserLoading } = useUser();
  const { mutate: handleRegistration, isPending, isSuccess } = useUserRegistration();
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    handleRegistration(data);
    setUserLoading(true);
  };

  useEffect(() => {
    if (!isPending && isSuccess) {
      router.push(redirect ?? "/");
    }
  }, [isPending, isSuccess, redirect, router]);

  return (
    <AuthShell mode="register">
      {isPending && <Loading />}
      <div className="flex flex-col gap-5">
        <HTForm className="flex flex-col gap-5" resolver={zodResolver(registerValidationSchema)} onSubmit={onSubmit}>
          <div>
            <label className="mb-2 block text-sm font-semibold" htmlFor="username">
              Name
            </label>
            <HTInput
              className="w-full"
              tall
              id="username"
              name="username"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold" htmlFor="email">
              Email
            </label>
            <HTInput
              className="w-full"
              tall
              id="email"
              name="email"
              placeholder="you@example.com"
              type="email"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold" htmlFor="password">
              Password
            </label>
            <HTInput
              className="w-full"
              tall
              endContent={
                <button
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="rounded-sm text-default-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  <EyeIcon />
                </button>
              }
              id="password"
              name="password"
              placeholder="••••••••"
              type={showPassword ? "text" : "password"}
            />
          </div>
          <Button
            className="h-[52px] w-full rounded-xl bg-[#239DDF] text-base font-semibold text-white"
            isDisabled={!!provider}
            isLoading={isPending}
            spinnerPlacement="start"
            type="submit"
          >
            Create account
          </Button>
        </HTForm>

        <p className="-mt-2 text-center text-xs leading-5 text-default-500">
          By creating an account, you agree to our{" "}
          <Link className="font-medium text-[#239DDF] hover:underline" href="/terms">
            Terms of Service
          </Link>{" "}
          and acknowledge our{" "}
          <Link className="font-medium text-[#239DDF] hover:underline" href="/privacy-policy">
            Privacy Policy
          </Link>
          .
        </p>

        <div className="flex items-center gap-3 text-sm text-default-500">
          <Divider className="flex-1" />
          <span>or</span>
          <Divider className="flex-1" />
        </div>
        <div className="flex flex-col gap-5">
          <GoogleLoginBtn
            isDisabled={provider === "github"}
            isLoading={provider === "google"}
            label="Sign up"
            onFail={() => setProvider(null)}
            onStart={() => setProvider("google")}
          />
          <GithubLoginBtn
            isDisabled={provider === "google"}
            isLoading={provider === "github"}
            label="Sign up"
            onFail={() => setProvider(null)}
            onStart={() => setProvider("github")}
          />
        </div>

        <p className="text-center text-sm text-default-500">
          Already have an account?{" "}
          <Link className="font-semibold text-[#239DDF]" href="/login">
            Sign in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
