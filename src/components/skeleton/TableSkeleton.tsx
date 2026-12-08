
import { Skeleton } from "@nextui-org/skeleton";
import styles from "@/src/styles/admin-dashboard.module.css";

const TableSkeleton = ({ variant = "default" }: { variant?: "default" | "my-posts" | "admin-users" }) => {
  if (variant === "admin-users") {
    return (
      <div className={styles.userColumns} aria-label="Loading users" role="status">
        {[6, 4].map((rowCount, columnIndex) => (
          <section
            className="min-w-0 rounded-[20px] border border-default-200 bg-default-50 p-[22px] dark:border-white/10 dark:bg-[#18181b]"
            key={columnIndex}
          >
            <div className="mb-3 flex items-center justify-between">
              <Skeleton className="h-6 w-[86px] rounded-full" />
              <Skeleton className="h-3 w-6 rounded-md" />
            </div>
            <div className={styles.usersLoadingRows}>
              {Array.from({ length: rowCount }, (_, rowIndex) => (
                <div className={styles.usersLoadingRow} key={rowIndex}>
                  <Skeleton className="h-[34px] w-[34px] shrink-0 rounded-full" />
                  <div className={styles.usersLoadingIdentity}>
                    <Skeleton className="mb-1.5 h-2.5 w-[55%] rounded-md" />
                    <Skeleton className="h-2 w-[70%] rounded-md" />
                  </div>
                  <Skeleton className="h-[34px] w-[34px] shrink-0 rounded-[10px]" />
                  <Skeleton className="h-[34px] w-[34px] shrink-0 rounded-[10px]" />
                </div>
              ))}
            </div>
          </section>
        ))}
        <span className="sr-only">Loading users</span>
      </div>
    );
  }

  if (variant === "my-posts") {
    return (
      <div aria-label="Loading posts" className="space-y-4" role="status">
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <div className="flex items-center gap-3.5 rounded-[18px] border border-default-200 bg-default-50 p-4 dark:border-white/10 dark:bg-[#18181b]" key={item}>
              <Skeleton className="h-[42px] w-[42px] shrink-0 rounded-xl" />
              <div className="w-full space-y-2">
                <Skeleton className="h-4 w-12 rounded-md" />
                <Skeleton className="h-3 w-20 rounded-md" />
              </div>
            </div>
          ))}
        </div>
        <div className="overflow-hidden rounded-[18px] border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]">
          {[0, 1, 2, 3, 4].map((item) => (
            <div className="flex items-center gap-4 border-b border-default-200 px-4 py-3 last:border-0 dark:border-white/10 md:px-5" key={item}>
              <Skeleton className="h-11 w-11 shrink-0 rounded-[10px]" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-3 w-3/5 rounded-md" />
                <Skeleton className="h-2.5 w-1/3 rounded-md" />
              </div>
              <Skeleton className="hidden h-5 w-20 rounded-full sm:block" />
              <Skeleton className="hidden h-5 w-16 rounded-full sm:block" />
              <Skeleton className="h-8 w-[76px] rounded-[10px]" />
            </div>
          ))}
        </div>
        <span className="sr-only">Loading your posts</span>
      </div>
    );
  }

  return (
    <div className="h-screen flex mt-20 gap-3 justify-center">
      <div>
        <div className="flex gap-3 mb-8 justify-center">
        <Skeleton className="h-8 w-[100px] rounded-lg" />
        <Skeleton className="h-8 w-[100px] rounded-lg" />
        <Skeleton className="h-8 w-[100px] rounded-lg" />
        <Skeleton className="h-8 w-[100px] rounded-lg" />

        </div>
        <div className="md:flex gap-3">
          <div className="flex gap-3">
            <Skeleton className="my-2 size-11  rounded-lg" />
            <Skeleton className="my-2 h-11 w-full md:w-[200px] rounded-lg" />
          </div>
          <div className="flex gap-3">
            <Skeleton className="my-2 size-11  rounded-lg" />
            <Skeleton className="my-2 h-11 w-full md:w-[200px] rounded-lg" />
          </div>
        </div>
        <div className="md:flex gap-3">
          <div className="flex gap-3">
            <Skeleton className="my-2 size-11  rounded-lg" />
            <Skeleton className="my-2 h-11 w-[200px] rounded-lg" />
          </div>
          <div className="flex gap-3">
            <Skeleton className="my-2 size-11  rounded-lg" />
            <Skeleton className="my-2 h-11 w-[200px] rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableSkeleton;
