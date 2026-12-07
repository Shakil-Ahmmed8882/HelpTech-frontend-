import { Skeleton } from "@nextui-org/skeleton";

export default function DashboardCardSkeleton() {
  return (
    <div
      aria-label="Loading activity counts"
      className="grid grid-cols-1 gap-4 lg:grid-cols-3"
      role="status"
    >
      {[0, 1, 2].map((item) => (
        <Skeleton className="h-[154px] rounded-[20px]" key={item} />
      ))}
    </div>
  );
}
