"use client"

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import WritePostLink from "@/src/components/modules/write/WritePostLink";

const categories = [
  { id: 1, name: "All", tag: "all" },
  { id: 2, name: "Technology", tag: "Technology" },
  { id: 3, name: "Software", tag: "Software" },
  { id: 4, name: "Health", tag: "Health" },
  { id: 5, name: "Mindfulness", tag: "Mindfulness" },
  { id: 6, name: "Startups", tag: "Startups" },
  { id: 7, name: "Productivity", tag: "Productivity" },
  { id: 8, name: "Entrepreneurship", tag: "Entrepreneurship" },
];

const Category = ({ variant = "chips" }: { variant?: "chips" | "rail" | "home" }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTag = searchParams.get("category") ?? "all";

  const handleCategory = (tag: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("category", tag);
    router.push(`/?${params.toString()}`);
  };

  if (variant === "home") {
    return (
      <div className="flex max-w-full justify-start overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:justify-end">
        <div aria-label="Post categories" className="flex w-max items-center justify-center gap-2.5" role="group">
          {categories.map((category) => {
            const selected = activeTag === category.tag;

            return (
              <button
                aria-label={`${category.name} posts`}
                aria-pressed={selected}
                className={`min-h-11 shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  selected
                    ? "border-white bg-white text-black"
                    : "border-default-200 text-default-500 hover:bg-default-100 hover:text-foreground dark:border-white/10 dark:text-[#a1a1aa] dark:hover:bg-[#27272a] dark:hover:text-white"
                }`}
                key={category.id}
                onClick={() => handleCategory(category.tag)}
                type="button"
              >
                {category.name}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (variant === "rail") {
    return (
      <nav aria-label="Categories" className="flex flex-col">
        <WritePostLink
          className="mb-6 block rounded-full bg-primaryColor px-4 py-3 text-center font-semibold text-white"
        >
          ✎ Write
        </WritePostLink>
        <h2 className="mb-2 mt-1 font-mono text-xs uppercase tracking-[0.14em] text-default-500">
          Categories
        </h2>
        {categories.map((category) => (
          <button
            aria-current={activeTag === category.tag ? "page" : undefined}
            className={`rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
              activeTag === category.tag
                ? "bg-default-100 text-default-900 dark:text-foreground"
                : "text-default-500 hover:bg-default-100 hover:text-foreground"
            }`}
            key={category.id}
            onClick={() => handleCategory(category.tag)}
            type="button"
          >
            {category.name}
          </button>
        ))}
        <h2 className="mb-2 mt-6 font-mono text-xs uppercase tracking-[0.14em] text-default-500">
          More
        </h2>
        <Link className="rounded-xl px-3 py-2.5 text-sm text-default-500 hover:bg-default-100 hover:text-foreground" href="/pricing">
          Pricing/Plan
        </Link>
        <Link className="rounded-xl px-3 py-2.5 text-sm text-default-500 hover:bg-default-100 hover:text-foreground" href="/about">
          About Us
        </Link>
        <Link className="rounded-xl px-3 py-2.5 text-sm text-default-500 hover:bg-default-100 hover:text-foreground" href="/blog">
          Blog
        </Link>
      </nav>
    );
  }

  return (
    <div className="flex flex-wrap gap-y-8 mb-5 gap-x-5 border-b border-default-200 pt-5 pb-8 ">
      {categories.map((tag) => (
        <button
          key={tag.id}
          className={`pb-2 px-4 text-sm font-medium ${
            activeTag === tag.tag
              ? "bg-primaryColor text-white rounded-full"
              : "text-default-500 hover:primaryColor"
          }`}
            onClick={() => handleCategory(tag.tag)}
        >
          {tag.name}
        </button>
      ))}
    </div>
  );
};

export default Category;
