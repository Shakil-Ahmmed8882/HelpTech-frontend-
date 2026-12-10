import Image from "next/image";
import Link from "next/link";

import { IPost } from "@/src/types";

import { PostCoverArt } from "./PostPlaceholder";

function PopularPlaceholder({ index }: { index: number }) {
  return (
    <div aria-hidden="true" className="flex items-center gap-3" style={{ opacity: 0.42 }}>
      <span className="h-[58px] w-[58px] shrink-0 overflow-hidden rounded-[12px]">
        <PostCoverArt index={index} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="mb-2 block h-2 w-[38%] rounded bg-default-300 dark:bg-white/25" />
        <span className="mb-2 block h-2.5 w-[94%] rounded bg-default-300 dark:bg-white/35" />
        <span className="block h-2.5 w-[70%] rounded bg-default-300 dark:bg-white/25" />
      </span>
    </div>
  );
}

function PopularPost({ post, index }: { post: IPost; index: number }) {
  return (
    <Link
      className="group flex min-h-[58px] items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      href={`/post/${post._id}`}
    >
      <span className="relative h-[58px] w-[58px] shrink-0 overflow-hidden rounded-[12px] outline outline-1 outline-black/10 outline-offset-[-1px] dark:outline-white/10">
        {post.images?.[0] ? (
          <Image alt="" className="object-cover" fill sizes="58px" src={post.images[0]} unoptimized />
        ) : (
          <PostCoverArt index={index} />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="mb-1 block truncate text-[11px] font-medium text-primaryColor">
          {post.category || "Community"}
        </span>
        <span className="line-clamp-2 block text-sm font-semibold leading-5 text-foreground group-hover:text-primaryColor">
          {post.title}
        </span>
      </span>
    </Link>
  );
}

export default function StaffPicks({
  posts = [],
  isLoading = false,
  isFailed = false,
}: {
  posts?: IPost[];
  isLoading?: boolean;
  isFailed?: boolean;
}) {
  const hasPopularPosts = !isLoading && !isFailed && posts.length > 0;

  return (
    <aside aria-label="Top picks and popular posts" className="min-w-0">
      <section aria-labelledby="top-picks-title">
        <h2 className="text-[26px] font-extrabold tracking-[-0.02em]" id="top-picks-title">
          Top Picks
        </h2>
        <p className="mt-2 text-sm leading-[1.6] text-default-500">
          Handpicked content just for you. These articles are making waves and are highly recommended by our experts.
        </p>
      </section>

      <section aria-labelledby="popular-posts-title" className="mt-7">
        <h3 className="mb-4 text-xl font-bold" id="popular-posts-title">
          Popular posts
        </h3>
        <div className="grid gap-4">
          {hasPopularPosts
            ? posts.map((post, index) => <PopularPost index={index} key={post._id} post={post} />)
            : Array.from({ length: 3 }, (_, index) => <PopularPlaceholder index={index} key={index} />)}
        </div>
      </section>
    </aside>
  );
}
