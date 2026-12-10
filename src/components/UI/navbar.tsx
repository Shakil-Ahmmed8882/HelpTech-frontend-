"use client";

import {
  Navbar as NextUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
  NavbarItem,
} from "@nextui-org/navbar";
import { Input } from "@nextui-org/input";
import { Link } from "@nextui-org/link";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { NotificationIcon, WriteIcon } from "@/src/assets/icons";
import { SearchIcon } from "@/src/components/icons";
import NavbarDropdown from "@/src/components/UI/NavbarDropdown";
import Logo from "@/src/components/UI/Logo";
import WritePostLink from "@/src/components/modules/write/WritePostLink";
import { ThemeSwitch } from "@/src/components/UI/theme-switch";
import { siteConfig } from "@/src/config/site";
import { useUser } from "@/src/context/user.provider";
import { useGetAllSearchedPosts } from "@/src/hooks/post.hook";
import { SearchResults } from "@/src/components/UI/navigation/navbar/SearchResults";

function getHttpStatus(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  const match = message.match(/\[HTTP\s+(\d{3})\]/i);
  return match ? Number(match[1]) : undefined;
}

const navItemClass = (active: boolean) =>
  `whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition-colors hover:bg-default-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
    active ? "bg-primary/10 text-primary" : "text-default-700"
  }`;

export const Navbar = () => {
  const pathname = usePathname();
  const { user, isLoading } = useUser();
  const [searchValue, setSearchValue] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const { data, isError: isSearchError, error: searchError } = useGetAllSearchedPosts(searchValue);
  const searchResults = data?.data ?? [];
  const requiresSignInToSearch =
    !user && isSearchError && [401, 403].includes(getHttpStatus(searchError) ?? 0);
  const searchSignInHref = `/login?${new URLSearchParams({
    redirect: `/?${new URLSearchParams({ searchTerm: searchValue.trim() }).toString()}`,
  }).toString()}`;
  const searchSignInNotice =
    showSearchResults && searchValue.trim() && requiresSignInToSearch ? (
      <div className="absolute left-0 right-0 top-full z-50 mt-2 rounded-xl border border-default-200 bg-background p-4 shadow-xl">
        <p className="text-sm text-default-600">Sign in to search all posts.</p>
        <NextLink
          className="mt-3 inline-flex min-h-9 items-center justify-center rounded-lg bg-[#239DDF] px-4 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#239DDF]"
          href={searchSignInHref}
        >
          Sign in
        </NextLink>
      </div>
    ) : null;
  const searchDropdown =
    showSearchResults && searchValue.trim()
      ? searchResults.length > 0
        ? <SearchResults results={searchResults} />
        : searchSignInNotice
      : null;

  useEffect(() => {
    const handleOutsidePointer = (event: PointerEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setShowSearchResults(false);
        setSearchValue("");
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointer);
    return () => document.removeEventListener("pointerdown", handleOutsidePointer);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  const isWriteActive =
    isActive("/write") ||
    isActive("/user-dashboard/create-post") ||
    isActive("/admin-dashboard/create-post");

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <NextUINavbar
      aria-label="Main navigation"
      className="!px-3 py-2 sm:!px-5"
      classNames={{ wrapper: "max-w-screen-xl gap-3 sm:gap-5" }}
      isMenuOpen={isMenuOpen}
      maxWidth="xl"
      onMenuOpenChange={setIsMenuOpen}
      position="sticky"
    >
      <NavbarContent justify="start" className="basis-auto grow-0">
        <NavbarBrand className="mr-1 max-w-fit flex-none gap-2">
          <Logo
            className="rounded-lg"
            href="/"
            onClick={closeMenu}
            showWordmark={false}
            size={42}
          />
        </NavbarBrand>
        <ul className="hidden items-center gap-1 lg:flex">
          {siteConfig.navItems.map((item) => (
            <li key={item.href}>
              <NextLink
                aria-current={isActive(item.href) ? "page" : undefined}
                className={navItemClass(isActive(item.href))}
                href={item.href}
              >
                {item.label}
              </NextLink>
            </li>
          ))}
        </ul>
      </NavbarContent>

      <NavbarContent justify="center" className="hidden min-w-0 grow xl:flex">
        <div className="relative w-full max-w-[420px]" ref={searchContainerRef}>
          <Input
            aria-label="Search posts"
            classNames={{ inputWrapper: "h-10 bg-default-100 shadow-none" }}
            placeholder="Search posts..."
            startContent={<SearchIcon aria-hidden="true" />}
            value={searchValue}
            onChange={(event) => {
              setSearchValue(event.target.value);
              setShowSearchResults(true);
            }}
            onFocus={() => setShowSearchResults(true)}
          />
          {searchDropdown}
        </div>
      </NavbarContent>

      <NavbarContent justify="end" className="basis-auto grow gap-1 sm:gap-2">
        <NavbarItem className="hidden sm:flex">
          <WritePostLink
            aria-current={isWriteActive ? "page" : undefined}
            className={`inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
              isWriteActive ? "ring-2 ring-primary/50 ring-offset-2 ring-offset-background" : ""
            }`}
          >
            <WriteIcon aria-hidden="true" className="h-4 w-4" />
            <span>Write</span>
          </WritePostLink>
        </NavbarItem>
        {user ? (
          <>
            {user.isPremiumUser ? (
              <NavbarItem className="hidden sm:flex">
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-1.5 text-xs font-semibold text-amber-500 dark:text-amber-300">
                  <span aria-hidden="true">★</span> Premium
                </span>
              </NavbarItem>
            ) : null}
            <NavbarItem className="hidden sm:flex">
              <NavbarDropdown />
            </NavbarItem>
          </>
        ) : !isLoading ? (
          <NavbarItem className="hidden sm:flex">
            <Link
              as={NextLink}
              className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              href="/login"
            >
              Get started
            </Link>
          </NavbarItem>
        ) : null}
        <NavbarItem className="hidden items-center md:flex">
          <span aria-label="Notifications" className="text-default-600">
            <NotificationIcon aria-hidden="true" className="h-5 w-5" />
          </span>
        </NavbarItem>
        <NavbarItem className="hidden lg:flex">
          <ThemeSwitch />
        </NavbarItem>
        <NavbarItem className="lg:hidden">
          <ThemeSwitch />
        </NavbarItem>
        <NavbarItem className="lg:hidden">
          <NavbarMenuToggle
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="text-default-700"
          />
        </NavbarItem>
      </NavbarContent>

      <NavbarMenu className="gap-2 bg-background/95 px-5 pb-6 pt-4 backdrop-blur-md">
        <div className="mb-2 flex items-center gap-3">
          <div className="relative min-w-0 flex-1">
            <Input
              aria-label="Search posts"
              classNames={{ inputWrapper: "h-11 bg-default-100 shadow-none" }}
              placeholder="Search posts..."
              startContent={<SearchIcon aria-hidden="true" />}
              value={searchValue}
              onChange={(event) => {
                setSearchValue(event.target.value);
                setShowSearchResults(true);
              }}
              onFocus={() => setShowSearchResults(true)}
            />
            {searchSignInNotice}
          </div>
        </div>
        {siteConfig.navMenuItems.map((item) => (
          <NavbarMenuItem key={item.href}>
            <NextLink
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`block w-full rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-default-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isActive(item.href) ? "bg-primary/10 text-primary" : "text-default-700"
              }`}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </NextLink>
          </NavbarMenuItem>
        ))}
        <NavbarMenuItem>
          <WritePostLink
            aria-current={isWriteActive ? "page" : undefined}
            className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 text-base font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            onClick={closeMenu}
          >
            <WriteIcon aria-hidden="true" className="h-4 w-4" /> Write
          </WritePostLink>
        </NavbarMenuItem>
        {user ? (
          <>
            {user.isPremiumUser ? (
              <NavbarMenuItem>
                <span className="mx-4 inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-sm font-semibold text-amber-500 dark:text-amber-300">
                  <span aria-hidden="true">★</span> Premium
                </span>
              </NavbarMenuItem>
            ) : null}
            <NavbarMenuItem>
              <NextLink
                className="block rounded-xl px-4 py-3 text-default-700 hover:bg-default-100"
                href={user.role === "user" ? "/user-dashboard" : "/admin-dashboard"}
                onClick={closeMenu}
              >
                Dashboard
              </NextLink>
            </NavbarMenuItem>
            <NavbarMenuItem>
              <NavbarDropdown />
            </NavbarMenuItem>
          </>
        ) : !isLoading ? (
          <NavbarMenuItem>
            <NextLink
              className="block rounded-xl px-4 py-3 text-default-700 hover:bg-default-100"
              href="/login"
              onClick={closeMenu}
            >
              Get started
            </NextLink>
          </NavbarMenuItem>
        ) : null}
      </NavbarMenu>
    </NextUINavbar>
  );
};
