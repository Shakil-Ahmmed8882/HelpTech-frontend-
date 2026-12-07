import Image from "next/image";
import { ReactNode } from "react";
import { siteConfig } from "@/src/config/site";

const loginBenefits = [
  "Write tips and guides with a rich text editor",
  "Upvote and downvote posts and comments",
  "Follow the people you trust",
];

const registerSteps = [
  { title: "Read", description: "Browse the feed, filter by category, search." },
  { title: "Write", description: "Publish tips and guides with images." },
  { title: "Vote", description: "Upvote or downvote posts and comments." },
  { title: "Follow", description: "Keep up with the people you trust." },
];

export default function AuthShell({
  children,
  mode,
}: {
  children: ReactNode;
  mode: "login" | "register";
}) {
  return (
    <main className="grid min-h-screen bg-background text-foreground lg:grid-cols-2">
      <aside className="flex min-h-[250px] flex-col justify-center overflow-hidden bg-gradient-to-br from-[#0f3a57] to-[#0b1118] px-8 py-10 text-white sm:px-12 lg:min-h-screen lg:px-20">
        <Image
          alt="HelpTech"
          className="mb-6 h-14 w-14 object-contain lg:mb-8 lg:h-16 lg:w-16"
          height={64}
          priority
          src="/helpTechLogo.png"
          width={64}
        />
        <h1 className="max-w-xl text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-[54px]">
          {siteConfig.description}
        </h1>

        {mode === "login" ? (
          <ul className="mt-7 hidden max-w-xl list-none lg:mt-9 lg:block">
            {loginBenefits.map((benefit) => (
              <li
                className="border-b border-white/10 py-3 text-[15px] text-zinc-200 before:mr-2 before:font-bold before:text-primaryColor before:content-['✓']"
                key={benefit}
              >
                {benefit}
              </li>
            ))}
          </ul>
        ) : (
          <div className="relative mt-7 hidden max-w-xl lg:mt-9 lg:block">
            <div className="absolute bottom-5 left-[19px] top-5 w-0.5 bg-primaryColor/40" />
            {registerSteps.map((step, index) => (
              <div className="relative flex items-start gap-5 py-2" key={step.title}>
                <span className="z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primaryColor font-bold text-white shadow-[0_0_0_6px_#0c1c29]">
                  {index + 1}
                </span>
                <p className="pt-1 text-sm">
                  <strong className="text-base">{step.title}</strong>
                  <br />
                  <span className="text-default-400">{step.description}</span>
                </p>
              </div>
            ))}
          </div>
        )}
      </aside>

      <section className="grid place-items-center px-6 py-10 sm:px-10 lg:px-12">
        <div className="w-full max-w-[440px]">{children}</div>
      </section>
    </main>
  );
}
