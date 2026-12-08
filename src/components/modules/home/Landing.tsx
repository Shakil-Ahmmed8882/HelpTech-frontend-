"use client";

import Image from "next/image";
import Link from "next/link";
import { IPost } from "@/src/types";
import { Post } from "./_components/Post";
import Category from "./_components/Tags";
import LoginDemo from "./_components/LoginDemo";
import StaffPicks from "./_components/StaffPicks";
import Container from "../../UI/wrapper/Container";
import { PostHorizontalSkeleton } from "@/src/app/(WithCommonLayout)/(home)/post/[id]/_components/PostSkeleton";
import { useUser } from "@/src/context/user.provider";
import { useSearchParams } from "next/navigation";
import { useGetAllPosts } from "@/src/hooks/post.hook";
import notFoundImage from "@/src/assets/images/general/404.png";
import PostCard from "./_components/PostCard";
import PostPlaceholder from "./_components/PostPlaceholder";

const placeholderIndexes = Array.from({ length: 6 }, (_, index) => index);

export default function Landing() {
  const { user, isLoading: isUserLoading } = useUser();
  const params = useSearchParams();
  const category = params.get("category") ?? "all";
  const searchTerm = params.get("searchTerm")?.trim() ?? "";
  const postsQuery = !user && searchTerm
    ? { category, sort: "", isPremium: false, searchTerm }
    : category;
  const { data, isLoading, isFetching, isError, refetch } = useGetAllPosts(postsQuery);
  const allPosts = data?.data ?? [];
  const isPostsLoading = isLoading || isFetching;
  const showAllParams = new URLSearchParams(params.toString());
  showAllParams.set("category", "all");
  const showAllHref = `/?${showAllParams.toString()}`;

  if (isUserLoading) {
    return (
      <>
        <LoginDemo />
        <main className="mx-auto mt-[37px] w-full max-w-[1360px] px-5 pb-[10px] sm:px-10">
          <section aria-label="Latest posts" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {placeholderIndexes.map((index) => <PostPlaceholder index={index} key={index} />)}
          </section>
        </main>
      </>
    );
  }

  if (!user) {
    return (
      <>
        <LoginDemo />
        <main className="mx-auto mt-[37px] w-full max-w-[1360px] px-5 pb-[10px] sm:px-10">
          <section aria-label="Latest posts" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {isPostsLoading ? (
              placeholderIndexes.map((index) => <PostPlaceholder index={index} key={index} />)
            ) : isError ? (
              <>
                <div className="col-span-full flex flex-col items-center justify-center gap-3 py-2 text-center sm:flex-row">
                  <p className="text-sm text-danger">Posts could not be loaded.</p>
                  <button
                    className="rounded-full bg-primaryColor px-5 py-2 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    onClick={() => void refetch()}
                    type="button"
                  >
                    Retry
                  </button>
                </div>
                {placeholderIndexes.map((index) => (
                  <PostPlaceholder dimmed index={index} key={index} />
                ))}
              </>
            ) : allPosts.length > 0 ? (
              <>
                {allPosts.map((post: IPost, index: number) => (
                  <PostCard index={index} key={post._id} post={post} />
                ))}
                {Array.from({ length: Math.max(6 - allPosts.length, 0) }, (_, slot) => {
                  const index = allPosts.length + slot;
                  return <PostPlaceholder dimmed index={index} key={`placeholder-${index}`} />;
                })}
              </>
            ) : (
              <>
                <div className="col-span-full flex flex-col items-center justify-center gap-3 py-1 text-center sm:flex-row">
                  <p className="text-sm text-default-500">No posts in this category yet.</p>
                  <div className="flex items-center gap-2">
                    <Link
                      className="rounded-full bg-primaryColor px-4 py-2 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      href="/write"
                    >
                      Write the first one
                    </Link>
                    <Link
                      className="rounded-full border border-primaryColor px-4 py-2 text-sm font-semibold text-primaryColor focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      href={showAllHref}
                    >
                      Show all
                    </Link>
                  </div>
                </div>
                {placeholderIndexes.map((index) => (
                  <PostPlaceholder dimmed index={index} key={index} />
                ))}
              </>
            )}
          </section>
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
