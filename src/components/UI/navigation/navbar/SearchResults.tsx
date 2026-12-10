"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface SearchResultProps {
  results: Array<{ _id: string; title: string; images: string[] }>;
}

export const SearchResults = ({ results }: SearchResultProps) => (
  <motion.div
    aria-label="Search results"
    className="absolute left-0 top-[calc(100%+0.5rem)] z-50 max-h-[min(60vh,24rem)] w-full overflow-y-auto rounded-2xl border border-default-200 bg-content1 p-2 shadow-xl"
    initial={{ opacity: 0, y: -6 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -6 }}
    transition={{ duration: 0.16 }}
  >
    <h3 className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-default-500">
      Search results
    </h3>
    <ul className="flex flex-col gap-1">
      {results.map((post) => (
        <li key={post._id}>
          <Link
            className="flex min-h-14 items-center gap-3 rounded-xl p-2 text-default-800 transition-colors hover:bg-default-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            href={`/post/${post._id}`}
          >
            {post.images?.[0] ? (
              <Image
                alt=""
                className="h-11 w-14 flex-none rounded-lg object-cover"
                height={44}
                src={post.images[0]}
                unoptimized
                width={56}
              />
            ) : null}
            <span className="line-clamp-2 text-sm font-medium">{post.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  </motion.div>
);
