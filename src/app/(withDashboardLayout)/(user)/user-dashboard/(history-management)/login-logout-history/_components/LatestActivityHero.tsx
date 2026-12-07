import { Skeleton } from "@nextui-org/skeleton";
import { ILoginHistory } from "@/src/types/history.type";
import { firstIpAddress, formatActivityDate } from "./ActivityFormatting";

function ActivityArrow({ actionType }: { actionType: "login" | "logout" }) {
  return actionType === "login" ? (
    <svg aria-hidden="true" className="h-9 w-9" fill="none" viewBox="0 0 24 24">
      <path d="M10 4h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-8M4 12h10m0 0-4-4m4 4-4 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  ) : (
    <svg aria-hidden="true" className="h-9 w-9" fill="none" viewBox="0 0 24 24">
      <path d="M14 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8m-4-8h10m0 0-4-4m4 4-4 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

function DetailIcon({ kind }: { kind: "time" | "ip" | "device" }) {
  if (kind === "time") {
    return <svg aria-hidden="true" className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" /><path d="M12 7v5l3 2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>;
  }
  if (kind === "ip") {
    return <svg aria-hidden="true" className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" /><path d="M3 12h18M12 3c3 3 3 15 0 18m0-18c-3 3-3 15 0 18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" /></svg>;
  }
  return <svg aria-hidden="true" className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24"><rect height="11" rx="2" stroke="currentColor" strokeWidth="2" width="14" x="5" y="5" /><path d="M2.5 19h19" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /></svg>;
}

export default function LatestActivityHero({
  activity,
  isLoading = false,
}: {
  activity: ILoginHistory | null;
  isLoading?: boolean;
}) {
  if (isLoading) {
    return (
      <section aria-label="Latest activity loading" className="flex min-h-[174px] items-center gap-6 rounded-[22px] border border-default-200 bg-default-50 p-7 dark:border-white/10 dark:bg-[#18181b] sm:p-8" role="status">
        <Skeleton className="h-[76px] w-[76px] shrink-0 rounded-full" />
        <div className="min-w-0 flex-1">
          <Skeleton className="h-7 w-20 rounded-full" />
          <Skeleton className="mb-5 mt-4 h-5 w-1/2 rounded-md" />
          <div className="grid gap-4 sm:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => <Skeleton className="h-8 rounded-md" key={index} />)}
          </div>
        </div>
      </section>
    );
  }

  if (!activity) {
    return (
      <section aria-label="Latest activity" className="flex min-h-[174px] items-center gap-5 rounded-[22px] border border-default-200 bg-default-50 p-6 dark:border-white/10 dark:bg-[#18181b] sm:gap-[22px] sm:p-[30px]">
        <span aria-hidden="true" className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-default-100 text-default-500 sm:h-[76px] sm:w-[76px]">
          <DetailIcon kind="time" />
        </span>
        <div className="min-w-0 flex-1">
          <span className="inline-flex rounded-full border border-white/10 px-[11px] py-1 text-xs font-semibold text-default-500">—</span>
          <div className="mb-4 mt-3 h-5 text-lg font-bold text-default-500">—</div>
          <div className="grid gap-4 sm:grid-cols-3">
            {(["Date", "IP Address", "Device"] as const).map((label) => (
              <div className="min-w-0" key={label}>
                <span className="text-[10px] font-semibold uppercase tracking-[.08em] text-default-500">{label}</span>
                <span className="mt-1 flex items-center gap-2 text-xs text-default-500"><span aria-hidden="true">—</span></span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  const isLogin = activity.actionType === "login";
  const actionStyle = isLogin ? "bg-green-500/15 text-green-400" : "bg-red-400/15 text-red-400";
  const identity = activity.name || activity.email || "—";

  return (
    <section className="flex min-w-0 items-center gap-5 rounded-[22px] border border-default-200 bg-default-50 bg-[linear-gradient(120deg,rgba(34,197,94,.16),rgba(35,157,223,.16)_60%,rgba(124,58,237,.16))] p-6 dark:border-white/10 dark:bg-[#18181b] sm:gap-[22px] sm:p-[30px]">
      <span className={`grid h-16 w-16 shrink-0 place-items-center rounded-full sm:h-[76px] sm:w-[76px] ${actionStyle}`}>
        <ActivityArrow actionType={activity.actionType} />
      </span>
      <div className="min-w-0 flex-1">
        <span className={`inline-flex items-center rounded-full border px-[11px] py-1 text-xs font-semibold ${isLogin ? "border-green-500/30 bg-green-500/10 text-green-400" : "border-red-400/30 bg-red-400/10 text-red-400"}`}>
          {activity.actionType}
        </span>
        <h2 className="mb-4 mt-3 truncate text-lg font-bold text-foreground">{identity}</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="min-w-0">
            <span className="text-[10px] font-semibold uppercase tracking-[.08em] text-default-500">Date</span>
            <span className="mt-1 flex min-w-0 items-center gap-2 truncate text-xs text-default-400" title={formatActivityDate(activity.createdAt)}>
              <DetailIcon kind="time" />{formatActivityDate(activity.createdAt)}
            </span>
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-semibold uppercase tracking-[.08em] text-default-500">IP Address</span>
            <span className="mt-1 flex min-w-0 items-center gap-2 truncate text-xs text-default-400" title={activity.ip}>
              <DetailIcon kind="ip" />{firstIpAddress(activity.ip)}
            </span>
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-semibold uppercase tracking-[.08em] text-default-500">Device</span>
            <span className="mt-1 flex min-w-0 items-center gap-2 truncate text-xs text-default-400" title={activity.device}>
              <DetailIcon kind="device" />{activity.device || "Unknown"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
