"use client";

import { Button } from "@nextui-org/button";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import googleIcon from "../../../assets/images/icons/google.png";
import Image from "next/image";

interface IProps {
  label: string;
  isLoading?: boolean;
  isDisabled?: boolean;
  onStart?: () => void;
  onFail?: () => void;
}

const GoogleLoginBtn = ({ label, isLoading = false, isDisabled = false, onStart, onFail }: IProps) => {
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");

  return (
    <Button
      aria-busy={isLoading}
      className="h-[52px] w-full justify-center gap-3 rounded-xl border border-white/10 bg-default-100 text-[15px] font-semibold text-foreground"
      isDisabled={isDisabled}
      isLoading={isLoading}
      spinnerPlacement="start"
      onPress={() => {
        onStart?.();
        void signIn("google", { callbackUrl: redirect ? redirect : "/" }).catch(() => onFail?.());
      }}
    >
      {!isLoading && <Image alt="" height={20} src={googleIcon} width={20} />}
      {label} with Google
    </Button>
  );
};

export default GoogleLoginBtn;
