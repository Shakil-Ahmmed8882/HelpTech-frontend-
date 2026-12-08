import Image from "next/image";
import Link from "next/link";

type FooterIconName = "home" | "plans" | "about" | "write" | "signin" | "create" | "privacy" | "terms";

type FooterLink = {
  label: string;
  href: string;
  icon: FooterIconName;
};

const exploreLinks: FooterLink[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Pricing/Plan", href: "/pricing", icon: "plans" },
  { label: "About Us", href: "/about", icon: "about" },
];

const accountLinks: FooterLink[] = [
  { label: "Write", href: "/write", icon: "write" },
  { label: "Sign in", href: "/login", icon: "signin" },
  { label: "Create account", href: "/register", icon: "create" },
];

const legalLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy", icon: "privacy" },
  { label: "Terms of Service", href: "/terms", icon: "terms" },
];

function FooterIcon({ name }: { name: FooterIconName }) {
  const paths: Record<FooterIconName, React.ReactNode> = {
    home: <><path d="m3 10 9-7 9 7v10H3z" /><path d="M9 20v-6h6v6" /></>,
    plans: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    about: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
    write: <><path d="m4 20 4.5-1 11-11a2.8 2.8 0 0 0-4-4l-11 11L4 20Z" /><path d="m13.5 6.5 4 4" /></>,
    signin: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></>,
    create: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
    privacy: <><path d="M12 3 20 6v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3Z" /><path d="m9 12 2 2 4-4" /></>,
    terms: <><path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5M10 13h6m-6 4h6" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

function LinkGroup({ heading, links }: { heading: string; links: FooterLink[] }) {
  return (
    <section className="min-w-0 rounded-2xl border border-default-200/80 bg-background/50 p-4 dark:border-white/10 dark:bg-black/20 sm:p-5">
      <h2 className="mb-3 text-sm font-semibold tracking-wide text-default-900 dark:text-zinc-50">
        {heading}
      </h2>
      <ul className="grid gap-2.5">
        {links.map(({ label, href, icon }) => (
          <li key={href}>
            <Link
              className="inline-flex min-h-7 max-w-full items-center gap-2 rounded-md text-sm text-default-700 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:text-zinc-300 dark:focus-visible:ring-offset-[#18181b]"
              href={href}
            >
              <FooterIcon name={icon} />
              <span className="break-words">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-background px-0 py-6 text-foreground">
      <div className="mx-auto w-full max-w-[1440px] rounded-[22px] border border-default-200 bg-default-50 px-5 py-6 text-default-900 shadow-sm dark:border-white/10 dark:bg-[#18181b] dark:text-zinc-50 sm:px-8 sm:py-7">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <Link aria-label="HelpTech home" className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" href="/">
              <Image alt="" height={38} src="/helpTechLogo.png" width={38} />
            </Link>
            <div className="min-w-0">
              <p className="text-base font-bold tracking-tight">HelpTech</p>
              <p className="mt-1 text-sm leading-5 text-default-500 dark:text-zinc-400">
                Your beautiful place to grow your tech knowledge.
              </p>
            </div>
          </div>
          <p className="hidden text-[10px] font-bold uppercase tracking-[0.14em] text-primary sm:block">
            Explore HelpTech
          </p>
        </div>

        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          <LinkGroup heading="Explore" links={exploreLinks} />
          <LinkGroup heading="Account" links={accountLinks} />
          <LinkGroup heading="Legal" links={legalLinks} />
        </nav>

        <div className="mt-5 flex flex-col items-start justify-between gap-3 border-t border-default-200 pt-4 text-xs text-default-500 dark:border-white/10 dark:text-zinc-400 sm:flex-row sm:items-center">
          <p>© {currentYear} HelpTech. All rights reserved.</p>
          <Link
            className="inline-flex min-h-8 items-center gap-2 rounded-md font-medium text-default-700 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:text-zinc-300 dark:focus-visible:ring-offset-[#18181b]"
            href="/register"
          >
            Create account
            <FooterIcon name="create" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
