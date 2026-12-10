"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import Logo from "@/src/components/UI/Logo";
import WritePostLink from "@/src/components/modules/write/WritePostLink";
import { useUser } from "@/src/context/user.provider";
import { useGetAllPosts } from "@/src/hooks/post.hook";
import { IPost } from "@/src/types";

import PostCard from "./_components/PostCard";
import PostPlaceholder, { PostCoverArt, PostMetric } from "./_components/PostPlaceholder";
import StaffPicks from "./_components/StaffPicks";
import Category from "./_components/Tags";

type Timeframe = "today" | "week" | "all";
type FeedState = "loading" | "failed" | "empty" | "sign-in" | "ready";

function getHttpStatus(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  const match = message.match(/\[HTTP\s+(\d{3})\]/i);
  return match ? Number(match[1]) : undefined;
}

function isNetworkError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  return message.includes("POSTS_NETWORK_ERROR:");
}

function getVoteScore(post: IPost) {
  return post.upvotes - post.downvotes;
}

function HomeNotice({
  state,
  onRetry,
  retrying = false,
  signInHref = "/login",
}: {
  state: Exclude<FeedState, "ready">;
  onRetry?: () => void;
  retrying?: boolean;
  signInHref?: string;
}) {
  const isEmpty = state === "empty";
  const isFailed = state === "failed";
  const isSignIn = state === "sign-in";
  const isLoading = state === "loading";
  const tone = isFailed
    ? "border-amber-500/35 bg-amber-500/[0.08]"
    : isEmpty || isSignIn
      ? "border-primaryColor/35 bg-primaryColor/[0.06]"
      : "border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]";

  return (
    <div
      aria-live={isFailed ? "assertive" : "polite"}
      className={`flex min-h-[72px] items-center gap-3 rounded-2xl border px-4 py-3 sm:px-5 ${tone}`}
      role={isFailed ? "alert" : "status"}
    >
      <span
        aria-hidden="true"
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          isFailed
            ? "bg-amber-400/15 text-amber-400"
            : isEmpty || isSignIn
              ? "bg-primaryColor/15 text-primaryColor"
              : "bg-default-100 text-default-500 dark:bg-[#27272a]"
        }`}
      >
        {isFailed ? (
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 3a7 7 0 0 0-7 7v4l-1.5 2.5h17L19 14v-4a7 7 0 0 0-7-7Zm-2 16a2 2 0 0 0 4 0h-4Z" />
          </svg>
        ) : isLoading ? (
          <span className="h-2.5 w-2.5 rounded-full bg-current opacity-70" />
        ) : (
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M4 20l1-5L16 4l4 4L9 19z" />
          </svg>
        )}
      </span>

      <p className="min-w-0 flex-1 text-sm font-semibold text-foreground">
        {isEmpty
          ? "No posts here yet. Be the first to write one."
          : isFailed
            ? "We could not load posts."
            : isSignIn
              ? "Sign in to search all posts."
              : "Loading posts…"}
      </p>

      {isEmpty ? (
        <WritePostLink className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#239DDF] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#239DDF] focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M4 20l1-5L16 4l4 4L9 19z" />
          </svg>
          Write a post
        </WritePostLink>
      ) : null}

      {isFailed && onRetry ? (
        <button
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-default-100 px-5 text-sm font-semibold text-foreground transition-colors hover:bg-default-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-wait disabled:opacity-60 dark:bg-[#27272a] dark:hover:bg-[#3f3f46]"
          disabled={retrying}
          onClick={onRetry}
          type="button"
        >
          {retrying ? "Retrying…" : "Retry"}
        </button>
      ) : null}

      {isSignIn ? (
        <Link
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-[#239DDF] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#239DDF] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          href={signInHref}
        >
          Sign in
        </Link>
      ) : null}
    </div>
  );
}

function PremiumPostGate() {
  return (
    <article className="flex min-h-[280px] flex-col justify-between rounded-[18px] border border-primaryColor/25 bg-default-50 p-5 dark:bg-[#18181b] sm:p-6">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-primaryColor/30 bg-primaryColor/10 px-3 py-1 text-xs font-semibold text-primaryColor">
          <svg aria-hidden="true" className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 10V7a6 6 0 0 1 12 0v3h1a2 2 0 0 1 2 2v8H3v-8a2 2 0 0 1 2-2h1Zm2 0h8V7a4 4 0 1 0-8 0v3Z" />
          </svg>
          Member exclusive
        </span>
        <h3 className="mt-5 text-xl font-bold tracking-tight">Premium posts are for members</h3>
        <p className="mt-2 max-w-sm text-sm leading-6 text-default-500">
          Create a free account to discover more in-depth tips and guides from the community.
        </p>
      </div>
      <Link
        className="mt-6 inline-flex min-h-11 w-fit items-center justify-center rounded-full bg-[#239DDF] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#239DDF] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        href="/register"
      >
        Create account
      </Link>
    </article>
  );
}

function GuestHome({
  posts,
  state,
  searchTerm,
  signInHref,
  canRetry,
  isRetrying,
  refetch,
}: {
  posts: IPost[];
  state: FeedState;
  searchTerm: string;
  signInHref: string;
  canRetry: boolean;
  isRetrying: boolean;
  refetch: () => void;
}) {
  const cards = state === "ready"
    ? posts.map((post, index) => post.isPremium ? (
        <PremiumPostGate key={post._id} />
      ) : (
        <PostCard index={index} key={post._id} post={post} />
      ))
    : Array.from({ length: 2 }, (_, index) => (
        <PostPlaceholder dimmed index={index} key={`placeholder-${index}`} />
      ));

  return (
    <div className="mx-auto flex min-h-full w-full max-w-[1360px] flex-1 flex-col px-5 pb-8 sm:px-10">
      <div className="flex-1 pt-6 sm:pt-8">
        <section
          aria-labelledby="home-hero-title"
          className="flex flex-col gap-6 rounded-[26px] px-6 py-8 text-white sm:px-10 sm:py-10 md:flex-row md:items-center md:justify-between md:gap-8 md:px-14 md:py-12"
          style={{
            background:
              "radial-gradient(70% 140% at 85% 0%, rgba(35,157,223,.35), transparent 70%), linear-gradient(120deg, #12425f, #0b1118)",
          }}
        >
          <div className="order-1 flex w-full justify-center md:order-2 md:w-auto md:justify-end">
            <Logo
              className="text-white [&>svg]:h-24 [&>svg]:w-24 md:[&>svg]:h-[150px] md:[&>svg]:w-[150px]"
              showWordmark={false}
              size={150}
            />
          </div>
          <div className="order-2 max-w-[720px] md:order-1">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#39b5f6]">
              HelpTech
            </p>
            <h1
              className="mt-3 text-[32px] font-extrabold leading-[1.08] tracking-[-0.04em] sm:text-[42px] lg:text-[50px]"
              id="home-hero-title"
            >
              Tech tips and guides, from people who use them.
            </h1>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#239DDF] px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#12425f]"
                href="/register"
              >
                Create account
              </Link>
              <Link
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#27272a] px-6 text-sm font-semibold text-[#e4e4e7] transition-colors hover:bg-[#3f3f46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#12425f]"
                href="/login"
              >
                Sign in
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="latest-posts-title" className="mt-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h2 className="text-xl font-bold tracking-tight" id="latest-posts-title">
              Latest posts
            </h2>
            <Category variant="home" />
          </div>

          <div className="mt-4">
            {state === "ready" ? null : (
              <HomeNotice
                onRetry={state === "failed" && canRetry ? refetch : undefined}
                retrying={isRetrying}
                signInHref={signInHref}
                state={state}
              />
            )}
            <div
              aria-label={state === "ready" ? "Latest posts" : "Post placeholders"}
              className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2"
            >
              {cards}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function VoteColumn({ score }: { score: number }) {
  return (
    <span
      aria-label={`Net vote score ${score}`}
      className="flex w-9 shrink-0 flex-col items-center gap-1 text-[#239DDF]"
    >
      <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 5l7 8h-4v6H9v-6H5z" />
      </svg>
      <span className="text-xs font-semibold tabular-nums text-default-500">{score}</span>
      <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 19l-7-8h4V5h6v6h4z" />
      </svg>
    </span>
  );
}

function TrendingPostRow({ post, rank, index }: { post: IPost; rank: number; index: number }) {
  return (
    <Link
      aria-label={`Post ${post.title}`}
      className="group flex min-h-[102px] items-center gap-3 rounded-[18px] border border-default-200 bg-default-50 px-3 py-3 outline-none transition-colors hover:border-default-300 hover:bg-default-100 focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:border-white/10 dark:bg-[#18181b] dark:hover:border-white/20 dark:hover:bg-[#202024] sm:gap-4 sm:px-[18px]"
      href={`/post/${post._id}`}
    >
      <span aria-hidden="true" className="w-9 shrink-0 text-[26px] font-extrabold leading-none tracking-[-0.04em] text-default-300 dark:text-[#3f3f46] sm:w-[50px] sm:text-[32px]">
        {String(rank).padStart(2, "0")}
      </span>
      <span className="relative h-[58px] w-[72px] shrink-0 overflow-hidden rounded-[10px] outline outline-1 outline-black/10 outline-offset-[-1px] dark:outline-white/10 sm:w-[86px]">
        {post.images?.[0] ? (
          <Image alt="" className="object-cover" fill sizes="86px" src={post.images[0]} unoptimized />
        ) : (
          <PostCoverArt index={index} />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 block text-sm font-semibold leading-5 text-foreground group-hover:text-primaryColor sm:text-[15px]">
          {post.title}
        </span>
        <span className="mt-1.5 flex min-w-0 items-center gap-2.5">
          {post.category ? (
            <span className="max-w-[55%] truncate rounded-full border border-primaryColor/40 px-2.5 py-0.5 text-[11px] text-primaryColor">
              {post.category}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1 text-xs text-default-500">
            <PostMetric count={post.comments} icon="chat" />
          </span>
        </span>
      </span>
      <VoteColumn score={getVoteScore(post)} />
    </Link>
  );
}

function TrendingPlaceholderRow({ index }: { index: number }) {
  return (
    <article
      aria-hidden="true"
      className="flex min-h-[102px] items-center gap-3 rounded-[18px] border border-default-200 bg-default-50 px-3 py-3 dark:border-white/10 dark:bg-[#18181b] sm:gap-4 sm:px-[18px]"
      style={{ opacity: 0.42 }}
    >
      <span className="w-9 shrink-0 text-[26px] font-extrabold leading-none tracking-[-0.04em] text-default-300 dark:text-[#3f3f46] sm:w-[50px] sm:text-[32px]">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="h-[58px] w-[72px] shrink-0 overflow-hidden rounded-[10px] sm:w-[86px]">
        <PostCoverArt index={index} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block h-3 w-[82%] rounded-md bg-default-300 dark:bg-white/35" />
        <span className="mt-2 block h-2 w-[46%] rounded-md bg-default-300/70 dark:bg-white/15" />
        <span className="mt-2 flex items-center gap-2">
          <span className="h-5 w-[68px] rounded-full border border-primaryColor/40" />
          <span className="h-2 w-5 rounded bg-default-300 dark:bg-white/20" />
        </span>
      </span>
      <span className="flex w-9 shrink-0 flex-col items-center gap-1 text-primaryColor">
        <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 5l7 8h-4v6H9v-6H5z" />
        </svg>
        <span className="h-2 w-8 rounded bg-default-300 dark:bg-white/30" />
        <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 19l-7-8h4V5h6v6h4z" />
        </svg>
      </span>
    </article>
  );
}

function MemberHome({
  posts,
  state,
  canRetry,
  isRetrying,
  refetch,
}: {
  posts: IPost[];
  state: FeedState;
  canRetry: boolean;
  isRetrying: boolean;
  refetch: () => void;
}) {
  const [timeframe, setTimeframe] = useState<Timeframe>("week");
  const orderedPosts = useMemo(
    () => [...posts].sort((a, b) => getVoteScore(b) - getVoteScore(a) || Date.parse(b.createdAt) - Date.parse(a.createdAt)),
    [posts],
  );
  const timeframePosts = useMemo(() => {
    if (timeframe === "all") return orderedPosts;

    const now = new Date();
    const start = timeframe === "today"
      ? new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
      : now.getTime() - 7 * 24 * 60 * 60 * 1000;

    return orderedPosts.filter((post) => {
      const createdAt = Date.parse(post.createdAt);
      return Number.isFinite(createdAt) && createdAt >= start && createdAt <= now.getTime();
    });
  }, [orderedPosts, timeframe]);
  const rankedPosts = timeframePosts.slice(0, 6);
  const popularPosts = orderedPosts.slice(0, 3);
  const viewState = state === "failed" || state === "loading"
    ? state
    : rankedPosts.length > 0
      ? "ready"
      : "empty";

  return (
    <div className="mx-auto flex min-h-full w-full max-w-[1360px] flex-1 flex-col px-5 pb-8 pt-6 sm:px-10 sm:pt-8">
      <div className="flex-1">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_280px] md:gap-6 xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-[34px]">
          <section aria-labelledby="trending-title" className="min-w-0">
            <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h1 className="text-2xl font-extrabold tracking-[-0.02em]" id="trending-title">
                Trending this week
              </h1>
              <div
                aria-label="Trending time range"
                className="flex w-fit items-center gap-1 rounded-full border border-default-200 bg-default-50 p-1 dark:border-white/10 dark:bg-[#18181b]"
                role="group"
              >
                {([
                  ["today", "Today"],
                  ["week", "Week"],
                  ["all", "All time"],
                ] as const).map(([value, label]) => (
                  <button
                    aria-label={`Show ${label.toLowerCase()} posts`}
                    aria-pressed={timeframe === value}
                    className={`min-h-11 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-5 ${
                      timeframe === value
                        ? "bg-foreground text-background"
                        : "text-default-500 hover:text-foreground"
                    }`}
                    key={value}
                    onClick={() => setTimeframe(value)}
                    type="button"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {viewState === "ready" ? null : (
              <div className="mb-4">
                <HomeNotice
                  onRetry={viewState === "failed" && canRetry ? refetch : undefined}
                  retrying={isRetrying}
                  state={viewState}
                />
              </div>
            )}

            <div aria-label={viewState === "ready" ? "Trending posts" : "Trending post placeholders"} className="grid gap-3">
              {viewState === "ready"
                ? rankedPosts.map((post, index) => (
                    <TrendingPostRow index={index} key={post._id} post={post} rank={index + 1} />
                  ))
                : Array.from({ length: 6 }, (_, index) => (
                    <TrendingPlaceholderRow index={index} key={`trending-placeholder-${index}`} />
                  ))}
            </div>
          </section>

          <StaffPicks
            isFailed={state === "failed"}
            isLoading={state === "loading"}
            posts={popularPosts}
          />
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  const { user, isLoading: isUserLoading } = useUser();
  const params = useSearchParams();
  const category = params.get("category") ?? "all";
  const searchTerm = params.get("searchTerm")?.trim() ?? "";
  const postsQuery = !user && searchTerm
    ? { category, sort: "", isPremium: false, searchTerm }
    : category;
  const { data, isLoading, isFetching, isError, error, refetch } = useGetAllPosts(postsQuery);
  const posts = data?.data ?? [];
  const isPostsLoading = isLoading || isFetching;
  const status = getHttpStatus(error);
  const requiresSignIn = Boolean(!user && searchTerm && (status === 401 || status === 403));
  const currentPath = params.toString() ? `/?${params.toString()}` : "/";
  const signInHref = `/login?redirect=${encodeURIComponent(currentPath)}`;
  const feedState: FeedState = requiresSignIn
    ? "sign-in"
    : isError
      ? "failed"
      : isPostsLoading
        ? "loading"
        : posts.length === 0
          ? "empty"
          : "ready";

  if (isUserLoading || !user) {
    return (
      <GuestHome
        canRetry={isNetworkError(error)}
        isRetrying={isFetching}
        posts={posts}
        refetch={() => void refetch()}
        searchTerm={searchTerm}
        signInHref={signInHref}
        state={feedState}
      />
    );
  }

  return (
    <MemberHome
      canRetry
      isRetrying={isFetching}
      posts={posts}
      refetch={() => void refetch()}
      state={feedState}
    />
  );
}
