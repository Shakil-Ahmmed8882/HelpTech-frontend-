import { Button } from "@nextui-org/button";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import githubIcon from "../../../assets/images/icons/github.png";

const GithubLoginBtn =({label}:{label:string}) =>  {
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");
  return (
    <Button
      className="mt-3 h-[52px] w-full justify-center gap-3 rounded-xl border border-white/10 bg-default-100 text-foreground"
      onClick={() => signIn("github", { callbackUrl: redirect ? redirect : "/" })}
    >
      <div className="flex rounded-full bg-white"><Image alt="GitHub" height={24} src={githubIcon} width={24} /></div>{label} with GitHub
    </Button>
  );
};

export default GithubLoginBtn;
