"use client";

import { FormEvent, ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { Input } from "@nextui-org/input";
import { MenuIcon, NotificationIcon, SettingsIcon } from "@/src/assets/icons";
import { ThemeSwitch } from "@/src/components/UI/theme-switch";
import DashboardNavbarDropdown from "./DashboardNavbarDropdown";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function DashboardNavbar({
  children,
  onMenuClick,
}: {
  children: ReactNode;
  onMenuClick: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("searchTerm") ?? "");
  const isAdmin = pathname.startsWith("/admin-dashboard");
  const settingsPath = "/user-dashboard/notification-settings";

  useEffect(() => {
    setSearchTerm(searchParams.get("searchTerm") ?? "");
  }, [searchParams]);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    const query = searchTerm.trim();
    if (query) params.set("searchTerm", query);
    else params.delete("searchTerm");
    const suffix = params.toString();
    router.push(suffix ? `${pathname}?${suffix}` : pathname, { scroll: false });
  };

  return (
    <div className="min-h-screen min-w-0">
      <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-default-200 bg-background/95 px-4 backdrop-blur dark:border-white/10 sm:px-8">
        <button
          aria-label="Open dashboard menu"
          className="rounded-lg p-2 text-default-500 hover:bg-default-100 lg:hidden"
          onClick={onMenuClick}
          type="button"
        >
          <MenuIcon />
        </button>
        <h1 className="block w-auto shrink-0 text-lg font-bold sm:w-[200px]">
          {pathname === "/user-dashboard/chat" ? "Chat" : "Dashboard"}
        </h1>
        <form className="hidden w-full max-w-[520px] sm:block" onSubmit={submitSearch}>
          <Input
            aria-label="Search"
            classNames={{ inputWrapper: "bg-default-100" }}
            onValueChange={setSearchTerm}
            placeholder="search"
            size="sm"
            type="search"
            value={searchTerm}
          />
        </form>
        <div className="ml-auto flex items-center gap-4">
          <ThemeSwitch />
          {isAdmin ? (
            <>
              <span aria-hidden="true" className="hidden text-default-500 sm:block">
                <SettingsIcon />
              </span>
              <span aria-hidden="true" className="hidden text-default-500 sm:block">
                <NotificationIcon />
              </span>
            </>
          ) : (
            <>
              <Link
                aria-label="Settings"
                className="hidden text-default-500 hover:text-foreground sm:block"
                href={settingsPath}
              >
                <SettingsIcon />
              </Link>
              <Link
                aria-label="Notifications"
                className="hidden text-default-500 hover:text-foreground sm:block"
                href={settingsPath}
              >
                <NotificationIcon />
              </Link>
            </>
          )}
          <DashboardNavbarDropdown />
        </div>
      </header>
      <main className="min-h-[calc(100vh-64px)]">{children}</main>
    </div>
  );
}
