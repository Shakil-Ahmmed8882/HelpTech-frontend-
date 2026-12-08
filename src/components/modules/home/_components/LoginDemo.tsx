"use client";

import { type FormEvent, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import Category from "./Tags";

export default function LoginDemo() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSearch = searchParams.get("searchTerm") ?? "";
  const [searchTerm, setSearchTerm] = useState(currentSearch);

  useEffect(() => {
    setSearchTerm(currentSearch);
  }, [currentSearch]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    const nextSearch = searchTerm.trim();

    if (nextSearch) {
      params.set("searchTerm", nextSearch);
    } else {
      params.delete("searchTerm");
    }

    const query = params.toString();
    router.push(query ? `/?${query}` : "/");
  };

  return (
    <section className="mx-auto max-w-[1360px] px-5 pt-[46px] text-center sm:px-10">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primaryColor">
        Tech knowledge, shared
      </p>
      <h1 className="mx-auto mt-3 max-w-[820px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.04em] text-foreground sm:text-[52px]">
        Your beautiful place to grow your tech knowledge.
      </h1>

      <form
        className="mx-auto mb-[22px] mt-7 flex h-[54px] w-full max-w-[640px] items-center gap-3 rounded-[12px] border border-default-200 bg-default-50 px-4 text-left dark:border-white/10 dark:bg-[#18181b]"
        onSubmit={handleSearch}
        role="search"
      >
        <button
          aria-label="Search posts"
          className="inline-flex shrink-0 items-center justify-center text-default-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor"
          type="submit"
        >
          <svg aria-hidden="true" className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2.2" />
            <path d="M16 16l5 5" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" />
          </svg>
        </button>
        <input
          aria-label="Search posts, guides and topics"
          className="h-full min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-default-500 focus-visible:ring-2 focus-visible:ring-primaryColor"
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search posts, guides and topics"
          type="search"
          value={searchTerm}
        />
      </form>

      <Category variant="home" />
    </section>
  );
}
