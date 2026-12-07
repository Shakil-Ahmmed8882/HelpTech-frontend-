"use client";

import { Skeleton } from "@nextui-org/skeleton";
import { useGetAllUsers } from "@/src/hooks/admin.analytics.hook";
import { useUser } from "@/src/context/user.provider";
import FollowUserTile, { FollowProfile } from "./FollowUserTile";

export default function UserListToFollow({
  confirmedFollowingIds,
  isFollowingsLoading,
  onFollow,
  pendingIds,
}: {
  confirmedFollowingIds: Set<string>;
  isFollowingsLoading: boolean;
  onFollow: (user: FollowProfile) => void;
  pendingIds: Set<string>;
}) {
  const usersQuery = useGetAllUsers();
  const { user } = useUser();
  const currentUserId = user?._id;
  const allUsers: FollowProfile[] = Array.isArray(usersQuery.data?.data)
    ? usersQuery.data.data
    : [];
  const suggestedUsers = allUsers.filter(
    (person) => person._id !== currentUserId && !confirmedFollowingIds.has(person._id),
  );

  return (
    <section className="mt-8 scroll-mt-6" id="follow-suggestions">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-lg font-bold">Suggested Users to Follow</h2>
      </div>

      {isFollowingsLoading || usersQuery.isLoading ? (
        <ul aria-label="Loading suggested people" className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3" role="status">
          {Array.from({ length: 6 }, (_, index) => (
            <li className="flex items-center gap-3 rounded-[18px] border border-default-200 bg-default-50 p-4 dark:border-white/10 dark:bg-[#18181b]" key={index}>
              <Skeleton className="h-[46px] w-[46px] shrink-0 rounded-full" />
              <div className="grid min-w-0 flex-1 gap-2">
                <Skeleton className="h-3 w-24 rounded-full" />
                <Skeleton className="h-2 w-32 rounded-full" />
              </div>
              <Skeleton className="h-9 w-[94px] rounded-full" />
            </li>
          ))}
        </ul>
      ) : usersQuery.isError ? (
        <div className="flex flex-col items-start gap-3 rounded-[18px] border border-danger/30 bg-default-50 p-5 dark:bg-[#18181b] sm:flex-row sm:items-center">
          <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-danger/10 font-bold text-danger">!</span>
          <p className="flex-1 text-sm text-danger">Suggested users could not be loaded.</p>
          <button
            className="rounded-full bg-primaryColor px-4 py-2 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor"
            onClick={() => void usersQuery.refetch()}
            type="button"
          >
            Retry
          </button>
        </div>
      ) : suggestedUsers.length === 0 ? (
        <p className="rounded-[18px] border border-default-200 bg-default-50 px-5 py-6 text-sm text-default-500 dark:border-white/10 dark:bg-[#18181b]">
          No suggested users are available.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {suggestedUsers.map((person) => (
            <FollowUserTile
              isPending={pendingIds.has(person._id)}
              key={person._id}
              onAction={() => onFollow(person)}
              status="follow"
              user={person}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
