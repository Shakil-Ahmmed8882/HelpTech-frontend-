"use client";

import Image from "next/image";
import Link from "next/link";
import { Avatar } from "@nextui-org/avatar";
import { IPost } from "@/src/types";
import { Post } from "./_components/Post";
import Category from "./_components/Tags";
import LoginDemo from "./_components/LoginDemo";
import StaffPicks from "./_components/StaffPicks";
import Container from "../../UI/wrapper/Container";
import HomeLayoutSkeleton from "@/src/app/(WithCommonLayout)/(home)/post/[id]/_components/homeLayoutSkeleton";
import { PostHorizontalSkeleton } from "@/src/app/(WithCommonLayout)/(home)/post/[id]/_components/PostSkeleton";
import { useUser } from "@/src/context/user.provider";
import { useSearchParams } from "next/navigation";
import { useGetAllPosts } from "@/src/hooks/post.hook";
import notFoundImage from "@/src/assets/images/general/404.png";

function PublicPostCard({ post }: { post: IPost }) {
  return (
    <article className="rounded-[18px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <Avatar className="h-8 w-8" src={post.author?.profilePhoto} />
        <span className="text-sm font-medium">{post.author?.username}</span>
        <span className="ml-auto rounded-full border border-primaryColor/40 px-3 py-1 text-xs text-primaryColor">
          {post.category}
        </span>
      </div>
      <Link className="block" href={`/post/${post._id}`}>
        <h2 className="mb-3 text-lg font-semibold text-foreground sm:text-xl">
          {post.title}
        </h2>
        <div
          className="line-clamp-3 text-sm leading-6 text-default-500"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </Link>
      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-default-500">
        <span>{post.upvotes} votes</span>
        <Link className="hover:text-primaryColor" href={`/post/${post._id}`}>
          {post.comments} Comments
        </Link>
      </div>
    </article>
  );
}

export default function Landing() {
  const { user, isLoading: isUserLoading } = useUser();
  const params = useSearchParams();
  const category = params.get("category") ?? "all";
  const { data, isLoading, isError, refetch } = useGetAllPosts(category);
  const allPosts = data?.data ?? [];

  if (isUserLoading) {
    return <HomeLayoutSkeleton />;
  }

  if (!user) {
    return (
      <>
        <LoginDemo />
        <main className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-4 pb-10 sm:px-10 lg:grid-cols-[240px_minmax(0,1fr)_330px] lg:gap-[34px]">
          <aside className="hidden lg:block">
            <Category variant="rail" />
          </aside>

          <section aria-label="Latest posts" className="min-w-0">
            <div className="lg:hidden">
              <Category />
            </div>
            {isLoading ? (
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
            ) : allPosts.length > 0 ? (
              <div className="space-y-4">
                {allPosts.slice(0, 3).map((post, index) =>
                  index === 2 ? (
                    <div className="relative overflow-hidden rounded-[18px]" key={post._id}>
                      <div aria-hidden="true" className="pointer-events-none select-none blur-[2px]">
                        <PublicPostCard post={post} />
                      </div>
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/65 p-6 text-center">
                        <h2 className="text-xl font-bold">Sign In to Unlock Exclusive Content</h2>
                        <Link
                          className="mt-4 rounded-full bg-primaryColor px-6 py-3 text-sm font-semibold text-white"
                          href="/login"
                        >
                          Sign In Now
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <PublicPostCard key={post._id} post={post} />
                  ),
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center rounded-[18px] border border-default-200 bg-default-50 px-6 py-10 text-center dark:border-white/10 dark:bg-[#18181b]">
                <Image alt="" className="mb-4 h-32 w-32 object-contain opacity-70" src={notFoundImage} />
                <h2 className="text-xl font-semibold">Sign In to Unlock Exclusive Content</h2>
                <Link
                  className="mt-4 rounded-full bg-primaryColor px-6 py-3 text-sm font-semibold text-white"
                  href="/login"
                >
                  Sign In Now
                </Link>
              </div>
            )}
          </section>

          <aside className="hidden border-l border-default-200 pl-7 dark:border-white/10 lg:block">
            <h2 className="text-3xl font-bold">Top Picks</h2>
            <p className="pt-2 text-sm leading-6 text-default-500">
              Handpicked content just for you. These articles are making waves and are highly recommended by our experts.
            </p>
            <StaffPicks />
          </aside>
        </main>
      </>
    );
  }

  return (
    <Container>
      <main className="relative mx-auto w-full max-w-6xl md:flex">
        <section className="relative min-h-screen md:w-[65%]">
          <Category />
          {isLoading ? (
            <PostHorizontalSkeleton />
          ) : isError ? (
            <div className="rounded-xl border border-danger/30 p-6">
              <p className="text-danger">Posts could not be loaded.</p>
              <button className="mt-3 text-primaryColor underline" onClick={() => void refetch()} type="button">
                Retry
              </button>
            </div>
          ) : allPosts.length > 0 ? (
            allPosts.map((post) => <Post key={post._id} post={post} />)
          ) : (
            <div className="flex flex-col items-center gap-3 py-12 text-center">
              <Image alt="" className="h-40 w-40 object-contain opacity-70" src={notFoundImage} />
              <p className="text-default-500">No posts are available in this category.</p>
            </div>
          )}
        </section>
        <aside className="sticky top-8 hidden h-screen min-h-screen w-[35%] border-l border-default-100 p-4 md:block">
          <h2 className="text-3xl font-bold">Top Picks</h2>
          <p className="pt-3 text-default-700">
            Handpicked content just for you. These articles are making waves and are highly recommended by our experts.
          </p>
          <StaffPicks />
        </aside>
      </main>
    </Container>
  );
}
