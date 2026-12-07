import { Avatar } from "@nextui-org/avatar";
import Image from "next/image";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { DislikeIcon, EyeIcon, LikeIcon, MessageCircle } from "@/src/components/icons";
import { IPost } from "@/src/types";

function StarIcon() {
  return (
    <svg aria-hidden="true" className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
      <path d="m12 2.8 2.75 5.56 6.14.9-4.45 4.34 1.05 6.12L12 16.83l-5.49 2.89 1.05-6.12L3.1 9.26l6.15-.9L12 2.8Z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 19h14" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export default function PremiumPostCard({ post }: { post: IPost }) {
  const createdAt = new Date(post.createdAt);
  const relativeDate = Number.isNaN(createdAt.getTime())
    ? ""
    : formatDistanceToNow(createdAt, { addSuffix: true });

  return (
    <article className="group min-w-0 rounded-[20px] border border-default-200 bg-default-50 p-4 transition-colors hover:border-amber-400/70 dark:border-white/10 dark:bg-[#18181b] sm:p-5">
      <Link
        aria-label={`Read ${post.title}`}
        className="relative mb-3 block h-[150px] overflow-hidden rounded-xl border border-default-200 dark:border-white/10 sm:h-[165px]"
        href={`/post/${post._id}`}
      >
        {post.images?.[0] ? (
          <Image
            alt={post.title}
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            src={post.images[0]}
            unoptimized
          />
        ) : (
          <div aria-hidden="true" className="h-full w-full bg-gradient-to-br from-[#12425f] via-[#1b2a3a] to-[#2b2057]" />
        )}
        <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-sm">
          <StarIcon /> Premium
        </span>
      </Link>

      <div className="mb-2 flex min-w-0 items-center gap-2 text-xs text-default-500">
        <Avatar className="h-6 w-6 shrink-0" name={post.author?.username} src={post.author?.profilePhoto} />
        <span className="max-w-[60%] truncate font-medium text-foreground">{post.author?.username}</span>
        {relativeDate && <span aria-hidden="true">·</span>}
        {relativeDate && <time className="truncate" dateTime={post.createdAt}>{relativeDate}</time>}
      </div>

      <span className="inline-block max-w-full truncate rounded-full border border-primaryColor/40 px-2.5 py-0.5 text-[11px] text-primaryColor">
        {post.category}
      </span>
      <Link className="mt-2 block line-clamp-2 min-h-12 text-base font-bold leading-6 transition-colors group-hover:text-amber-400" href={`/post/${post._id}`}>
        {post.title}
      </Link>

      <div className="mt-3 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-xs text-default-500">
        <span className="inline-flex items-center gap-1"><LikeIcon className="h-4 w-4" />{post.upvotes}</span>
        <span className="inline-flex items-center gap-1"><DislikeIcon className="h-4 w-4" />{post.downvotes}</span>
        <span className="inline-flex items-center gap-1"><MessageCircle className="h-4 w-4" />{post.comments}</span>
        <span className="inline-flex items-center gap-1"><EyeIcon className="h-4 w-4" />{post.views}</span>
      </div>
      {post.pdfVersion?.trim() && (
        <a
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-amber-400 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
          href={post.pdfVersion}
          rel="noopener noreferrer"
          target="_blank"
        >
          <DownloadIcon /> Download PDF
        </a>
      )}
    </article>
  );
}
