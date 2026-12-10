"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Skeleton } from "@nextui-org/skeleton";
import { useUser } from "@/src/context/user.provider";
import { useGetDBStoredUser, useUpdatePrivacySettings } from "@/src/hooks/user.hook";
import type { IPrivacySettings, IUser } from "@/src/types";

const DEFAULT_PRIVACY: IPrivacySettings = {
  showEmail: false,
  showFollowers: false,
  profilePublic: false,
};

const settings: {
  key: keyof IPrivacySettings;
  title: string;
  description: string;
  icon: "globe" | "mail" | "people";
  id: string;
}[] = [
  {
    key: "profilePublic",
    title: "Profile visibility",
    description: "Let signed-in HelpTech members view your profile.",
    icon: "globe",
    id: "privacy-profile-public",
  },
  {
    key: "showEmail",
    title: "Show email",
    description: "Let other members see your email on your profile.",
    icon: "mail",
    id: "privacy-show-email",
  },
  {
    key: "showFollowers",
    title: "Show follower counts",
    description: "Show your follower and following counts on your profile.",
    icon: "people",
    id: "privacy-show-followers",
  },
];

function normalizePrivacy(value?: Partial<IPrivacySettings> | null): IPrivacySettings {
  return {
    showEmail: value?.showEmail ?? false,
    showFollowers: value?.showFollowers ?? false,
    profilePublic: value?.profilePublic ?? false,
  };
}

function equalPrivacy(left: IPrivacySettings, right: IPrivacySettings) {
  return settings.every(({ key }) => left[key] === right[key]);
}

function PrivacyIcon({ icon }: { icon: (typeof settings)[number]["icon"] }) {
  if (icon === "globe") {
    return <svg aria-hidden="true" className="h-[21px] w-[21px]" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" /><path d="M3.5 12h17M12 3c2.2 2.4 3.3 5.4 3.3 9S14.2 18.6 12 21c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z" stroke="currentColor" strokeWidth="1.5" /></svg>;
  }
  if (icon === "mail") {
    return <svg aria-hidden="true" className="h-[21px] w-[21px]" fill="none" viewBox="0 0 24 24"><rect height="14" rx="2" stroke="currentColor" strokeWidth="1.8" width="18" x="3" y="5" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" /></svg>;
  }
  return <svg aria-hidden="true" className="h-[21px] w-[21px]" fill="none" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.8" /><path d="M2 20c0-3.8 2.9-6 7-6s7 2.2 7 6M16 5.2a3.2 3.2 0 0 1 0 6.2M18 14c2.5.5 4 2.2 4 4.8" stroke="currentColor" strokeWidth="1.8" /></svg>;
}

function ShieldIcon({ className = "h-5 w-5" }: { className?: string }) {
  return <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24"><path d="M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" /><path d="m9 12 2 2 4-4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" /></svg>;
}

function Switch({
  checked,
  disabled,
  label,
  onChange,
  describedBy,
}: {
  checked: boolean;
  disabled: boolean;
  label: string;
  describedBy: string;
  onChange: () => void;
}) {
  return (
    <button
      aria-checked={checked}
      aria-describedby={describedBy}
      aria-label={label}
      className={`relative h-[27px] w-[46px] shrink-0 rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-default-50 dark:focus-visible:ring-offset-[#18181b] disabled:cursor-not-allowed disabled:opacity-60 ${checked ? "bg-primaryColor" : "bg-default-300 dark:bg-zinc-700"}`}
      disabled={disabled}
      onClick={onChange}
      role="switch"
      type="button"
    >
      <span className={`absolute left-[3px] top-[3px] h-[21px] w-[21px] rounded-full bg-white transition-transform duration-150 ${checked ? "translate-x-[19px]" : "translate-x-0"}`} />
    </button>
  );
}

function ControlRow({
  setting,
  checked,
  disabled,
  onChange,
}: {
  setting: (typeof settings)[number];
  checked: boolean;
  disabled: boolean;
  onChange: () => void;
}) {
  return (
    <div className="flex min-h-[108px] items-center gap-4 border-b border-default-200 px-6 py-5 last:border-0 dark:border-white/10 max-sm:min-h-[94px] max-sm:gap-3 max-sm:px-4">
      <span className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-[14px] bg-primaryColor/15 text-primaryColor max-sm:h-10 max-sm:w-10 max-sm:rounded-xl">
        <PrivacyIcon icon={setting.icon} />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold text-foreground max-sm:text-sm">{setting.title}</h3>
        <p className="mt-1 text-[13px] leading-[1.45] text-default-400 max-sm:text-xs" id={`${setting.id}-description`}>{setting.description}</p>
      </div>
      <Switch
        checked={checked}
        describedBy={`${setting.id}-description`}
        disabled={disabled}
        label={setting.title}
        onChange={onChange}
      />
    </div>
  );
}

function PrivacySkeleton() {
  return (
    <div aria-label="Loading privacy settings" className="grid w-full max-w-[1020px] gap-[18px]" role="status">
      <Skeleton className="h-[126px] rounded-[22px]" />
      <div className="grid grid-cols-1 items-start gap-[18px] lg:grid-cols-[minmax(0,1fr)_270px]">
        <section className="overflow-hidden rounded-[20px] border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]">
          <Skeleton className="mx-6 mt-6 h-3 w-32 rounded" />
          {[0, 1, 2].map((item) => (
            <div className="flex min-h-[108px] items-center gap-4 border-b border-default-200 px-6 last:border-0 dark:border-white/10" key={item}>
              <Skeleton className="h-[46px] w-[46px] shrink-0 rounded-[14px]" />
              <div className="grid flex-1 gap-2"><Skeleton className="h-3 w-36 rounded" /><Skeleton className="h-3 w-64 max-w-full rounded" /></div>
              <Skeleton className="h-[27px] w-[46px] shrink-0 rounded-full" />
            </div>
          ))}
        </section>
        <section className="rounded-[20px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b]">
          <Skeleton className="h-10 w-40 rounded-xl" />
          <Skeleton className="mt-5 h-12 w-full rounded-xl" />
          <Skeleton className="mt-4 h-3 w-28 rounded" />
          <Skeleton className="mt-5 h-3 w-full rounded" />
          <Skeleton className="mt-4 h-3 w-full rounded" />
          <Skeleton className="mt-4 h-3 w-full rounded" />
        </section>
      </div>
      <div className="flex justify-end gap-3"><Skeleton className="h-11 w-24 rounded-xl" /><Skeleton className="h-11 w-40 rounded-xl" /></div>
    </div>
  );
}

function LoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-[18px] border border-danger/30 bg-danger/5 p-5 text-danger sm:flex-row sm:items-center" role="alert">
      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-danger/10 font-bold">!</span>
      <p className="flex-1 text-sm">Privacy settings could not be loaded.</p>
      <button className="rounded-full bg-danger px-4 py-2 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger" onClick={onRetry} type="button">Try again</button>
    </div>
  );
}

function ProfilePreview({
  privacy,
  profile,
  user,
}: {
  privacy: IPrivacySettings;
  profile?: Partial<IUser>;
  user: IUser;
}) {
  const [imageError, setImageError] = useState(false);
  const username = profile?.username ?? user.username;
  const profilePhoto = profile?.profilePhoto ?? user.profilePhoto;

  useEffect(() => setImageError(false), [profilePhoto]);

  const profileVisibility = privacy.profilePublic ? "Public" : "Private";
  const emailVisibility = privacy.profilePublic && privacy.showEmail ? "Visible" : "Hidden";
  const followersVisibility = privacy.profilePublic && privacy.showFollowers ? "Visible" : "Hidden";

  return (
    <aside className="rounded-[20px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b]" aria-label="Profile visibility preview">
      <div className="flex items-center gap-3 border-b border-default-200 pb-4 dark:border-white/10">
        <span className="grid h-[38px] w-[38px] place-items-center rounded-xl bg-primaryColor/15 text-primaryColor"><ShieldIcon /></span>
        <div><h2 className="text-sm font-semibold">Your profile</h2><p className="mt-0.5 text-[11px] text-default-500">Visibility preview</p></div>
      </div>
      <div className="flex items-center gap-3 py-5">
        <span className="relative grid h-[50px] w-[50px] shrink-0 place-items-center overflow-hidden rounded-full border-[3px] border-background bg-gradient-to-br from-primaryColor to-violet-600 text-white">
          {profilePhoto && !imageError ? <Image alt="" className="object-cover" fill sizes="50px" src={profilePhoto} unoptimized onError={() => setImageError(true)} /> : <span aria-hidden="true" className="text-lg font-semibold">{username?.trim().charAt(0).toUpperCase() || "?"}</span>}
        </span>
        <div className="min-w-0"><p className="truncate text-sm font-semibold">{username || "Your profile"}</p><p className="mt-1 truncate text-[11px] text-default-500">@{username || "username"}</p></div>
      </div>
      <dl className="divide-y divide-default-200 text-xs dark:divide-white/10">
        <div className="flex items-center justify-between gap-3 py-3"><dt className="text-default-500">Profile</dt><dd className="font-semibold text-foreground">{profileVisibility}</dd></div>
        <div className="flex items-center justify-between gap-3 py-3"><dt className="text-default-500">Email</dt><dd className="font-semibold text-foreground">{emailVisibility}</dd></div>
        <div className="flex items-center justify-between gap-3 pt-3"><dt className="text-default-500">Follower counts</dt><dd className="font-semibold text-foreground">{followersVisibility}</dd></div>
      </dl>
    </aside>
  );
}

export default function PrivacySettings() {
  const { user, isLoading: isUserLoading } = useUser();
  const router = useRouter();
  const userId = user?._id;
  const profileQuery = useGetDBStoredUser(userId);
  const updatePrivacy = useUpdatePrivacySettings();
  const [privacy, setPrivacy] = useState<IPrivacySettings>(DEFAULT_PRIVACY);
  const [savedPrivacy, setSavedPrivacy] = useState<IPrivacySettings>(DEFAULT_PRIVACY);

  useEffect(() => {
    if (!isUserLoading && !user) router.replace("/login");
  }, [isUserLoading, router, user]);

  useEffect(() => {
    const loadedPrivacy = profileQuery.data?.data?.privacy;
    if (!profileQuery.data?.data) return;
    const normalized = normalizePrivacy(loadedPrivacy);
    setPrivacy(normalized);
    setSavedPrivacy(normalized);
  }, [profileQuery.data]);

  const profile = profileQuery.data?.data as Partial<IUser> | undefined;
  const isLoading = isUserLoading || !userId || profileQuery.isLoading;
  const isDirty = useMemo(() => !equalPrivacy(privacy, savedPrivacy), [privacy, savedPrivacy]);

  if (isLoading) return <PrivacySkeleton />;
  if (profileQuery.isError || !profile) return <LoadError onRetry={() => void profileQuery.refetch()} />;

  const toggleSetting = (key: keyof IPrivacySettings) => {
    setPrivacy((current) => ({ ...current, [key]: !current[key] }));
  };

  const saveSettings = async () => {
    if (!userId || !isDirty || updatePrivacy.isPending) return;
    try {
      await updatePrivacy.mutateAsync({ userId, privacy });
      setSavedPrivacy(privacy);
    } catch {
      // Keep edits in place so the user can retry after the error toast.
    }
  };

  return (
    <div className="mx-auto grid w-full max-w-[1020px] gap-[18px]">
      <section className="flex items-center justify-between gap-6 rounded-[22px] border border-primaryColor/25 bg-[linear-gradient(115deg,rgba(35,157,223,.16),rgba(255,255,255,.02))] px-7 py-6 dark:bg-[linear-gradient(115deg,rgba(18,66,95,.75),rgba(24,24,27,.88)_65%)] max-sm:gap-3 max-sm:px-4 max-sm:py-5">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[.14em] text-primaryColor">YOUR ACCOUNT</p>
          <h2 className="mt-1.5 text-[23px] font-extrabold tracking-[-.035em] text-foreground max-sm:text-lg">Control your profile visibility</h2>
          <p className="mt-1.5 text-[13px] text-default-600 dark:text-[#b4d1e1]">Choose which details appear to other signed-in members.</p>
        </div>
        <div className="grid min-w-[100px] shrink-0 justify-items-center gap-1 rounded-[15px] border border-default-200 bg-background/40 px-4 py-3 dark:border-white/10 dark:bg-black/20 max-sm:min-w-[76px] max-sm:px-2">
          <ShieldIcon className="h-6 w-6 text-primaryColor" />
          <b className="text-xs">Private</b>
          <span className="text-[10px] text-default-500">Default visibility</span>
        </div>
      </section>

      <div className="grid grid-cols-1 items-start gap-[18px] lg:grid-cols-[minmax(0,1fr)_270px]">
        <section className="overflow-hidden rounded-[20px] border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]">
          <h2 className="px-6 pb-2 pt-[21px] text-[11px] font-bold tracking-[.11em] text-default-500 max-sm:px-4">PROFILE VISIBILITY</h2>
          {settings.map((setting) => (
            <ControlRow
              checked={privacy[setting.key]}
              disabled={updatePrivacy.isPending}
              key={setting.key}
              onChange={() => toggleSetting(setting.key)}
              setting={setting}
            />
          ))}
        </section>
        <ProfilePreview privacy={privacy} profile={profile} user={user as IUser} />
      </div>

      <div className="sticky bottom-0 z-10 -mx-4 mt-0 border-t border-default-200 bg-background/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0 dark:border-white/10">
        <div className="flex items-center justify-end gap-3">
          <p aria-live="polite" className="mr-auto text-xs text-default-500">{isDirty ? "Unsaved changes" : "No unsaved changes"}</p>
          <button
            className="rounded-xl border border-default-200 px-5 py-3 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-default-100 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor dark:border-white/10 dark:hover:bg-white/5"
            disabled={!isDirty || updatePrivacy.isPending}
            onClick={() => setPrivacy(savedPrivacy)}
            type="button"
          >Reset</button>
          <button
            aria-busy={updatePrivacy.isPending}
            className="inline-flex min-w-[160px] items-center justify-center gap-2 rounded-xl bg-primaryColor px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-primaryColor/90 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-background max-sm:min-w-[128px] max-sm:px-3"
            disabled={!isDirty || updatePrivacy.isPending}
            onClick={() => void saveSettings()}
            type="button"
          >
            {updatePrivacy.isPending && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />}
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}
