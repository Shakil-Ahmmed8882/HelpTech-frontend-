import { Avatar } from "@nextui-org/react";
import { Skeleton } from "@nextui-org/skeleton";
import type { FollowProfile } from "./FollowUserTile";

export default function FollowingsAvatarStrip({
  isError,
  isLoading,
  onRetry,
  users,
}: {
  isError: boolean;
  isLoading: boolean;
  onRetry: () => void;
  users: FollowProfile[];
}) {
  return (
    <section className="mb-[18px] flex min-w-0 items-center gap-4 rounded-[22px] border border-default-200 bg-default-50 px-5 py-5 dark:border-white/10 dark:bg-[#18181b] sm:gap-[22px] sm:px-6 sm:py-[22px]">
      <h2 className="w-[84px] shrink-0 text-sm font-bold">Followings</h2>
      {isLoading ? (
        <div aria-label="Loading followed people" className="flex min-w-0 flex-1 gap-6 overflow-hidden" role="status">
          {Array.from({ length: 10 }, (_, index) => (
            <div className="grid shrink-0 justify-items-center gap-1.5" key={index}>
              <Skeleton className="h-16 w-16 rounded-full" />
              <Skeleton className="h-[7px] w-11 rounded-full" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="flex min-w-0 flex-1 items-center gap-3 text-sm text-danger">
          <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-danger/10 font-bold">!</span>
          <span className="flex-1">Followings could not be loaded.</span>
          <button className="font-semibold underline underline-offset-2" onClick={onRetry} type="button">Retry</button>
        </div>
      ) : users.length === 0 ? (
        <div aria-hidden="true" className="min-h-16 flex-1" />
      ) : (
        <div className="flex min-w-0 flex-1 gap-5 overflow-x-auto pb-1 md:gap-6">
          {users.map((person) => (
            <div className="grid shrink-0 justify-items-center gap-1.5" key={person._id}>
              <Avatar
                alt={person.username}
                className={`h-16 w-16 bg-gradient-to-br from-primaryColor to-violet-700 text-white ${person.isPremiumUser ? "ring-2 ring-amber-400 ring-offset-2 ring-offset-[#09090b]" : ""}`}
                name={person.username}
                showFallback
                src={person.profilePhoto}
              />
              <span className="max-w-16 truncate text-[10px] text-default-500">{person.username}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
