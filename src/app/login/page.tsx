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
import { useUser } from "@/src/context/user.provider";
import { useUserLogin } from "@/src/hooks/auth.hook";
import { useAuthErrorToast } from "@/src/hooks/auth-error.hook";
import loginValidationSchema from "@/src/schemas/logoin.schema";

export default function LoginPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const redirect = searchParams.get("redirect");
  const [provider, setProvider] = useState<"google" | "github" | null>(null);
  const { setIsLoading: setUserLoading } = useUser();
  const { mutate: handleUserLogin, isPending, isSuccess } = useUserLogin();
  useAuthErrorToast();

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    handleUserLogin(data);
    setUserLoading(true);
  };

  useEffect(() => {
    if (!isPending && isSuccess) {
      router.push(redirect ?? "/");
    }
  }, [isPending, isSuccess, redirect, router]);

  return (
    <AuthShell mode="login">
      {isPending && <Loading />}
      <div className="flex flex-col gap-5">
        <HTForm className="flex flex-col gap-5" resolver={zodResolver(loginValidationSchema)} onSubmit={onSubmit}>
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
              id="password"
              name="password"
              placeholder="••••••••"
              type="password"
            />
          </div>
          <Button
            className="h-[52px] w-full rounded-xl bg-[#239DDF] text-base font-semibold text-white"
            isDisabled={!!provider}
            isLoading={isPending}
            spinnerPlacement="start"
            type="submit"
          >
            Sign in
          </Button>
        </HTForm>

        <div className="flex items-center gap-3 text-sm text-default-500">
          <Divider className="flex-1" />
          <span>or</span>
          <Divider className="flex-1" />
        </div>
        <div className="flex flex-col gap-5">
          <GoogleLoginBtn
            isDisabled={provider === "github"}
            isLoading={provider === "google"}
            label="Sign in"
            onFail={() => setProvider(null)}
            onStart={() => setProvider("google")}
          />
          <GithubLoginBtn
            isDisabled={provider === "google"}
            isLoading={provider === "github"}
            label="Sign in"
            onFail={() => setProvider(null)}
            onStart={() => setProvider("github")}
          />
        </div>

        <p className="text-center text-sm text-default-500">
          New to HelpTech?{" "}
          <Link className="font-semibold text-[#239DDF]" href="/register">
            Create an account
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
