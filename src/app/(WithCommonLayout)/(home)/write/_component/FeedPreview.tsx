import { Avatar } from "@nextui-org/avatar";
import Image from "next/image";
import { IUser } from "@/src/types";

function StatIcon({ type }: { type: "up" | "down" | "comment" | "view" }) {
  const paths = {
    up: "M12 5l7 8h-4v6H9v-6H5z",
    down: "M12 19l-7-8h4V5h6v6h4z",
    comment: "M4 5h16v11H9l-5 4z",
    view: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z",
  };
  return <svg aria-hidden="true" className="h-[15px] w-[15px]" fill="currentColor" viewBox="0 0 24 24"><path d={paths[type]} /></svg>;
}

export default function FeedPreview({
  title,
  category,
  previewUrl,
  user,
  compact = false,
}: {
  title: string;
  category: string;
  previewUrl: string;
  user: IUser | null;
  compact?: boolean;
}) {
  return (
    <section className="rounded-[20px] border border-default-200 bg-default-50 p-4 dark:border-white/10 dark:bg-[#18181b]">
      {!compact && <h2 className="mb-3 text-sm font-bold">Feed preview</h2>}
      <article className={`overflow-hidden rounded-[14px] ${compact ? "flex gap-3" : ""}`}>
        <div className={`relative overflow-hidden rounded-xl border border-default-200 bg-gradient-to-br from-[#12425f] via-[#26305f] to-[#36205c] dark:border-white/10 ${compact ? "h-[112px] w-[140px] shrink-0" : "h-[132px]"}`}>
          {previewUrl ? (
            <Image alt="Post cover preview" className="object-cover" fill sizes={compact ? "140px" : "320px"} src={previewUrl} unoptimized />
          ) : (
            <svg aria-hidden="true" className="absolute inset-0 h-full w-full p-5 text-white/60" fill="none" viewBox="0 0 300 180">
              <path d="m110 45-50 45 50 45m80-90 50 45-50 45m-25-105-30 120" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="9" />
            </svg>
          )}
        </div>
        <div className={`${compact ? "min-w-0 flex-1" : "pt-3"}`}>
          <div className="mb-2 flex items-center gap-2 text-xs text-default-500">
            <Avatar className="h-6 w-6 shrink-0" name={user?.username} src={user?.profilePhoto} />
            {user?.username ? <span className="max-w-[45%] truncate text-foreground">{user.username}</span> : <span className="h-2 w-16 rounded-full bg-default-200 dark:bg-white/20" />}
            <span aria-hidden="true">·</span>
            <span className="h-2 w-9 rounded-full bg-default-200 dark:bg-white/10" />
          </div>
          {category ? (
            <span className="inline-block rounded-full border border-primaryColor/40 px-2.5 py-0.5 text-[11px] text-primaryColor">{category}</span>
          ) : (
            <span className="block h-5 w-[74px] rounded-full bg-default-100 dark:bg-white/5" />
          )}
          {title ? (
            <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-5">{title}</h3>
          ) : (
            <div aria-hidden="true" className="mt-2 space-y-2">
              <div className="h-3 w-[92%] rounded bg-default-200 dark:bg-white/35" />
              <div className="h-3 w-[64%] rounded bg-default-200 dark:bg-white/25" />
            </div>
          )}
          <div className="mt-3 flex items-center gap-3 text-default-500">
            <StatIcon type="up" /><StatIcon type="down" /><StatIcon type="comment" /><StatIcon type="view" />
          </div>
        </div>
      </article>
      {!compact && <p className="mt-3 text-xs leading-5 text-default-500">This is how your post will look in the news feed.</p>}
    </section>
  );
}
