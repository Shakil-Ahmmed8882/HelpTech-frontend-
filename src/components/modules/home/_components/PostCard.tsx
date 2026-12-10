"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { IPost } from "@/src/types";

import { PostAvatar, PostCoverArt, PostMetric } from "./PostPlaceholder";

const namedEntities: Record<string, string> = {
  amp: "&",
  apos: "'",
  gt: ">",
  lt: "<",
  nbsp: " ",
  quot: '"',
};

function getPlainText(content: string) {
  return content
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, code: string) => {
      if (code[0] === "#") {
        const numeric = code[1].toLowerCase() === "x"
          ? Number.parseInt(code.slice(2), 16)
          : Number.parseInt(code.slice(1), 10);
        return Number.isFinite(numeric) && numeric >= 0 && numeric <= 0x10ffff
          ? String.fromCodePoint(numeric)
          : " ";
      }

      return namedEntities[code.toLowerCase()] ?? " ";
    })
    .replace(/\s+/g, " ")
    .trim();
}

export default function PostCard({ post, index }: { post: IPost; index: number }) {
  const [imageFailed, setImageFailed] = useState(false);
  const coverImage = post.images?.[0];
  const excerpt = getPlainText(post.content ?? "");

  return (
    <Link
      className="group block rounded-[18px] outline-none focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      href={`/post/${post._id}`}
    >
      <article className="h-full rounded-[18px] border border-default-200 bg-default-50 p-[18px] text-foreground transition-colors group-hover:border-default-300 dark:border-white/10 dark:bg-[#18181b] dark:group-hover:border-white/20">
        {coverImage && !imageFailed ? (
          <div className="relative h-[110px] w-full overflow-hidden rounded-[12px] outline outline-1 outline-black/10 outline-offset-[-1px] dark:outline-white/10">
            <Image
              alt=""
              className="object-cover"
              fill
              onError={() => setImageFailed(true)}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              src={coverImage}
              unoptimized
            />
          </div>
        ) : (
          <PostCoverArt className="h-[110px] w-full" index={index} />
        )}

        <div className="h-3" />
        <div className="flex min-w-0 items-center gap-2.5">
          <PostAvatar index={index} photo={post.author?.profilePhoto} username={post.author?.username} />
          {post.author?.username ? (
            <span className="truncate text-sm font-medium">{post.author.username}</span>
          ) : (
            <span aria-hidden="true" className="h-[9px] w-[26%] rounded-[6px] bg-default-300 dark:bg-white/30" />
          )}
          {post.category ? (
            <span className="ml-auto shrink-0 rounded-full border border-primaryColor/40 px-2.5 py-0.5 text-[11px] text-primaryColor">
              {post.category}
            </span>
          ) : null}
        </div>

        <div className="mt-[7px] min-h-[62px]">
          <h2 className="line-clamp-2 text-[15px] font-semibold leading-[1.35]">
            {post.title}
          </h2>
          {excerpt ? (
            <p className="mt-1 line-clamp-2 text-xs leading-[1.45] text-default-500 dark:text-[#a1a1aa]">
              {excerpt}
            </p>
          ) : null}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-default-200 pt-3 text-[13px] text-default-500 dark:border-white/10 dark:text-[#a1a1aa]">
          <span className="inline-flex items-center gap-1.5" aria-label={`${post.upvotes} upvotes`}>
            <PostMetric icon="up" count={post.upvotes} />
            <PostMetric icon="down" />
          </span>
          <PostMetric icon="chat" count={post.comments} label="Comments" />
        </div>
      </article>
    </Link>
  );
}
