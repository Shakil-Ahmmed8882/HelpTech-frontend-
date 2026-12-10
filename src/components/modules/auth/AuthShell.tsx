import Link from "next/link";
import { ReactNode } from "react";
import Logo from "@/src/components/UI/Logo";

const authFooterLinks = [
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy-policy" },
  { label: "About", href: "/about" },
];

export default function AuthShell({
  children,
  mode,
}: {
  children: ReactNode;
  mode: "login" | "register";
}) {
  const isLogin = mode === "login";

  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      <section className="flex flex-1 flex-col items-center justify-center px-5 py-8 sm:py-12">
        <div className="mb-5 grid h-20 w-20 place-items-center rounded-full border border-[#239DDF]/20 bg-[#239DDF]/10 shadow-[0_8px_30px_rgba(35,157,223,0.12)] sm:mb-6 sm:h-24 sm:w-24">
          <Logo
            className="text-foreground [&>svg]:h-12 [&>svg]:w-12 sm:[&>svg]:h-[60px] sm:[&>svg]:w-[60px]"
            showWordmark={false}
            size={60}
          />
        </div>

        <header className="mb-8 max-w-[440px] text-center">
          <h1 className="text-[28px] font-bold tracking-tight">{isLogin ? "Sign in" : "Create account"}</h1>
          <p className="mt-1 text-[15px] text-default-500">{isLogin ? "Welcome back to HelpTech" : "Join HelpTech in a minute"}</p>
        </header>

        <div className="w-full max-w-[400px]">{children}</div>
      </section>

      <footer className="mt-auto px-5 pb-6 pt-2">
        <nav aria-label="Footer" className="flex justify-center gap-6">
          {authFooterLinks.map(({ href, label }) => (
            <Link
              className="rounded-sm text-xs text-default-700 transition-colors hover:text-[#239DDF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-[#c4c4cc] sm:text-sm"
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </nav>
      </footer>
    </main>
  );
}
