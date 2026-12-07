"use client";

import { Button } from "@nextui-org/button";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import googleIcon from "../../../assets/images/icons/google.png";
import Image from "next/image";

const GoogleLoginBtn = ({label}:{label:string}) => {
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");

  return (
    <Button
      className="mt-3 h-[52px] w-full justify-center gap-3 rounded-xl border border-white/10 bg-default-100 text-foreground"
      onClick={() => {
        signIn("google", { callbackUrl: redirect ? redirect : "/" });
      }}
    >
      <Image alt="Google" height={24} src={googleIcon} width={24} /> {label} with Google
    </Button>
  );
};

export default GoogleLoginBtn;
