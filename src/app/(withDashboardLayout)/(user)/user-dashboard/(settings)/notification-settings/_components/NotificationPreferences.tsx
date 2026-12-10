"use client";

import { useEffect, useMemo, useState } from "react";
import { Skeleton } from "@nextui-org/skeleton";
import { useRouter } from "next/navigation";
import { useUser } from "@/src/context/user.provider";
import type { INotificationPreferences } from "@/src/types";
import {
  useGetNotificationPreferences,
  useUpdateNotificationPreferences,
} from "@/src/hooks/notification-preferences.hook";

type PreferenceKey = keyof INotificationPreferences;

const DEFAULT_PREFERENCES: INotificationPreferences = {
  newFollower: true,
  commentOnPost: true,
  votesOnPost: true,
  newPremiumPost: true,
  paymentReceipts: true,
  securityAlerts: true,
};

const preferenceGroups: {
  title: string;
  rows: { key: PreferenceKey; title: string; description: string; icon: "follower" | "comment" | "vote" | "premium" | "payment" | "security" }[];
}[] = [
  {
    title: "Activity",
    rows: [
      { key: "newFollower", title: "New follower", description: "When someone starts following you", icon: "follower" },
      { key: "commentOnPost", title: "Comment on my post", description: "When someone comments on one of your posts", icon: "comment" },
      { key: "votesOnPost", title: "Votes on my post", description: "When your post gets an upvote or downvote", icon: "vote" },
    ],
  },
  {
    title: "Content",
    rows: [
      { key: "newPremiumPost", title: "New premium post", description: "When a new premium post is published", icon: "premium" },
    ],
  },
  {
    title: "Account",
    rows: [
      { key: "paymentReceipts", title: "Payment receipts", description: "A receipt for each premium payment", icon: "payment" },
      { key: "securityAlerts", title: "Security and login alerts", description: "New sign-ins and password changes", icon: "security" },
    ],
  },
];

function normalizePreferences(value?: Partial<INotificationPreferences> | null): INotificationPreferences {
  return {
    newFollower: value?.newFollower ?? true,
    commentOnPost: value?.commentOnPost ?? true,
    votesOnPost: value?.votesOnPost ?? true,
    newPremiumPost: value?.newPremiumPost ?? true,
    paymentReceipts: value?.paymentReceipts ?? true,
    securityAlerts: value?.securityAlerts ?? true,
  };
}

function PreferenceIcon({ icon }: { icon: (typeof preferenceGroups)[number]["rows"][number]["icon"] }) {
  if (icon === "follower") {
    return <svg aria-hidden="true" className="h-[21px] w-[21px]" fill="currentColor" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5" /><path d="M2 20c0-4 3-6 7-6s7 2 7 6z" /><circle cx="17.5" cy="9" r="2.5" /><path d="M18 14c3 0 4.5 1.8 4.5 4.5V20H18z" /></svg>;
  }
  if (icon === "comment") {
    return <svg aria-hidden="true" className="h-[21px] w-[21px]" fill="currentColor" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" /></svg>;
  }
  if (icon === "vote") {
    return <svg aria-hidden="true" className="h-[21px] w-[21px]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 5l7 8h-4v6H9v-6H5z" /></svg>;
  }
  if (icon === "premium") {
    return <svg aria-hidden="true" className="h-[21px] w-[21px]" fill="currentColor" viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg>;
  }
  if (icon === "payment") {
    return <svg aria-hidden="true" className="h-[21px] w-[21px]" fill="none" viewBox="0 0 24 24"><rect height="13" rx="2.5" stroke="currentColor" strokeWidth="2" width="18" x="3" y="6" /><path d="M3 10.5h18" stroke="currentColor" strokeWidth="2" /></svg>;
  }
  return <svg aria-hidden="true" className="h-[21px] w-[21px]" fill="currentColor" viewBox="0 0 24 24"><path d="m12 3 8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /></svg>;
}

function LockIcon() {
  return <svg aria-hidden="true" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24"><rect height="10" rx="2" stroke="currentColor" strokeWidth="2" width="14" x="5" y="10" /><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /></svg>;
}

function PreferenceSkeleton() {
  return (
    <div aria-label="Loading notification preferences" className="grid grid-cols-1 gap-[18px] lg:grid-cols-2" role="status">
      <section className="rounded-[22px] border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]">
        <Skeleton className="mx-6 mt-6 h-3 w-20 rounded" />
        {Array.from({ length: 3 }, (_, index) => (
          <div className="flex min-h-[112px] items-center gap-4 border-b border-default-200 px-6 last:border-0 dark:border-white/10" key={index}>
            <Skeleton className="h-11 w-11 shrink-0 rounded-[14px]" />
            <div className="grid flex-1 gap-2"><Skeleton className="h-3 w-36 rounded" /><Skeleton className="h-3 w-52 max-w-full rounded" /></div>
            <Skeleton className="h-[26px] w-11 shrink-0 rounded-full" />
          </div>
        ))}
      </section>
      <div className="grid gap-[18px]">
        {[1, 2].map((group) => (
          <section className="rounded-[22px] border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]" key={group}>
            <Skeleton className="mx-6 mt-6 h-3 w-20 rounded" />
            {Array.from({ length: group === 1 ? 1 : 2 }, (_, index) => (
              <div className="flex min-h-[112px] items-center gap-4 border-b border-default-200 px-6 last:border-0 dark:border-white/10" key={index}>
                <Skeleton className="h-11 w-11 shrink-0 rounded-[14px]" />
                <div className="grid flex-1 gap-2"><Skeleton className="h-3 w-36 rounded" /><Skeleton className="h-3 w-52 max-w-full rounded" /></div>
                <Skeleton className="h-[26px] w-11 shrink-0 rounded-full" />
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

function LoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-[18px] border border-danger/30 bg-danger/5 p-5 text-danger sm:flex-row sm:items-center" role="alert">
      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-danger/10 font-bold">!</span>
      <p className="flex-1 text-sm">Notification preferences could not be loaded.</p>
      <button className="rounded-full bg-danger px-4 py-2 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger" onClick={onRetry} type="button">Retry</button>
    </div>
  );
}

function PreferenceSwitch({
  checked,
  disabled,
  gold = false,
  label,
  onChange,
}: {
  checked: boolean;
  disabled: boolean;
  gold?: boolean;
  label: string;
  onChange: () => void;
}) {
  return (
    <button
      aria-checked={checked}
      aria-label={label}
      className={`relative h-[26px] w-11 shrink-0 rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-default-50 dark:focus-visible:ring-offset-[#18181b] disabled:cursor-not-allowed disabled:opacity-70 ${checked ? (gold ? "bg-amber-400" : "bg-primaryColor") : "bg-default-300 dark:bg-zinc-700"}`}
      disabled={disabled}
      onClick={onChange}
      role="switch"
      type="button"
    >
      <span className={`absolute left-0 top-[3px] h-5 w-5 rounded-full bg-white transition-transform duration-150 ${checked ? "translate-x-[21px]" : "translate-x-[3px]"}`} />
    </button>
  );
}

export default function NotificationPreferences() {
  const { user, isLoading: isUserLoading } = useUser();
  const router = useRouter();
  const userId = user?._id;
  const preferencesQuery = useGetNotificationPreferences(userId);
  const updatePreferences = useUpdateNotificationPreferences();
  const [preferences, setPreferences] = useState<INotificationPreferences>(DEFAULT_PREFERENCES);
  const [savedPreferences, setSavedPreferences] = useState<INotificationPreferences>(DEFAULT_PREFERENCES);

  useEffect(() => {
    if (!isUserLoading && !user) router.replace("/login");
  }, [isUserLoading, router, user]);

  useEffect(() => {
    if (!preferencesQuery.data) return;
    const loaded = normalizePreferences(preferencesQuery.data.notificationPreferences);
    setPreferences(loaded);
    setSavedPreferences(loaded);
  }, [preferencesQuery.data]);

  const isPremiumUser = Boolean(preferencesQuery.data?.isPremiumUser ?? user?.isPremiumUser);
  const isDirty = useMemo(
    () => Object.keys(DEFAULT_PREFERENCES).some((key) => preferences[key as PreferenceKey] !== savedPreferences[key as PreferenceKey]),
    [preferences, savedPreferences],
  );
  const isLoading = isUserLoading || preferencesQuery.isLoading || !userId;

  const togglePreference = (key: PreferenceKey) => {
    setPreferences((current) => ({ ...current, [key]: !current[key] }));
  };

  const savePreferences = async () => {
    if (!userId || !isDirty || updatePreferences.isPending) return;
    try {
      await updatePreferences.mutateAsync({ userId, preferences });
      setSavedPreferences(preferences);
    } catch {
      // The mutation reports the server error; keep the user's edited values for retry.
    }
  };

  if (isLoading) return <PreferenceSkeleton />;
  if (preferencesQuery.isError) return <LoadError onRetry={() => void preferencesQuery.refetch()} />;

  return (
    <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-2">
      <section className="overflow-hidden rounded-[22px] border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]">
        <h2 className="px-6 pb-1 pt-6 text-xs font-bold uppercase tracking-[.1em] text-default-500">Activity</h2>
        {preferenceGroups[0].rows.map((row) => (
          <PreferenceRow
            checked={preferences[row.key]}
            disabled={updatePreferences.isPending}
            icon={row.icon}
            key={row.key}
            label={row.title}
            onChange={() => togglePreference(row.key)}
            premium={false}
            description={row.description}
          />
        ))}
      </section>

      <div className="grid gap-[18px]">
        {preferenceGroups.slice(1).map((group) => (
          <section className="overflow-hidden rounded-[22px] border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]" key={group.title}>
            <h2 className="px-6 pb-1 pt-6 text-xs font-bold uppercase tracking-[.1em] text-default-500">{group.title}</h2>
            {group.rows.map((row) => {
              const isPremiumCategory = row.key === "newPremiumPost";
              const premiumLocked = isPremiumCategory && !isPremiumUser;
              return (
                <PreferenceRow
                  checked={preferences[row.key]}
                  disabled={updatePreferences.isPending || premiumLocked}
                  description={row.description}
                  icon={row.icon}
                  key={row.key}
                  label={row.title}
                  onChange={() => togglePreference(row.key)}
                  premium={isPremiumCategory}
                  premiumLocked={premiumLocked}
                />
              );
            })}
          </section>
        ))}
      </div>

      <div className="sticky bottom-0 z-10 -mx-4 mt-1 border-t border-default-200 bg-background/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0 lg:col-span-2 dark:border-white/10">
        <div className="flex items-center justify-end gap-3">
          {isDirty && <p className="mr-auto text-xs text-default-500 sm:mr-0">Unsaved changes</p>}
          <button
            className="rounded-xl border border-default-200 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-default-100 dark:border-white/10 dark:hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor"
            disabled={!isDirty || updatePreferences.isPending}
            onClick={() => setPreferences(savedPreferences)}
            type="button"
          >
            Reset
          </button>
          <button
            aria-busy={updatePreferences.isPending}
            className="inline-flex min-w-[194px] items-center justify-center gap-2 rounded-xl bg-primaryColor px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primaryColor/90 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            disabled={!isDirty || updatePreferences.isPending}
            onClick={() => void savePreferences()}
            type="button"
          >
            {updatePreferences.isPending && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />}
            Save preferences
          </button>
        </div>
      </div>
    </div>
  );
}

function PreferenceRow({
  checked,
  description,
  disabled,
  icon,
  label,
  onChange,
  premium,
  premiumLocked = false,
}: {
  checked: boolean;
  description: string;
  disabled: boolean;
  icon: (typeof preferenceGroups)[number]["rows"][number]["icon"];
  label: string;
  onChange: () => void;
  premium: boolean;
  premiumLocked?: boolean;
}) {
  return (
    <div className="flex min-h-[112px] items-center gap-4 border-b border-default-200 px-6 py-5 last:border-0 sm:gap-4 sm:py-[30px] dark:border-white/10">
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-[14px] ${premium ? "bg-amber-400/15 text-amber-400" : "bg-primaryColor/15 text-primaryColor"}`}><PreferenceIcon icon={icon} /></span>
      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold text-foreground">{label}</h3>
        <p className="mt-0.5 text-[13px] text-default-400">{description}</p>
        {premiumLocked && <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-amber-400"><LockIcon />Premium only</span>}
      </div>
      <PreferenceSwitch checked={checked} disabled={disabled} gold={premium} label={label} onChange={onChange} />
    </div>
  );
}
