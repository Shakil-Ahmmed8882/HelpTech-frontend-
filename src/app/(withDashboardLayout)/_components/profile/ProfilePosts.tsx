import { format, formatDistanceToNow } from "date-fns";
import PostImage from "@/src/components/UI/PostImage";
import Link from "next/link";
import { EyeIcon, DislikeIcon, LikeIcon, MessageCircle } from "@/src/components/icons";
import { useGetAllOfMyPosts } from "@/src/hooks/post.hook";
import { IPost, IUser } from "@/src/types";

type ProfileTab = "posts" | "about";

function PostSkeleton() {
  return (
    <div aria-hidden="true" className="grid grid-cols-1 gap-4 rounded-[20px] border border-default-200 bg-default-50 p-4 dark:border-white/10 dark:bg-[#18181b] sm:grid-cols-[minmax(0,1fr)_200px] sm:items-center">
      <div className="space-y-3">
        <div className="h-5 w-20 rounded-full bg-default-200 dark:bg-white/10" />
        <div className="h-4 w-[82%] rounded bg-default-200 dark:bg-white/15" />
        <div className="h-4 w-[58%] rounded bg-default-200 dark:bg-white/10" />
        <div className="h-3 w-1/2 rounded bg-default-200 dark:bg-white/10" />
      </div>
      <div className="hidden h-[100px] rounded-[14px] bg-gradient-to-br from-[#12425f] to-[#2b2057] sm:block" />
    </div>
  );
}

function PostThumbnail({ post }: { post: IPost }) {
  return (
    <div className="relative hidden h-[100px] w-full overflow-hidden rounded-[14px] border border-default-200 dark:border-white/10 sm:block">
      <PostImage
        alt={post.title}
        fallback={
          <div aria-hidden="true" className="grid h-full place-items-center bg-gradient-to-br from-[#12425f] via-[#1b2a3a] to-[#2b2057]">
            <svg className="h-16 w-16 text-white/50" fill="none" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="14" stroke="currentColor" strokeWidth="2" />
              <circle cx="50" cy="50" r="32" stroke="currentColor" strokeOpacity=".7" strokeWidth="2" />
              <circle cx="50" cy="50" r="46" stroke="currentColor" strokeOpacity=".35" strokeWidth="2" />
            </svg>
          </div>
        }
        sizes="200px"
        src={post.images?.[0]}
      />
    </div>
  );
}

function ProfilePostRow({ post }: { post: IPost }) {
  const createdAt = new Date(post.createdAt);
  const relativeDate = Number.isNaN(createdAt.getTime()) ? "" : formatDistanceToNow(createdAt, { addSuffix: true });
  return (
    <Link className="group grid grid-cols-1 gap-3 rounded-[20px] border border-default-200 bg-default-50 p-4 transition-colors hover:border-primaryColor/50 dark:border-white/10 dark:bg-[#18181b] sm:grid-cols-[minmax(0,1fr)_200px] sm:items-center" href={`/post/${post._id}`}>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-fit max-w-full truncate rounded-full border border-primaryColor/40 px-2.5 py-1 text-[11px] text-primaryColor">{post.category}</span>
          {post.isPremium && <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-400"><span aria-hidden="true">★</span> Premium</span>}
        </div>
        <h2 className="mt-2 line-clamp-2 text-base font-bold leading-6 transition-colors group-hover:text-primaryColor">{post.title}</h2>
        {relativeDate && <time className="mt-1 block text-xs text-default-500" dateTime={post.createdAt}>{relativeDate}</time>}
        <div className="mt-3 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-xs text-default-500">
          <span className="inline-flex items-center gap-1"><LikeIcon className="h-4 w-4" />{post.upvotes ?? 0}</span>
          <span className="inline-flex items-center gap-1"><DislikeIcon className="h-4 w-4" />{post.downvotes ?? 0}</span>
          <span className="inline-flex items-center gap-1"><MessageCircle className="h-4 w-4" />{post.comments ?? 0}</span>
          <span className="inline-flex items-center gap-1"><EyeIcon className="h-4 w-4" />{post.views ?? 0}</span>
        </div>
      </div>
      <PostThumbnail post={post} />
    </Link>
  );
}

function EmptyPosts() {
  return (
    <div className="flex min-h-[310px] flex-col items-center justify-center rounded-[20px] border border-default-200 bg-default-50 px-5 py-8 text-center dark:border-white/10 dark:bg-[#18181b]">
      <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-2xl bg-primaryColor/10 text-primaryColor">
        <svg className="h-8 w-8" fill="none" viewBox="0 0 32 32">
          <path d="M8 5h11l5 5v17H8V5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" />
          <path d="M19 5v6h5M12 17h8M12 21h8" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
        </svg>
      </span>
      <h2 className="mt-4 font-semibold">You have not written any posts yet</h2>
      <Link className="mt-4 rounded-xl bg-primaryColor px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primaryColor/90" href="/user-dashboard/create-post">
        Create your first post
      </Link>
    </div>
  );
}

function AboutProfile({ user, profile }: { user: IUser; profile?: Partial<IUser> }) {
  const createdAtValue = profile?.createdAt ?? user.createdAt;
  const createdAt = createdAtValue ? new Date(createdAtValue) : null;
  const memberSince = createdAt && !Number.isNaN(createdAt.getTime()) ? format(createdAt, "MMM d, yyyy") : "—";
  const details = [
    { label: "Email", value: profile?.email ?? user.email ?? "—" },
    { label: "Role", value: profile?.role ?? user.role ?? "—" },
    { label: "Status", value: profile?.status ?? user.status ?? "—" },
    { label: "Member since", value: memberSince },
  ];

  return (
    <section aria-label="About profile" className="rounded-[20px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] sm:p-6">
      <h2 className="mb-4 text-base font-semibold">About</h2>
      <dl className="grid gap-4 sm:grid-cols-2">
        {details.map((detail) => (
          <div className="min-w-0 border-b border-default-200 pb-3 last:border-b-0 dark:border-white/10 sm:last:border-b" key={detail.label}>
            <dt className="text-xs font-medium text-default-500">{detail.label}</dt>
            <dd className="mt-1 break-words text-sm font-medium">{detail.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function ProfilePosts({
  user,
  profile,
  tab,
  onTabChange,
}: {
  user: IUser;
  profile?: Partial<IUser>;
  tab: ProfileTab;
  onTabChange: (tab: ProfileTab) => void;
}) {
  const { data, isLoading, isError, refetch } = useGetAllOfMyPosts(tab === "posts");
  const posts: IPost[] = data?.data ?? [];

  return (
    <section className="min-w-0">
      <div aria-label="Profile sections" className="mb-4 flex gap-7 border-b border-default-200 dark:border-white/10" role="tablist">
        {(["posts", "about"] as const).map((item) => (
          <button
            aria-selected={tab === item}
            className={`border-b-2 px-1 pb-3 pt-1 text-sm font-semibold capitalize transition-colors ${tab === item ? "border-primaryColor text-foreground" : "border-transparent text-default-500 hover:text-foreground"}`}
            key={item}
            onClick={() => onTabChange(item)}
            role="tab"
            type="button"
          >
            {item}
          </button>
        ))}
      </div>

      {tab === "about" ? (
        <AboutProfile profile={profile} user={user} />
      ) : isLoading ? (
        <div aria-label="Loading posts" className="grid gap-3" role="status">
          {[0, 1, 2].map((item) => <PostSkeleton key={item} />)}
        </div>
      ) : isError ? (
        <div className="rounded-[20px] border border-danger/30 bg-default-50 p-5 dark:bg-[#18181b]">
          <p className="text-sm text-danger">Your posts could not be loaded.</p>
          <button className="mt-3 text-sm font-semibold text-primaryColor underline underline-offset-2" onClick={() => void refetch()} type="button">Retry</button>
        </div>
      ) : posts.length ? (
        <div aria-label="Your posts" className="grid gap-3">
          {posts.map((post) => <ProfilePostRow key={post._id} post={post} />)}
        </div>
      ) : (
        <EmptyPosts />
      )}
    </section>
  );
}
