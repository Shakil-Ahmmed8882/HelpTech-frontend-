import { EyeIcon, LikeIcon, MessageCircle } from "@/src/components/icons";
import { IPost } from "@/src/types";

const stats = [
  { key: "posts", label: "Total posts" },
  { key: "views", label: "Total views" },
  { key: "upvotes", label: "Total upvotes" },
  { key: "comments", label: "Total comments" },
] as const;

function EditIcon() {
  return (
    <svg aria-hidden="true" className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24">
      <path d="m4 16.8-.9 4.1 4.1-.9L20 7.2 16.8 4 4 16.8ZM18.2 2.6l3.2 3.2-1.3 1.3-3.2-3.2 1.3-1.3Z" />
    </svg>
  );
}

function StatIcon({ statKey }: { statKey: (typeof stats)[number]["key"] }) {
  if (statKey === "views") return <EyeIcon className="h-[18px] w-[18px]" />;
  if (statKey === "upvotes") return <LikeIcon className="h-[18px] w-[18px]" />;
  if (statKey === "comments") return <MessageCircle className="h-[18px] w-[18px]" />;
  return <EditIcon />;
}

export default function MyPostsStats({ posts }: { posts: IPost[] }) {
  const totals = {
    posts: posts.length,
    views: posts.reduce((sum, post) => sum + (post.views ?? 0), 0),
    upvotes: posts.reduce((sum, post) => sum + (post.upvotes ?? 0), 0),
    comments: posts.reduce((sum, post) => sum + (post.comments ?? 0), 0),
  };

  return (
    <section aria-label="Post statistics" className="mb-[18px] grid grid-cols-2 gap-3.5 lg:grid-cols-4">
      {stats.map((stat) => (
        <article className="flex min-w-0 items-center gap-3.5 rounded-[18px] border border-default-200 bg-default-50 p-4 dark:border-white/10 dark:bg-[#18181b]" key={stat.key}>
          <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-xl bg-primaryColor/15 text-primaryColor">
            <StatIcon statKey={stat.key} />
          </span>
          <div className="min-w-0">
            <strong className="block text-lg leading-6 tabular-nums">{totals[stat.key].toLocaleString()}</strong>
            <span className="text-xs text-default-500">{stat.label}</span>
          </div>
        </article>
      ))}
    </section>
  );
}
