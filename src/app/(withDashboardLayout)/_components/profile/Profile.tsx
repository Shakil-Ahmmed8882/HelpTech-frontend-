"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Skeleton } from "@nextui-org/skeleton";
import { useUser } from "@/src/context/user.provider";
import { useGetDBStoredUser } from "@/src/hooks/user.hook";
import ProfileCard, { ProfileUser } from "./ProfileCard";
import ProfilePosts from "./ProfilePosts";

type ProfileTab = "posts" | "about";

function ProfileSkeleton() {
  return (
    <main className="grid gap-5 px-4 py-6 sm:px-8 lg:grid-cols-[300px_minmax(0,1fr)]">
      <aside className="grid gap-4 rounded-[22px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] lg:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[96px_minmax(0,1fr)] sm:items-start lg:grid-cols-1 lg:justify-items-center">
          <Skeleton className="mx-auto h-24 w-24 rounded-full sm:mx-0 lg:mx-auto" />
          <div className="min-w-0 space-y-3 sm:pt-2 lg:w-full">
            <Skeleton className="mx-auto h-5 w-36 rounded-md sm:mx-0 lg:mx-auto" />
            <Skeleton className="mx-auto h-3 w-24 rounded-md sm:mx-0 lg:mx-auto" />
            <div className="grid grid-cols-3 gap-2 pt-2">
              {[0, 1, 2].map((item) => <Skeleton className="h-[62px] rounded-[14px]" key={item} />)}
            </div>
            <Skeleton className="h-11 w-full rounded-xl" />
            <Skeleton className="h-11 w-full rounded-xl" />
          </div>
        </div>
      </aside>
      <section className="min-w-0">
        <div aria-hidden="true" className="mb-4 flex gap-7 border-b border-default-200 pb-3 dark:border-white/10">
          <Skeleton className="h-5 w-14 rounded-md" />
          <Skeleton className="h-5 w-14 rounded-md" />
        </div>
        <div className="grid gap-3">
          {[0, 1, 2].map((item) => (
            <div className="grid grid-cols-1 gap-4 rounded-[20px] border border-default-200 bg-default-50 p-4 dark:border-white/10 dark:bg-[#18181b] sm:grid-cols-[minmax(0,1fr)_200px] sm:items-center" key={item}>
              <div className="space-y-3">
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-4 w-[82%] rounded" />
                <Skeleton className="h-4 w-[58%] rounded" />
                <Skeleton className="h-3 w-1/2 rounded" />
              </div>
              <Skeleton className="hidden h-[100px] w-full rounded-[14px] sm:block" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function ProfileLoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <main className="grid min-h-[520px] place-items-center px-4 py-8 sm:px-8">
      <section className="w-full max-w-[460px] rounded-[22px] border border-default-200 bg-default-50 p-7 text-center dark:border-white/10 dark:bg-[#18181b]">
        <span aria-hidden="true" className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-danger/10 text-danger">
          <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 0 1 6 0v3H9Zm3 3a1.5 1.5 0 0 1 .75 2.8V19h-1.5v-3.2A1.5 1.5 0 0 1 12 13Z" />
          </svg>
        </span>
        <h1 className="mt-4 text-xl font-bold">We could not load your profile</h1>
        <p className="mt-2 text-sm text-default-600">Please try again. Your dashboard is still available.</p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <button className="rounded-xl bg-primaryColor px-5 py-3 text-sm font-semibold text-white" onClick={onRetry} type="button">Try again</button>
          <Link className="rounded-xl border border-default-200 px-5 py-3 text-sm font-semibold text-foreground dark:border-white/10" href="/user-dashboard">Go to dashboard</Link>
        </div>
      </section>
    </main>
  );
}

export default function Profile() {
  const { user, isLoading, setIsLoading } = useUser();
  const userId = user?._id;
  const profileQuery = useGetDBStoredUser(userId);
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const tab: ProfileTab = searchParams.get("tab") === "about" ? "about" : "posts";

  if (isLoading || (Boolean(userId) && profileQuery.isLoading)) return <ProfileSkeleton />;
  if (!user || !userId) return <ProfileLoadError onRetry={() => setIsLoading(true)} />;

  const storedProfile = profileQuery.data?.data as Partial<ProfileUser> | undefined;
  const profileUser = user as ProfileUser;

  const selectTab = (nextTab: ProfileTab) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", nextTab);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <main className="grid gap-5 px-4 py-6 sm:px-8 lg:grid-cols-[300px_minmax(0,1fr)]">
      <ProfileCard storedProfile={storedProfile} user={profileUser} />
      <ProfilePosts onTabChange={selectTab} profile={storedProfile} tab={tab} user={user} />
    </main>
  );
}
