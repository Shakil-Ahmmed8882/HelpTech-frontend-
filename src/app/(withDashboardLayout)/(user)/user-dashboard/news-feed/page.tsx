"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PostHorizontalSkeleton } from "@/src/app/(WithCommonLayout)/(home)/post/[id]/_components/PostSkeleton";
import { IPost } from "@/src/types";
import { useUser } from "@/src/context/user.provider";
import { useGetAllPosts } from "@/src/hooks/post.hook";
import notFoundImage from "@/src/assets/images/general/404.png";
import FeedFilterPanel from "./_components/FeedFilterPanel";
import FeedPostCard from "./_components/FeedPostCard";

export default function NewsfeedPage() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoading: isUserLoading } = useUser();
  const category = searchParams.get("category") ?? "all";
  const sort = searchParams.get("sort") ?? "-createdAt";
  const premiumOnly = searchParams.get("isPremium") === "true";
  const searchTerm = searchParams.get("searchTerm")?.trim() ?? "";
  const { data, isLoading, isError, refetch } = useGetAllPosts({
    category,
    sort,
    isPremium: premiumOnly,
    searchTerm,
  });
  const allPosts: IPost[] = data?.data ?? [];

  const posts = useMemo(() => {
    const visiblePosts = allPosts.filter((post) => user?.isPremiumUser || !post.isPremium);
    const filteredPosts = visiblePosts.filter((post) => {
      const matchesCategory =
        category === "all" || post.category.toLowerCase() === category.toLowerCase();
      const matchesPremium = !premiumOnly || post.isPremium;
      const matchesSearch = !searchTerm || post.title.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesPremium && matchesSearch;
    });

    return filteredPosts.sort((first, second) => {
      if (sort === "-upvotes") return second.upvotes - first.upvotes;
      return new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime();
    });
  }, [allPosts, category, premiumOnly, searchTerm, sort, user?.isPremiumUser]);

  const clearFilters = () => router.replace(pathname, { scroll: false });

  return (
    <main className="px-4 py-6 sm:px-8">
      <header className="mb-5">
        <h1 className="text-[28px] font-extrabold leading-tight tracking-tight sm:text-[34px]">
          Unlock Cutting-Edge Tech Knowledge <span className="text-primaryColor">Help Tech</span>
        </h1>
        <p className="max-w-[640px] pt-2 text-sm leading-6 text-default-600 sm:text-base">
          Discover insightful tech tips, tutorials, and industry news to keep you ahead in the fast-paced world of technology.
        </p>
      </header>

      <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_280px] xl:gap-5">
        <FeedFilterPanel />
        <section aria-label="News feed posts" className="min-w-0 xl:col-start-1 xl:row-start-1">
          {isLoading || isUserLoading ? (
            <PostHorizontalSkeleton />
          ) : isError ? (
            <div className="rounded-[18px] border border-danger/30 bg-default-50 p-6 dark:bg-[#18181b]">
              <p className="text-sm text-danger">Posts could not be loaded.</p>
              <button
                className="mt-4 rounded-full bg-primaryColor px-5 py-2 text-sm font-semibold text-white"
                onClick={() => void refetch()}
                type="button"
              >
                Retry
              </button>
            </div>
          ) : posts.length > 0 ? (
            <div className="grid gap-[14px]">
              {posts.map((post) => <FeedPostCard key={post._id} post={post} />)}
            </div>
          ) : premiumOnly && !user?.isPremiumUser ? (
            <div className="flex flex-col items-center rounded-[20px] border border-amber-400/30 bg-default-50 px-6 py-10 text-center dark:bg-[#18181b]">
              <p className="text-lg font-semibold">Premium posts are for paying users.</p>
              <Link
                className="mt-4 rounded-xl bg-amber-400 px-5 py-3 font-semibold text-black"
                href="/pricing"
              >
                Upgrade, 500 BDT
              </Link>
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-[20px] border border-default-200 bg-default-50 px-6 py-8 text-center dark:border-white/10 dark:bg-[#18181b]">
              <Image alt="" className="mb-3 h-28 w-28 object-contain opacity-70" height={112} src={notFoundImage} width={112} />
              <p className="text-default-500">No posts match these filters</p>
              <button
                className="mt-4 rounded-full bg-primaryColor px-5 py-2.5 text-sm font-semibold text-white"
                onClick={clearFilters}
                type="button"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
