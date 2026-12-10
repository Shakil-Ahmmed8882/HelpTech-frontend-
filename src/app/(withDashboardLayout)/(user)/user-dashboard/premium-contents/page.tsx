
"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useUser } from "@/src/context/user.provider";
import { useGetAllPosts } from "@/src/hooks/post.hook";
import { IPost } from "@/src/types";
import PremiumBanner from "./_components/PremiumBanner";
import PremiumGate from "./_components/PremiumGate";
import PremiumPostCard from "./_components/PremiumPostCard";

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

function PremiumPostSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse rounded-[20px] border border-default-200 bg-default-50 p-4 dark:border-white/10 dark:bg-[#18181b] sm:p-5">
      <div className="h-[150px] rounded-xl bg-default-200 dark:bg-white/10 sm:h-[165px]" />
      <div className="mt-4 h-3 w-2/5 rounded bg-default-200 dark:bg-white/10" />
      <div className="mt-4 h-3 w-1/4 rounded bg-default-200 dark:bg-white/10" />
      <div className="mt-3 h-4 w-4/5 rounded bg-default-200 dark:bg-white/10" />
      <div className="mt-2 h-4 w-3/5 rounded bg-default-200 dark:bg-white/10" />
    </div>
  );
}

export default function PremiumContentsPage() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoading: isUserLoading } = useUser();
  const category = searchParams.get("category") ?? "all";
  const query = {
    category,
    sort: "-createdAt",
    isPremium: true,
    searchTerm: "",
  };
  const { data, isLoading, isError, refetch } = useGetAllPosts(
    query,
    !isUserLoading && Boolean(user?.isPremiumUser),
  );
  const posts: IPost[] = data?.data ?? [];

  const selectCategory = (nextCategory: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (nextCategory === "All") params.delete("category");
    else params.set("category", nextCategory);
    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
  };

  if (isUserLoading) {
    return (
      <main className="space-y-5 px-4 py-6 sm:px-8">
        <div aria-hidden="true" className="h-40 animate-pulse rounded-[22px] bg-default-100 dark:bg-white/5" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => <PremiumPostSkeleton key={item} />)}
        </div>
      </main>
    );
  }

  if (!user?.isPremiumUser) {
    return <main className="px-4 py-6 sm:px-8"><PremiumGate /></main>;
  }

  return (
    <main className="px-4 py-6 sm:px-8">
      <PremiumBanner total={data?.meta?.total ?? 0} />

      <div aria-label="Filter premium posts by category" className="mb-5 flex flex-wrap gap-2" role="group">
        {categories.map((item) => {
          const active = item.toLowerCase() === category.toLowerCase();
          return (
            <button
              aria-pressed={active}
              className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primaryColor ${
                active
                  ? "border-foreground bg-foreground text-background dark:border-white dark:bg-white dark:text-black"
                  : "border-default-200 text-default-600 hover:border-amber-400/50 hover:text-amber-400 dark:border-white/10"
              }`}
              key={item}
              onClick={() => selectCategory(item)}
              type="button"
            >
              {item}
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((item) => <PremiumPostSkeleton key={item} />)}
        </div>
      ) : isError ? (
        <div className="rounded-[18px] border border-danger/30 bg-default-50 p-6 dark:bg-[#18181b]">
          <p className="text-sm text-danger">Premium posts could not be loaded.</p>
          <button
            className="mt-4 rounded-full bg-primaryColor px-5 py-2 text-sm font-semibold text-white"
            onClick={() => void refetch()}
            type="button"
          >
            Retry
          </button>
        </div>
      ) : posts.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => <PremiumPostCard key={post._id} post={post} />)}
        </div>
      ) : (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-[20px] border border-default-200 bg-default-50 px-6 py-10 text-center dark:border-white/10 dark:bg-[#18181b]">
          <span aria-hidden="true" className="text-3xl text-amber-400">★</span>
          <p className="mt-3 font-semibold">No premium posts yet</p>
        </div>
      )}
    </main>
  );
}
