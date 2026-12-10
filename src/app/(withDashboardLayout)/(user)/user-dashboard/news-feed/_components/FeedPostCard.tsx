import { formatDistanceToNow } from "date-fns";
import { Avatar } from "@nextui-org/avatar";
import Image from "next/image";
import Link from "next/link";
import { DislikeIcon, EyeIcon, LikeIcon, MessageCircle } from "@/src/components/icons";
import { IPost } from "@/src/types";

function stripHtml(content: string) {
  return content
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export default function FeedPostCard({ post }: { post: IPost }) {
  const createdAt = new Date(post.createdAt);
  const relativeDate = Number.isNaN(createdAt.getTime())
    ? ""
    : formatDistanceToNow(createdAt, { addSuffix: true });
  const excerpt = stripHtml(post.content ?? "");
  const imageUrl = post.images?.[0];

  return (
    <Link
      className="group flex flex-col gap-4 rounded-[20px] border border-default-200 bg-default-50 p-4 transition-colors hover:border-primaryColor/60 dark:border-white/10 dark:bg-[#18181b] sm:p-5 md:flex-row"
      href={`/post/${post._id}`}
    >
      <div className="relative order-1 aspect-video w-full overflow-hidden rounded-[14px] border border-default-200 dark:border-white/10 md:order-2 md:aspect-auto md:h-[130px] md:w-[150px] md:shrink-0">
        {imageUrl ? (
          <Image
            alt={post.title}
            className="object-cover"
            fill
            sizes="(max-width: 767px) 100vw, 150px"
            src={imageUrl}
            unoptimized
          />
        ) : (
          <div
            aria-hidden="true"
            className="h-full w-full bg-gradient-to-br from-[#12425f] via-[#1b2a3a] to-[#2b2057]"
          />
        )}
      </div>

      <div className="order-2 min-w-0 flex-1 md:order-1">
        <div className="mb-2 flex items-center gap-2 text-xs text-default-500">
          <Avatar className="h-6 w-6" name={post.author?.username} src={post.author?.profilePhoto} />
          <span className="max-w-[40%] truncate font-medium text-foreground">
            {post.author?.username}
          </span>
          {relativeDate && <span aria-hidden="true">·</span>}
          {relativeDate && <time dateTime={post.createdAt}>{relativeDate}</time>}
        </div>

        <span className="inline-block rounded-full border border-primaryColor/40 px-2.5 py-0.5 text-[11px] text-primaryColor">
          {post.category}
        </span>
        <h2 className="mt-2 line-clamp-2 text-lg font-bold transition-colors group-hover:text-primaryColor">
          {post.title}
        </h2>
        {excerpt && (
          <p className="mt-1 line-clamp-2 text-sm leading-5 text-default-500">
            {excerpt}
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-default-500">
          <span className="inline-flex items-center gap-1">
            <LikeIcon className="h-4 w-4" />
            {post.upvotes}
          </span>
          <span className="inline-flex items-center gap-1">
            <DislikeIcon className="h-4 w-4" />
            {post.downvotes}
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="h-4 w-4" />
            {post.comments}
          </span>
          <span className="inline-flex items-center gap-1">
            <EyeIcon className="h-4 w-4" />
            {post.views}
          </span>
          {post.isPremium && (
            <span className="font-semibold text-amber-400">★ Premium</span>
          )}
        </div>
      </div>
    </Link>
  );
}
