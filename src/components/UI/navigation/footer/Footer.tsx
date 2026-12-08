import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Pricing/Plan", href: "/pricing" },
  { label: "About Us", href: "/about" },
  { label: "Write", href: "/write" },
  { label: "Sign in", href: "/login" },
  { label: "Create account", href: "/register" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full text-foreground">
      <section className="w-full bg-[linear-gradient(100deg,#0d2a3b,#0c1a24_70%,#09090b)] px-6 py-8 text-white sm:px-10 sm:py-9">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center sm:gap-8">
          <div>
            <h2 className="max-w-[640px] text-[22px] font-extrabold leading-[1.45] tracking-[-0.02em] sm:text-[26px]">
              Your beautiful place to grow your tech knowledge.
            </h2>
            <p className="mt-1.5 text-sm text-[#a1a1aa] sm:text-[15px]">
              Join to write, vote and follow the people you trust.
            </p>
          </div>

          <div className="flex shrink-0 gap-3">
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#239DDF] px-6 text-[15px] font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1a24]"
              href="/register"
            >
              Create account
            </Link>
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#27272a] px-6 text-[15px] font-semibold text-[#e4e4e7] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1a24]"
              href="/login"
            >
              Sign in
            </Link>
          </div>
        </div>
      </section>

      <div className="w-full bg-background px-6 py-5 text-default-500 sm:px-10 sm:py-[22px]">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center gap-4 sm:flex-row sm:justify-between sm:gap-6">
          <Link
            aria-label="HelpTech home"
            className="flex shrink-0 items-center gap-2.5 rounded-md text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            href="/"
          >
            <Image
              alt=""
              className="h-[30px] w-[30px] object-contain"
              height={30}
              src="/helpTechLogo.png"
              width={30}
            />
            <span className="text-xl font-bold tracking-[-0.03em]">HelpTech</span>
          </Link>

          <nav
            aria-label="Footer navigation"
            className="grid w-full max-w-[360px] grid-cols-4 justify-center gap-x-2 gap-y-2 text-center sm:flex sm:w-auto sm:max-w-none sm:flex-1 sm:flex-wrap sm:gap-x-7 sm:gap-y-2"
          >
            {footerLinks.map(({ label, href }) => (
              <Link
                className="rounded-sm text-xs text-default-700 transition-colors hover:text-[#239DDF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-[#c4c4cc] sm:text-sm"
                href={href}
                key={href}
              >
                {label}
              </Link>
            ))}
          </nav>

          <p className="shrink-0 whitespace-nowrap text-center text-[13px] text-default-500">
            © {currentYear} HelpTech. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
