"use client";

import { ReactNode, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const categories = [
  "All",
  "Technology",
  "Software",
  "Health",
  "Mindfulness",
  "Startups",
  "Productivity",
  "Entrepreneurship",
];

const sortOptions = [
  { label: "Latest", value: "-createdAt" },
  { label: "Most upvoted", value: "-upvotes" },
];

export default function FeedFilterPanel() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [tabletExpanded, setTabletExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeCategory = searchParams.get("category") ?? "All";
  const activeSort = searchParams.get("sort") ?? "-createdAt";
  const premiumOnly = searchParams.get("isPremium") === "true";

  const updateParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const fields = (
    <FilterFields
      activeCategory={activeCategory}
      activeSort={activeSort}
      onCategoryChange={(category) =>
        updateParam("category", category === "All" ? null : category)
      }
      onPremiumChange={(checked) =>
        updateParam("isPremium", checked ? "true" : null)
      }
      onSortChange={(sort) => updateParam("sort", sort)}
      premiumOnly={premiumOnly}
    />
  );

  return (
    <>
      <aside className="hidden h-max w-[280px] xl:col-start-2 xl:row-start-1 xl:block">
        <FilterCard>{fields}</FilterCard>
      </aside>

      <div className="mb-4 hidden md:block xl:hidden">
        <button
          aria-expanded={tabletExpanded}
          className="flex w-full items-center justify-between rounded-xl border border-default-200 bg-default-50 px-4 py-3 text-left font-semibold dark:border-white/10 dark:bg-[#18181b]"
          onClick={() => setTabletExpanded((expanded) => !expanded)}
          type="button"
        >
          Filter
          <span aria-hidden="true">{tabletExpanded ? "−" : "+"}</span>
        </button>
        {tabletExpanded && <div className="mt-3"><FilterCard>{fields}</FilterCard></div>}
      </div>

      <div className="mb-4 md:hidden">
        <button
          className="rounded-xl border border-default-200 bg-default-50 px-4 py-3 font-semibold dark:border-white/10 dark:bg-[#18181b]"
          onClick={() => setMobileOpen(true)}
          type="button"
        >
          Filters
        </button>
      </div>

      {mobileOpen && (
        <div
          aria-label="Feed filters"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-end bg-black/60 md:hidden"
          role="dialog"
        >
          <div className="max-h-[85vh] w-full overflow-y-auto rounded-t-3xl bg-background p-5 pb-8 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">Filter</h2>
              <button
                aria-label="Close filters"
                className="rounded-lg px-3 py-2 text-default-500 hover:bg-default-100"
                onClick={() => setMobileOpen(false)}
                type="button"
              >
                ×
              </button>
            </div>
            <FilterCard>{fields}</FilterCard>
          </div>
        </div>
      )}
    </>
  );
}

function FilterCard({ children }: { children: ReactNode }) {
  return (
    <section className="rounded-[20px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b]">
      <h2 className="mb-3 text-lg font-bold">Filter</h2>
      {children}
    </section>
  );
}

function FilterFields({
  activeCategory,
  activeSort,
  premiumOnly,
  onCategoryChange,
  onSortChange,
  onPremiumChange,
}: {
  activeCategory: string;
  activeSort: string;
  premiumOnly: boolean;
  onCategoryChange: (category: string) => void;
  onSortChange: (sort: string) => void;
  onPremiumChange: (checked: boolean) => void;
}) {
  return (
    <>
      <fieldset>
        <legend className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-primaryColor">
          Category
        </legend>
        <div className="space-y-0.5">
          {categories.map((category) => (
            <label
              className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-1.5 text-sm text-default-700 hover:bg-default-100 focus-within:ring-2 focus-within:ring-primaryColor"
              key={category}
            >
              <input
                checked={activeCategory === category}
                className="peer sr-only"
                name="feed-category"
                onChange={() => onCategoryChange(category)}
                type="radio"
                value={category}
              />
              <span
                aria-hidden="true"
                className="grid h-[18px] w-[18px] place-items-center rounded-[5px] border-2 border-default-400 text-[10px] text-white peer-checked:border-primaryColor peer-checked:bg-primaryColor"
              >
                {activeCategory === category ? "✓" : ""}
              </span>
              {category}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-4">
        <legend className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-primaryColor">
          Sort by
        </legend>
        <div className="space-y-0.5">
          {sortOptions.map((option) => (
            <label
              className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-1.5 text-sm text-default-700 hover:bg-default-100 focus-within:ring-2 focus-within:ring-primaryColor"
              key={option.value}
            >
              <input
                checked={activeSort === option.value}
                className="peer sr-only"
                name="feed-sort"
                onChange={() => onSortChange(option.value)}
                type="radio"
                value={option.value}
              />
              <span
                aria-hidden="true"
                className="grid h-[18px] w-[18px] place-items-center rounded-full border-2 border-default-400 peer-checked:border-[5px] peer-checked:border-primaryColor"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-4">
        <legend className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-primaryColor">
          Content
        </legend>
        <label className="flex cursor-pointer items-center gap-2.5 rounded-md px-1 py-1.5 text-sm text-default-700 hover:bg-default-100 focus-within:ring-2 focus-within:ring-primaryColor">
          <input
            checked={premiumOnly}
            className="peer sr-only"
            onChange={(event) => onPremiumChange(event.currentTarget.checked)}
            type="checkbox"
          />
          <span
            aria-hidden="true"
            className="grid h-[18px] w-[18px] place-items-center rounded-[5px] border-2 border-default-400 text-[10px] text-white peer-checked:border-primaryColor peer-checked:bg-primaryColor"
          >
            {premiumOnly ? "✓" : ""}
          </span>
          Premium only
        </label>
      </fieldset>
    </>
  );
}
