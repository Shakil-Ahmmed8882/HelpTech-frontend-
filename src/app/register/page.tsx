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
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Sign up with HelpTech
        </h2>
        <p className="mb-5 mt-1 text-sm text-default-500">
          Create your account. Let&apos;s Get Started
        </p>

        <HTForm resolver={zodResolver(registerValidationSchema)} onSubmit={onSubmit}>
          <div className="mb-3">
            <HTInput
              className="w-full"
              label="Name"
              name="username"
              placeholder="Your name"
            />
          </div>
          <div className="mb-3">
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
              endContent={
                <button
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-default-500"
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  <EyeIcon />
                </button>
              }
              label="Password"
              name="password"
              placeholder="••••••••"
              type={showPassword ? "text" : "password"}
            />
          </div>
          <Button
            className="h-[54px] w-full rounded-xl bg-primaryColor font-semibold text-white shadow-[0_8px_24px_rgba(35,157,223,0.3)]"
            type="submit"
          >
            Register
          </Button>
        </HTForm>

        <p className="mt-3 text-center text-xs leading-5 text-default-500">
          By creating an account, you agree to our{" "}
          <Link className="font-medium text-primaryColor hover:underline" href="/terms">Terms of Service</Link>
          {" "}and acknowledge our{" "}
          <Link className="font-medium text-primaryColor hover:underline" href="/privacy-policy">Privacy Policy</Link>.
        </p>

        <div className="my-5 flex items-center gap-3 text-xs text-default-500">
          <Divider className="flex-1" />
          <span>or</span>
          <Divider className="flex-1" />
        </div>
        <GoogleLoginBtn label="Sign up" />
        <GithubLoginBtn label="Sign up" />

        <p className="mt-5 text-center text-sm text-default-500">
          Already have an account?{" "}
          <Link className="font-semibold text-primaryColor" href="/login">
            Login
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
