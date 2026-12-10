import Image from "next/image";

const coverVariants = [
  { hues: [190, 240], art: "rings" },
  { hues: [300, 220], art: "path" },
  { hues: [200, 265], art: "arrows" },
  { hues: [172, 215], art: "bars" },
  { hues: [265, 320], art: "rings" },
  { hues: [28, 345], art: "path" },
] as const;

const avatarHues = [
  [28, 345],
  [140, 200],
  [215, 280],
  [190, 240],
  [300, 220],
  [200, 265],
] as const;

const categories = [
  "Technology",
  "Software",
  "Health",
  "Mindfulness",
  "Startups",
  "Productivity",
  "Entrepreneurship",
] as const;

export function PostAvatar({
  index,
  photo,
  username,
}: {
  index: number;
  photo?: string | null;
  username?: string;
}) {
  const [firstHue, secondHue] = avatarHues[index % avatarHues.length];

  return (
    <span
      aria-label={username ? `${username} profile photo` : undefined}
      className="relative inline-flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full text-white"
      style={{
        background: `linear-gradient(135deg,hsl(${firstHue} 72% 52%),hsl(${secondHue} 62% 40%))`,
      }}
    >
      {photo ? (
        <Image alt="" className="object-cover" fill sizes="28px" src={photo} unoptimized />
      ) : (
        <svg aria-hidden="true" className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.5 3.6-7 8-7s8 2.5 8 7z" />
        </svg>
      )}
    </span>
  );
}

export function PostCoverArt({ index, className }: { index: number; className?: string }) {
  const { hues, art } = coverVariants[index % coverVariants.length];

  return (
    <div
      aria-hidden="true"
      className={`relative shrink-0 overflow-hidden rounded-[12px] ${className ?? "h-[60px] w-full"}`.trim()}
      style={{
        background: `linear-gradient(135deg,hsl(${hues[0]} 70% 30%),hsl(${hues[1]} 60% 22%))`,
      }}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 300 180"
      >
        {art === "rings" ? (
          <>
            <g fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="4">
              <circle cx="150" cy="90" r="22" />
              <circle cx="150" cy="90" r="48" />
              <circle cx="150" cy="90" r="76" />
            </g>
            <circle cx="150" cy="90" r="9" fill="#fff" />
          </>
        ) : null}
        {art === "path" ? (
          <>
            <g fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="3">
              <path d="M20 90h60l20-30h70M40 130h90l25 25h60" />
            </g>
            <circle cx="100" cy="60" fill="#fff" fillOpacity=".8" r="8" />
          </>
        ) : null}
        {art === "arrows" ? (
          <g
            fill="none"
            stroke="#fff"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity=".6"
            strokeWidth="12"
          >
            <path d="M110 50L60 90l50 40M190 50l50 40-50 40" />
          </g>
        ) : null}
        {art === "bars" ? (
          <g fill="#fff" fillOpacity=".25">
            <rect height="50" rx="6" width="40" x="50" y="110" />
            <rect height="80" rx="6" width="40" x="105" y="80" />
            <rect height="110" rx="6" width="40" x="160" y="50" />
            <rect height="135" rx="6" width="40" x="215" y="25" />
          </g>
        ) : null}
      </svg>
    </div>
  );
}

function SkeletonBar({
  height,
  opacity,
  width,
}: {
  height: number;
  opacity: number;
  width: string;
}) {
  return (
    <span
      aria-hidden="true"
      className="my-[7px] block rounded-[6px] bg-default-300 dark:bg-white"
      style={{ height, opacity, width }}
    />
  );
}

function PostMetricIcon({ name }: { name: "up" | "down" | "chat" }) {
  const paths = {
    up: "M12 5l7 8h-4v6H9v-6H5z",
    down: "M12 19l-7-8h4V5h6v6h4z",
    chat: "M4 5h16v11H9l-5 4z",
  };

  return (
    <svg aria-hidden="true" className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
      <path d={paths[name]} />
    </svg>
  );
}

export function PostMetric({
  count,
  icon,
  label,
}: {
  count?: number;
  icon: "up" | "down" | "chat";
  label?: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <PostMetricIcon name={icon} />
      {count !== undefined ? <span>{count}</span> : null}
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export default function PostPlaceholder({
  index,
  dimmed = false,
}: {
  index: number;
  dimmed?: boolean;
}) {
  const category = categories[index % categories.length];

  return (
    <article
      aria-hidden="true"
      className={`rounded-[18px] border border-default-200 bg-default-50 p-[18px] text-foreground dark:border-white/10 dark:bg-[#18181b] ${dimmed ? "pointer-events-none select-none" : ""}`.trim()}
      style={dimmed ? { opacity: 0.42 } : undefined}
    >
      <PostCoverArt className="h-[110px] w-full" index={index} />
      <div className="h-3" />
      <div className="flex items-center gap-2.5">
        <PostAvatar index={index} />
        <SkeletonBar height={9} opacity={0.3} width="26%" />
        <span className="ml-auto rounded-full border border-primaryColor/40 px-2.5 py-0.5 text-[11px] text-primaryColor">
          {category}
        </span>
      </div>
      <SkeletonBar height={15} opacity={0.34} width="88%" />
      <SkeletonBar height={15} opacity={0.34} width="60%" />
      <SkeletonBar height={8} opacity={0.13} width="100%" />
      <SkeletonBar height={8} opacity={0.13} width="92%" />
      <div className="mt-3 flex items-center justify-between border-t border-default-200 pt-3 text-[13px] text-default-500 dark:border-white/10 dark:text-[#a1a1aa]">
        <span className="inline-flex items-center gap-1.5">
          <PostMetricIcon name="up" />
          <PostMetricIcon name="down" />
        </span>
        <PostMetric icon="chat" label="Comments" />
      </div>
    </article>
  );
}
