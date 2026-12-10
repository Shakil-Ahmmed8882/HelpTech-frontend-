"use client";

import { Button } from "@nextui-org/button";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import githubIcon from "../../../assets/images/icons/github.png";

interface IProps {
  label: string;
  isLoading?: boolean;
  isDisabled?: boolean;
  onStart?: () => void;
  onFail?: () => void;
}

const GithubLoginBtn = ({ label, isLoading = false, isDisabled = false, onStart, onFail }: IProps) => {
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
        void signIn("github", { callbackUrl: redirect ? redirect : "/" }).catch(() => onFail?.());
      }}
    >
      {!isLoading && (
        <span className="flex rounded-full bg-white">
          <Image alt="" height={20} src={githubIcon} width={20} />
        </span>
      )}
      {label} with GitHub
    </Button>
  );
};

export default GithubLoginBtn;
