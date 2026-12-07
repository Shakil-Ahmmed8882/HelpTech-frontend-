import { Skeleton } from "@nextui-org/skeleton";
import { ILoginHistory } from "@/src/types/history.type";
import { formatActivityDate } from "./ActivityFormatting";

function StatIcon({ actionType }: { actionType: "login" | "logout" }) {
  return actionType === "login" ? (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24"><path d="M10 4h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-8M4 12h10m0 0-4-4m4 4-4 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
  ) : (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24"><path d="M14 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8m-4-8h10m0 0-4-4m4 4-4 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>
  );
}

export default function ActivityStatCards({
  lastLogin,
  lastLogout,
  isUnavailable = false,
  isLoading = false,
}: {
  lastLogin: ILoginHistory | null;
  lastLogout: ILoginHistory | null;
  isUnavailable?: boolean;
  isLoading?: boolean;
}) {
  if (isLoading) {
    return (
      <>
        {Array.from({ length: 2 }, (_, index) => (
          <div aria-label="Activity summary loading" className="flex min-h-[174px] items-start gap-4 rounded-[20px] border border-default-200 bg-default-50 p-6 dark:border-white/10 dark:bg-[#18181b]" key={index} role="status">
            <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
            <div className="flex-1">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="mt-4 h-4 w-3/4 rounded" />
            </div>
          </div>
        ))}
      </>
    );
  }

  return (
    <>
      {([
        { actionType: "login", activity: lastLogin, label: "Last login", empty: "No login yet" },
        { actionType: "logout", activity: lastLogout, label: "Last logout", empty: "No logout yet" },
  ] as const).map(({ actionType, activity, label, empty }) => {
        const color = actionType === "login" ? "bg-green-500/15 text-green-400" : "bg-red-400/15 text-red-400";
        return (
          <section className="flex min-h-[174px] items-start gap-4 rounded-[20px] border border-default-200 bg-default-50 p-6 dark:border-white/10 dark:bg-[#18181b]" key={actionType}>
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${color}`}><StatIcon actionType={actionType} /></span>
            <div className="min-w-0 flex-1">
              <span className={`inline-flex items-center rounded-full border px-[11px] py-1 text-xs font-semibold ${actionType === "login" ? "border-green-500/30 bg-green-500/10 text-green-400" : "border-red-400/30 bg-red-400/10 text-red-400"}`}>
                {actionType}
              </span>
              <h3 className="mt-4 text-sm font-semibold text-default-400">{label}</h3>
              {activity ? (
                <p className="mt-1 truncate text-sm text-foreground" title={formatActivityDate(activity.createdAt)}>{formatActivityDate(activity.createdAt)}</p>
              ) : (
                <p className="mt-1 text-sm text-default-500">{isUnavailable ? "—" : empty}</p>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}
