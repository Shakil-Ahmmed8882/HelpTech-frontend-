import { Avatar, Button } from "@nextui-org/react";

export interface FollowProfile {
  _id: string;
  username: string;
  profilePhoto?: string;
  bio?: string;
  isVerified?: boolean;
  isPremiumUser?: boolean;
  followers?: number;
  followings?: number;
  posts?: number;
}

export type FollowTileStatus = "follow" | "following" | "unfollow";

export default function FollowUserTile({
  isDisabled = false,
  isPending = false,
  onAction,
  status,
  user,
}: {
  isDisabled?: boolean;
  isPending?: boolean;
  onAction: () => void;
  status: FollowTileStatus;
  user: FollowProfile;
}) {
  const isAlreadyFollowing = status !== "follow";
  const counts = [
    typeof user.followers === "number" ? `${user.followers.toLocaleString()} followers` : "",
    typeof user.followings === "number" ? `${user.followings.toLocaleString()} following` : "",
    typeof user.posts === "number" ? `${user.posts.toLocaleString()} posts` : "",
  ].filter(Boolean);

  return (
    <li className="flex min-w-0 items-center gap-3 rounded-[18px] border border-default-200 bg-default-50 px-4 py-4 transition-colors duration-150 hover:border-default-300 dark:border-white/10 dark:bg-[#18181b] dark:hover:border-white/25">
      <Avatar
        alt={user.username}
        className={`h-[46px] w-[46px] shrink-0 bg-gradient-to-br from-primaryColor to-violet-700 text-sm text-white ${
          user.isPremiumUser
            ? "ring-2 ring-amber-400 ring-offset-2 ring-offset-[#09090b]"
            : ""
        } focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-default-50 dark:focus-visible:ring-offset-[#18181b]`}
        name={user.username}
        showFallback
        src={user.profilePhoto}
      />
      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1">
          <span className="max-w-full truncate text-sm font-semibold text-foreground">
            {user.username}
          </span>
          {user.isVerified && (
            <span aria-label="Verified" className="inline-grid shrink-0 text-primaryColor" role="img">
              <svg aria-hidden="true" className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.5 15 4l3.4-.2 1.1 3.2 2.7 2.1-1 3.3 1 3.3-2.7 2.1-1.1 3.2L15 20.8l-3 1.7-3-1.7-3.4.2-1.1-3.2-2.7-2.1 1-3.3-1-3.3 2.7-2.1 1.1-3.2L9 4z" />
                <path d="m8.3 12.3 2.3 2.3 5.1-5.1" fill="none" stroke="#09090b" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </span>
          )}
          {user.isPremiumUser && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-400/40 px-2 py-0.5 text-[10px] font-semibold text-amber-400">
              <svg aria-hidden="true" className="h-2.5 w-2.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="m12 2 2.8 6 6.6.8-4.8 4.6 1.2 6.5L12 16.7l-5.8 3.2 1.2-6.5-4.8-4.6L9.2 8z" />
              </svg>
              Premium
            </span>
          )}
        </div>
        {user.bio?.trim() ? (
          <p className="mt-1 line-clamp-1 text-xs text-default-500">{user.bio}</p>
        ) : null}
        {counts.length > 0 && (
          <p className="mt-1 truncate text-[11px] text-default-500">{counts.join(" · ")}</p>
        )}
      </div>
      <Button
        aria-label={isAlreadyFollowing ? `Unfollow ${user.username}` : `Follow ${user.username}`}
        className={`h-9 min-w-[94px] shrink-0 rounded-full px-3 text-xs font-semibold ${
          status === "follow"
            ? "bg-primaryColor text-white"
            : status === "following"
              ? "border border-primaryColor/50 bg-primaryColor/10 text-primaryColor"
              : "border border-red-400/40 bg-red-400/10 text-red-300"
        } focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-default-50 dark:focus-visible:ring-offset-[#18181b]`}
        isDisabled={isPending || isDisabled}
        isLoading={isPending}
        onPress={onAction}
        size="sm"
        type="button"
        variant="flat"
      >
        {status === "follow" ? (
          <span className="inline-flex items-center gap-1.5">
            <svg aria-hidden="true" className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z" />
            </svg>
            Follow
          </span>
        ) : status === "following" ? (
          <span className="inline-flex items-center gap-1.5">
            <svg aria-hidden="true" className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="m9.2 16.2-4-4 1.4-1.4 2.6 2.6 8.2-8.2 1.4 1.4z" />
            </svg>
            Following
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5">
            <svg aria-hidden="true" className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3a5 5 0 0 1 5 5c0 2.8-2.2 5-5 5S7 10.8 7 8a5 5 0 0 1 5-5ZM3 21c.3-4.1 3.8-6.5 9-6.5 2.3 0 4.3.5 5.8 1.5A7.7 7.7 0 0 0 19 21z" />
            </svg>
            Unfollow
          </span>
        )}
      </Button>
    </li>
  );
}
