"use client";

import Link from "next/link";

import Logo from "@/src/components/UI/Logo";
import WritePostLink from "@/src/components/modules/write/WritePostLink";
import { useUser } from "@/src/context/user.provider";

type FooterLinkItem = { label: string; href: string };

const exploreLinks: FooterLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Pricing/Plan", href: "/pricing" },
  { label: "About Us", href: "/about" },
];

const legalLinks: FooterLinkItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
];

function FooterColumn({ title, links }: { title: string; links: FooterLinkItem[] }) {
  return (
    <section aria-label={title}>
      <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-foreground">
        {title}
      </h2>
      <ul className="grid gap-2.5">
        {links.map(({ label, href }) => (
          <li key={href}>
            {href === "/write" ? (
              <WritePostLink className="inline-flex min-h-8 items-center rounded-sm text-sm text-default-700 transition-colors hover:text-[#239DDF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor dark:text-[#c4c4cc]">
                {label}
              </WritePostLink>
            ) : (
              <Link
                className="inline-flex min-h-8 items-center rounded-sm text-sm text-default-700 transition-colors hover:text-[#239DDF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor dark:text-[#c4c4cc]"
                href={href}
              >
                {label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Footer() {
  const { user, isLoading } = useUser();
  const currentYear = new Date().getFullYear();
  const dashboardHref = user?.role === "user" ? "/user-dashboard" : "/admin-dashboard";
  const accountLinks = isLoading
    ? [{ label: "Write", href: "/write" }]
    : user
      ? [
          { label: "Write", href: "/write" },
          { label: "Dashboard", href: dashboardHref },
        ]
      : [
          { label: "Write", href: "/write" },
          { label: "Sign in", href: "/login" },
          { label: "Create account", href: "/register" },
        ];

  return (
    <footer className="mt-auto w-full border-t border-default-200 bg-background text-foreground dark:border-white/10">
      <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-x-8 gap-y-8 px-6 py-8 sm:px-10 sm:py-10 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:gap-10">
        <div className="col-span-2 md:col-span-1">
          <Logo
            className="text-foreground"
            href="/"
            size={34}
            wordmarkClassName="text-xl text-foreground"
          />
        </div>
        <FooterColumn links={exploreLinks} title="Explore" />
        <FooterColumn links={accountLinks} title="Account" />
        <FooterColumn links={legalLinks} title="Legal" />
      </div>
      <div className="border-t border-default-200 px-6 py-4 text-default-500 dark:border-white/10 sm:px-10">
        <div className="mx-auto max-w-[1360px] text-[13px]">
          © {currentYear} HelpTech. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
