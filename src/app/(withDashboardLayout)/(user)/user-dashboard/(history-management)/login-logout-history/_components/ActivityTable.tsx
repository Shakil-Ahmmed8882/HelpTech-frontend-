import { Skeleton } from "@nextui-org/skeleton";
import { ILoginHistory } from "@/src/types/history.type";
import { firstIpAddress, formatActivityDate } from "./ActivityFormatting";

function ClockIcon() {
  return <svg aria-hidden="true" className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" /><path d="M12 7v5l3 2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>;
}

function IpIcon() {
  return <svg aria-hidden="true" className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" /><path d="M3 12h18M12 3c3 3 3 15 0 18m0-18c-3 3-3 15 0 18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" /></svg>;
}

function DeviceIcon({ device }: { device: string }) {
  if (device.toLocaleLowerCase().includes("phone") || device.toLocaleLowerCase().includes("mobile")) {
    return <svg aria-hidden="true" className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24"><rect height="18" rx="3" stroke="currentColor" strokeWidth="2" width="11" x="6.5" y="3" /><path d="M11 18h2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" /></svg>;
  }
  return <svg aria-hidden="true" className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24"><rect height="12" rx="2" stroke="currentColor" strokeWidth="2" width="18" x="3" y="4" /><path d="M9 20h6m-3-4v4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>;
}

function MailIcon() {
  return <svg aria-hidden="true" className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24"><path d="M3 6h18v12H3zM3 7l9 7 9-7" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.7" /></svg>;
}

function ActionPill({ actionType }: { actionType: "login" | "logout" }) {
  const isLogin = actionType === "login";
  return (
    <span className={`inline-flex w-fit min-w-[92px] items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${isLogin ? "border-green-500/30 bg-green-500/10 text-green-400" : "border-red-400/30 bg-red-400/10 text-red-400"}`}>
      <svg aria-hidden="true" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24">
        {isLogin ? <path d="M10 4h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-8M4 12h10m0 0-4-4m4 4-4 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /> : <path d="M14 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8m-4-8h10m0 0-4-4m4 4-4 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />}
      </svg>
      {actionType}
    </span>
  );
}

function TableSkeleton() {
  return (
    <div aria-label="Loading sign-in activity" className="overflow-x-auto rounded-[20px] border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]" role="status">
      <div className="hidden h-11 min-w-[680px] grid-cols-[1.1fr_1.6fr_1.3fr_1.3fr_1.4fr] items-center gap-4 border-b border-default-200 px-5 dark:border-white/10 sm:grid lg:min-w-0 lg:grid-cols-[1.1fr_1.6fr_1.2fr_1.3fr_1.3fr_1.4fr]">
        {Array.from({ length: 6 }, (_, index) => <Skeleton className={`h-2.5 w-16 rounded ${index === 2 ? "hidden lg:block" : ""}`} key={index} />)}
      </div>
      {Array.from({ length: 6 }, (_, index) => (
        <div className="grid gap-3 border-b border-default-200 px-5 py-4 last:border-0 dark:border-white/10 sm:h-[58px] sm:min-w-[680px] sm:grid-cols-[1.1fr_1.6fr_1.3fr_1.3fr_1.4fr] sm:items-center sm:gap-4 lg:min-w-0 lg:grid-cols-[1.1fr_1.6fr_1.2fr_1.3fr_1.3fr_1.4fr]" key={index}>
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-3 w-full rounded" />
          <Skeleton className="hidden h-3 w-3/4 rounded lg:block" />
          <Skeleton className="h-3 w-3/4 rounded" />
          <Skeleton className="h-3 w-3/4 rounded" />
          <Skeleton className="h-3 w-3/4 rounded" />
        </div>
      ))}
    </div>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-[18px] border border-danger/30 bg-danger/5 p-5 text-danger sm:flex-row sm:items-center" role="alert">
      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-danger/10 font-bold">!</span>
      <p className="flex-1 text-sm">Sign-in activity could not be loaded.</p>
      <button className="rounded-full bg-danger px-4 py-2 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger" onClick={onRetry} type="button">Retry</button>
    </div>
  );
}

function NoMatches({ onClear }: { onClear: () => void }) {
  return (
    <div className="grid min-h-[190px] justify-items-center content-center rounded-[20px] border border-default-200 bg-default-50 p-6 text-center dark:border-white/10 dark:bg-[#18181b]">
      <h2 className="text-base font-semibold">No activity matches your search</h2>
      <button className="mt-3 text-sm font-semibold text-primaryColor underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor" onClick={onClear} type="button">Clear</button>
    </div>
  );
}

function MobileActivityCard({ activity }: { activity: ILoginHistory }) {
  const date = formatActivityDate(activity.createdAt);
  const ip = firstIpAddress(activity.ip);
  const device = activity.device || "Unknown";
  return (
    <article className="grid gap-3 border-b border-white/10 p-4 last:border-0">
      <div className="flex items-center justify-between gap-3">
        <ActionPill actionType={activity.actionType} />
        <span className="flex items-center gap-2 text-xs text-default-400" title={date}><ClockIcon />{date}</span>
      </div>
      <div className="grid gap-2 text-xs text-default-400">
        <span className="flex items-center gap-2" title={activity.ip}><IpIcon />{ip}</span>
        <span className="flex items-center gap-2" title={device}><DeviceIcon device={device} />{device}</span>
      </div>
    </article>
  );
}

export default function ActivityTable({
  activities,
  hasSearch,
  isError,
  isLoading,
  onClearSearch,
  onPageChange,
  onPageSizeChange,
  onRetry,
  page,
  pageCount,
  pageSize,
  total,
}: {
  activities: ILoginHistory[];
  hasSearch: boolean;
  isError: boolean;
  isLoading: boolean;
  onClearSearch: () => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onRetry: () => void;
  page: number;
  pageCount: number;
  pageSize: number;
  total: number;
}) {
  if (isLoading) return <TableSkeleton />;
  if (isError) return <ErrorState onRetry={onRetry} />;
  if (activities.length === 0 && hasSearch) return <NoMatches onClear={onClearSearch} />;

  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  return (
    <section aria-label="Sign-in activity" className="overflow-hidden rounded-[20px] border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]">
      <div className="hidden overflow-x-auto sm:block">
        <div className="grid h-11 min-w-[680px] grid-cols-[1.1fr_1.6fr_1.3fr_1.3fr_1.4fr] items-center gap-4 border-b border-default-200 px-5 text-[11px] font-semibold uppercase tracking-[.08em] text-default-500 dark:border-white/10 lg:min-w-0 lg:grid-cols-[1.1fr_1.6fr_1.2fr_1.3fr_1.3fr_1.4fr]">
          <span>Action Type</span><span>Email</span><span className="hidden lg:block">Name</span><span>IP Address</span><span>Device</span><span>Date</span>
        </div>
        {activities.map((activity) => {
          const date = formatActivityDate(activity.createdAt);
          const ip = firstIpAddress(activity.ip);
          const device = activity.device || "Unknown";
          return (
            <div className="grid min-h-[58px] min-w-[680px] grid-cols-[1.1fr_1.6fr_1.3fr_1.3fr_1.4fr] items-center gap-4 border-b border-default-200 px-5 py-3 text-xs text-default-400 transition-colors duration-150 last:border-0 hover:bg-default-100 dark:border-white/10 dark:hover:bg-white/[.035] lg:min-w-0 lg:grid-cols-[1.1fr_1.6fr_1.2fr_1.3fr_1.3fr_1.4fr]" key={activity._id}>
              <ActionPill actionType={activity.actionType} />
              <span className="flex min-w-0 items-center gap-2 truncate" title={activity.email}><MailIcon />{activity.email || "—"}</span>
              <span className="hidden min-w-0 truncate text-foreground lg:block" title={activity.name}>{activity.name || "—"}</span>
              <span className="flex min-w-0 items-center gap-2 truncate" title={activity.ip}><IpIcon />{ip}</span>
              <span className="flex min-w-0 items-center gap-2 truncate" title={device}><DeviceIcon device={device} />{device}</span>
              <span className="flex min-w-0 items-center gap-2 truncate" title={date}><ClockIcon />{date}</span>
            </div>
          );
        })}
      </div>

      <div className="sm:hidden">
        {activities.map((activity) => <MobileActivityCard activity={activity} key={activity._id} />)}
      </div>

      {total > 0 && (
        <div className="flex flex-col gap-3 border-t border-default-200 px-4 py-4 text-xs text-default-500 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <span>{start}–{end} of {total}</span>
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2">
              Rows per page
              <select aria-label="Rows per page" className="rounded-lg border border-default-200 bg-default-100 px-2 py-1.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor dark:border-white/10 dark:bg-[#27272a]" onChange={(event) => onPageSizeChange(Number(event.target.value))} value={pageSize}>
                {[10, 25, 50].map((size) => <option key={size} value={size}>{size}</option>)}
              </select>
            </label>
            <span aria-live="polite">Page {page} of {pageCount}</span>
            <button aria-label="Previous page" className="rounded-lg border border-default-200 px-3 py-1.5 text-foreground transition-colors hover:bg-default-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:hover:bg-white/5" disabled={page <= 1} onClick={() => onPageChange(page - 1)} type="button">Previous</button>
            <button aria-label="Next page" className="rounded-lg border border-default-200 px-3 py-1.5 text-foreground transition-colors hover:bg-default-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:hover:bg-white/5" disabled={page >= pageCount} onClick={() => onPageChange(page + 1)} type="button">Next</button>
          </div>
        </div>
      )}
    </section>
  );
}
