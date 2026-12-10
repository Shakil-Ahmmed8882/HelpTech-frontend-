"use client";

import Link from "next/link";
import { Button } from "@nextui-org/button";
import AuthShell from "@/src/components/modules/auth/AuthShell";

export default function LoginError({ reset }: { reset: () => void }) {
  return (
    <AuthShell mode="login">
      <div className="text-center" role="alert">
        <h2 className="text-lg font-semibold">We couldn&apos;t load sign in</h2>
        <p className="mt-2 text-sm text-default-500">
          Please try again. Your account details are safe.
        </p>
        <Button
          className="mt-5 h-12 w-full rounded-lg bg-[#239DDF] font-semibold text-white"
          onPress={reset}
        >
          Try again
        </Button>
        <p className="mt-5 text-sm text-default-500">
          Need to go back?{" "}
          <Link className="font-semibold text-[#239DDF]" href="/">
            Return home
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
