"use client";

import Link from "next/link";
import { IPost, IUser } from "@/src/types";
import { useUser } from "@/src/context/user.provider";
import { useGetAllOfMyPosts } from "@/src/hooks/post.hook";
import { useGetUserActionCounts } from "@/src/hooks/user.analytics.hook";
import { useGetDBStoredUser } from "@/src/hooks/user.hook";
import DashboardCardSkeleton from "./(post-management)/my-posts/_components/CardSkeleton";

interface ActionCount {
  type: string;
  count: number;
}

const demoStatistics: ActionCount[] = [
  { type: "post", count: 0 },
  { type: "comment", count: 0 },
  { type: "upvotes", count: 0 },
];

const statCards = [
  { label: "Posts", unit: "post", matches: ["post", "posts"] },
  { label: "Comments", unit: "comment", matches: ["comment", "comments"] },
  { label: "Upvotes", unit: "upvotes", matches: ["upvote", "upvotes"] },
];

export default function UserDashboard() {
  const { user, isLoading: isUserLoading } = useUser();
  const actionQuery = useGetUserActionCounts(Boolean(user?._id));
  const postsQuery = useGetAllOfMyPosts(Boolean(user?._id));
  const profileQuery = useGetDBStoredUser(user?._id);
  const actions: ActionCount[] = actionQuery.data?.data ?? [];
  const posts: IPost[] = postsQuery.data?.data ?? [];
  const fullUser: IUser | undefined = profileQuery.data?.data ?? user ?? undefined;

  const profileComplete = Boolean(fullUser?.profilePhoto && fullUser.bio?.trim());
  const hasPosts = Math.max(Number(fullUser?.posts ?? 0), posts.length) > 0;
  const followsSomeone = Number(fullUser?.followings ?? 0) > 0;
  const isPremium = Boolean(fullUser?.isPremiumUser ?? user?.isPremiumUser);

  return (
    <div className="min-h-screen px-4 py-6 text-foreground sm:px-8">
      <section className="flex flex-col justify-between gap-6 rounded-[22px] bg-gradient-to-r from-[#12425f] to-[#0b1118] p-6 text-white sm:flex-row sm:items-end sm:p-[30px]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-primaryColor">
            Welcome back
          </p>
          <h1 className="mt-1 text-4xl font-extrabold tracking-tight">
            {user?.username}
          </h1>
          <p className="mt-2 text-sm text-white/75">
            Share a tip, follow people you trust and keep up with your posts.
          </p>
        </div>
        <Link
          className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-5 font-semibold text-black"
          href="/user-dashboard/create-post"
        >
          Create Post
        </Link>
      </section>

      <section aria-label="Your activity" className="my-5">
        {isUserLoading || actionQuery.isLoading ? (
          <DashboardCardSkeleton />
        ) : actionQuery.isError ? (
          <div className="rounded-xl border border-danger/30 bg-default-50 p-5 dark:bg-[#18181b]">
            <p className="text-sm text-danger">Activity counts could not be loaded.</p>
            <button
              className="mt-3 rounded-full bg-primaryColor px-4 py-2 text-sm font-semibold text-white"
              onClick={() => void actionQuery.refetch()}
              type="button"
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {statCards.map((stat) => {
              const source = actions.length > 0 ? actions : demoStatistics;
              const count =
                source.find((action) => stat.matches.includes(action.type.toLowerCase()))?.count ?? 0;

              return (
                <article
                  className="rounded-[20px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b]"
                  key={stat.label}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-primaryColor">
                    {stat.label}
                  </p>
                  <p className="my-1 text-[44px] font-extrabold leading-tight">{count}</p>
                  <p className="text-xs text-default-500">{stat.unit}</p>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="min-h-[320px] rounded-[20px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] sm:p-[22px]">
          <h2 className="mb-3 text-[17px] font-bold">My Posts</h2>
          {isUserLoading || postsQuery.isLoading ? (
            <div aria-label="Loading posts" className="space-y-3" role="status">
              {[0, 1, 2].map((item) => (
                <div className="flex items-center justify-between border-t border-default-200 py-3 dark:border-white/10" key={item}>
                  <span className="h-3 w-3/5 rounded-full bg-white/20" />
                  <span className="h-5 w-20 rounded-full bg-primaryColor/20" />
                </div>
              ))}
            </div>
          ) : postsQuery.isError ? (
            <div className="py-5">
              <p className="text-sm text-danger">Your posts could not be loaded.</p>
              <button
                className="mt-3 rounded-full bg-primaryColor px-4 py-2 text-sm font-semibold text-white"
                onClick={() => void postsQuery.refetch()}
                type="button"
              >
                Retry
              </button>
            </div>
          ) : posts.length === 0 ? (
            <div className="border-t border-default-200 pt-4 dark:border-white/10">
              <p className="text-sm text-default-500">Your latest posts appear here.</p>
              <Link className="mt-3 inline-block text-sm font-semibold text-primaryColor" href="/user-dashboard/create-post">
                Create Post
              </Link>
            </div>
          ) : (
            <div>
              {posts.slice(0, 3).map((post) => (
                <Link
                  className="flex items-center justify-between gap-4 border-t border-default-200 py-3 text-sm hover:text-primaryColor dark:border-white/10"
                  href={`/post/${post._id}`}
                  key={post._id}
                >
                  <span className="line-clamp-1">{post.title}</span>
                  <span className="shrink-0 rounded-full border border-primaryColor/40 px-2.5 py-1 text-xs text-primaryColor">
                    {post.category}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-[20px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] sm:p-[22px]">
          <h2 className="mb-3 text-[17px] font-bold">Getting started</h2>
          {isUserLoading || profileQuery.isLoading ? (
            <div aria-label="Loading profile checklist" className="space-y-3" role="status">
              {[0, 1, 2, 3].map((item) => (
                <div className="h-[52px] rounded-lg border-t border-default-200 dark:border-white/10" key={item} />
              ))}
            </div>
          ) : profileQuery.isError ? (
            <div className="border-t border-default-200 py-5 dark:border-white/10">
              <p className="text-sm text-danger">Profile details could not be loaded.</p>
              <button
                className="mt-3 rounded-full bg-primaryColor px-4 py-2 text-sm font-semibold text-white"
                onClick={() => void profileQuery.refetch()}
                type="button"
              >
                Retry
              </button>
            </div>
          ) : (
            <div>
              <GettingStartedItem
                done={profileComplete}
                href="/user-dashboard/edit-profile"
                label="Complete your profile"
                detail="Edit Profile"
              />
              <GettingStartedItem
                done={hasPosts}
                href="/user-dashboard/create-post"
                label="Write your first post"
                detail="Create Post"
              />
              <GettingStartedItem
                done={followsSomeone}
                href="/user-dashboard/followings-followers"
                label="Follow someone"
                detail="Following"
              />
              <GettingStartedItem
                done={isPremium}
                href="/pricing"
                label="Go premium"
                detail="500 BDT"
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function GettingStartedItem({
  done,
  href,
  label,
  detail,
}: {
  done: boolean;
  href: string;
  label: string;
  detail: string;
}) {
  return (
    <Link className="flex items-start gap-3 border-t border-default-200 py-3 dark:border-white/10" href={href}>
      <span
        aria-hidden="true"
        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 text-xs ${
          done ? "border-primaryColor bg-primaryColor text-white" : "border-default-400"
        }`}
      >
        {done ? "✓" : ""}
      </span>
      <span>
        <strong className="block text-sm">{label}</strong>
        <small className="text-default-500">{detail}</small>
      </span>
    </Link>
  );
}
