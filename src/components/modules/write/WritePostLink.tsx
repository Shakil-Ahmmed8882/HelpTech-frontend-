"use client";

import Link from "next/link";
import { MouseEvent, MouseEventHandler, ReactNode } from "react";
import { useWritePost } from "@/src/context/write-post.provider";

type WritePostLinkProps = {
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  "aria-current"?: "page" | "step" | "location" | "date" | "time" | true;
};

export default function WritePostLink({
  children,
  className,
  onClick,
  "aria-current": ariaCurrent,
}: WritePostLinkProps) {
  const { openWrite } = useWritePost();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onClick?.(event);
    openWrite();
  };

  return (
    <Link
      aria-current={ariaCurrent}
      className={className}
      href="/write"
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}
