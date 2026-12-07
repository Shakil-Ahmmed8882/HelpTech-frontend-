"use client";

import { useEffect } from "react";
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
      <div>
        <h2 className="text-[34px] font-bold tracking-tight">Login with HelpTech</h2>
        <p className="mb-5 mt-1 text-sm text-default-500">
          Welcome Back! Let&apos;s Get Started
        </p>

        <HTForm resolver={zodResolver(loginValidationSchema)} onSubmit={onSubmit}>
          <div className="mb-4">
            <HTInput
              className="w-full"
              label="Email"
              name="email"
              placeholder="you@example.com"
              type="email"
            />
          </div>
          <div className="mb-5">
            <HTInput
              className="w-full"
              label="Password"
              name="password"
              placeholder="••••••••"
              type="password"
            />
          </div>
          <Button
            className="h-[50px] w-full rounded-xl bg-primaryColor font-semibold text-white"
            type="submit"
          >
            Login
          </Button>
        </HTForm>

        <p className="my-5 text-center text-sm text-default-500">
          Don&apos;t have account?{" "}
          <Link className="font-semibold text-primaryColor" href="/register">
            Register
          </Link>
        </p>

        <div className="my-5 flex items-center gap-3 text-xs text-default-500">
          <Divider className="flex-1" />
          <span>or</span>
          <Divider className="flex-1" />
        </div>
        <GoogleLoginBtn label="Sign in" />
        <GithubLoginBtn label="Sign in" />
      </div>
    </AuthShell>
  );
}
