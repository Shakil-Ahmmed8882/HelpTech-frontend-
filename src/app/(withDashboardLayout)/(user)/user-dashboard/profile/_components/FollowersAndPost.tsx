import { Skeleton } from "@nextui-org/skeleton";
import { useGetDBStoredUser } from "@/src/hooks/user.hook";

const FollowersAndPost = ({ id }: { id: string }) => {
  const { data, isLoading, isError, refetch } = useGetDBStoredUser(id);
  const profile = data?.data;
  const stats = [
    { label: "Posts", value: profile?.posts },
    { label: "Followers", value: profile?.followers },
    { label: "Following", value: profile?.followings },
  ];

  return (
    <div>
      <div aria-label="Profile statistics" className="grid grid-cols-3 gap-2" role="group">
        {stats.map((stat) => (
          <div className="min-w-0 rounded-[14px] border border-default-200 bg-default-50 px-2 py-3 text-center dark:border-white/10 dark:bg-[#18181b]" key={stat.label}>
            {isLoading ? (
              <Skeleton className="mx-auto mb-1 h-4 w-8 rounded-md" />
            ) : (
              <strong className={`block text-base font-bold tabular-nums ${isError ? "text-default-500" : "text-foreground"}`}>
                {isError ? "—" : (stat.value ?? 0).toLocaleString()}
              </strong>
            )}
            <span className="block truncate text-[10px] text-default-500 sm:text-[11px]">{stat.label}</span>
          </div>
        ))}
      </div>
      {isError && (
        <button className="mt-2 text-xs font-medium text-danger underline underline-offset-2" onClick={() => void refetch()} type="button">
          Retry counts
        </button>
      )}
    </div>
  );
};

export default FollowersAndPost;
