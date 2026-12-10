"use client";

import { Button } from "@nextui-org/button";
import { Skeleton } from "@nextui-org/skeleton";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useUser } from "@/src/context/user.provider";
import {
  useAddFollows,
  useGetAllFollowersOfSingleUser,
  useGetAllFollowingsOfSingleUser,
  useSearchFollowings,
  useUnfollow,
} from "@/src/hooks/follows.hook";
import FollowFilterChips, { FollowFilter } from "./_components/FollowFilterChips";
import FollowingsAvatarStrip from "./_components/FollowingsAvatarStrip";
import FollowUserTile, { FollowProfile } from "./_components/FollowUserTile";
import UserListToFollow from "./_components/UserListToFollow";

type FollowRecord = {
  _id?: string;
  follower?: FollowProfile;
  following?: FollowProfile;
};

type ListPerson = {
  profile: FollowProfile;
  followId?: string;
};

function ScreenSkeleton() {
  return (
    <main className="px-4 pb-8 pt-[26px] sm:px-8 lg:px-9">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="grid gap-2">
          <Skeleton className="h-8 w-64 rounded-lg" />
          <Skeleton className="h-4 w-80 rounded-md" />
        </div>
        <Skeleton className="h-[42px] w-full rounded-xl md:w-[280px]" />
      </div>
      <div className="mt-2 grid gap-4 rounded-[22px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] sm:grid-cols-[84px_minmax(0,1fr)] sm:items-center sm:p-6">
        <Skeleton className="h-4 w-20 rounded" />
        <div className="flex gap-6 overflow-hidden">
          {Array.from({ length: 10 }, (_, index) => <Skeleton className="h-16 w-16 shrink-0 rounded-full" key={index} />)}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <Skeleton className="h-11 w-[270px] rounded-full" />
        <Skeleton className="h-9 w-[360px] rounded-full" />
      </div>
      <ul aria-label="Loading people" className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3" role="status">
        {Array.from({ length: 6 }, (_, index) => (
          <li className="flex items-center gap-3 rounded-[18px] border border-default-200 bg-default-50 p-4 dark:border-white/10 dark:bg-[#18181b]" key={index}>
            <Skeleton className="h-[46px] w-[46px] shrink-0 rounded-full" />
            <div className="grid min-w-0 flex-1 gap-2">
              <Skeleton className="h-3 w-24 rounded-full" />
              <Skeleton className="h-2 w-32 rounded-full" />
            </div>
            <Skeleton className="h-9 w-[94px] rounded-full" />
          </li>
        ))}
      </ul>
    </main>
  );
}

function PeopleListSkeleton() {
  return (
    <ul aria-label="Loading people" className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3" role="status">
      {Array.from({ length: 6 }, (_, index) => (
        <li className="flex items-center gap-3 rounded-[18px] border border-default-200 bg-default-50 p-4 dark:border-white/10 dark:bg-[#18181b]" key={index}>
          <Skeleton className="h-[46px] w-[46px] shrink-0 rounded-full" />
          <div className="grid min-w-0 flex-1 gap-2">
            <Skeleton className="h-3 w-24 rounded-full" />
            <Skeleton className="h-2 w-32 rounded-full" />
          </div>
          <Skeleton className="h-9 w-[94px] rounded-full" />
        </li>
      ))}
    </ul>
  );
}

function ListError({
  kind,
  onRetry,
}: {
  kind: "followers" | "followings";
  onRetry: () => void;
}) {
  const label = kind === "followers" ? "Followers" : "Followings";

  return (
    <div className="flex flex-col items-start gap-3 rounded-[18px] border border-danger/30 bg-default-50 p-5 dark:bg-[#18181b] sm:flex-row sm:items-center">
      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-danger/10 font-bold text-danger">!</span>
      <p className="flex-1 text-sm text-danger">{label} could not be loaded.</p>
      <button
        className="rounded-full bg-primaryColor px-4 py-2 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor"
        onClick={onRetry}
        type="button"
      >
        Retry
      </button>
    </div>
  );
}

function EmptyPeople({
  kind,
  onFindPeople,
}: {
  kind: "followers" | "followings";
  onFindPeople: () => void;
}) {
  const message = kind === "followers" ? "You have no followers yet" : "You are not following anyone yet";

  return (
    <section className="grid min-h-[220px] justify-items-center content-center rounded-[22px] border border-default-200 bg-default-50 px-5 py-8 text-center dark:border-white/10 dark:bg-[#18181b]">
      <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-full bg-primaryColor/15 text-primaryColor">
        <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM3.5 21c.2-4.4 3.7-7 8.5-7s8.3 2.6 8.5 7z" />
          <path d="M19 4v6m-3-3h6" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
        </svg>
      </span>
      <h3 className="mt-4 text-base font-bold">{message}</h3>
      <Button className="mt-4 rounded-xl bg-primaryColor px-5 font-semibold text-white" onPress={onFindPeople} type="button">
        Find people to follow
      </Button>
    </section>
  );
}

function NoPeopleMatch({ onClear }: { onClear: () => void }) {
  return (
    <section className="grid min-h-[180px] justify-items-center content-center rounded-[22px] border border-default-200 bg-default-50 px-5 py-8 text-center dark:border-white/10 dark:bg-[#18181b]">
      <h3 className="text-base font-bold">No people match</h3>
      <button className="mt-3 text-sm font-semibold text-primaryColor underline underline-offset-4" onClick={onClear} type="button">
        Clear filters
      </button>
    </section>
  );
}

export default function FollowingsAndFollowers() {
  const { user, isLoading: isUserLoading } = useUser();
  const userId = user?._id;
  const router = useRouter();
  const followersQuery = useGetAllFollowersOfSingleUser(userId);
  const followingsQuery = useGetAllFollowingsOfSingleUser(userId);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const searchQuery = useSearchFollowings(userId, debouncedSearch);
  const { mutate: addFollow } = useAddFollows();
  const { mutate: unFollow } = useUnfollow();
  const [activeTab, setActiveTab] = useState<"followers" | "followings">("followers");
  const [activeFilter, setActiveFilter] = useState<FollowFilter>("all");
  const [optimisticFollowingIds, setOptimisticFollowingIds] = useState<Set<string>>(new Set());
  const [optimisticUnfollowingIds, setOptimisticUnfollowingIds] = useState<Set<string>>(new Set());
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!isUserLoading && !user) router.replace("/login");
  }, [isUserLoading, router, user]);

  useEffect(() => {
    const timeout = window.setTimeout(() => setDebouncedSearch(searchTerm.trim()), 250);
    return () => window.clearTimeout(timeout);
  }, [searchTerm]);

  const followerRecords = useMemo<FollowRecord[]>(() => {
    const data = followersQuery.data?.data;
    return Array.isArray(data) ? data : [];
  }, [followersQuery.data]);
  const followingRecords = useMemo<FollowRecord[]>(() => {
    const data = followingsQuery.data?.data;
    return Array.isArray(data) ? data : [];
  }, [followingsQuery.data]);
  const followerPeople = useMemo<ListPerson[]>(() => followerRecords.flatMap((record) => {
    const profile = record?.follower;
    if (!profile?._id || !profile.username || profile._id === userId) return [];
    return [{ profile }];
  }), [followerRecords, userId]);
  const followingPeople = useMemo<ListPerson[]>(() => followingRecords.flatMap((record) => {
    const profile = record?.following;
    if (!profile?._id || !profile.username || profile._id === userId) return [];
    return [{ profile, followId: record._id }];
  }), [followingRecords, userId]);
  const confirmedFollowingIds = useMemo(
    () => new Set(followingPeople.map(({ profile }) => profile._id)),
    [followingPeople],
  );
  const confirmedFollowerIds = useMemo(
    () => new Set(followerPeople.map(({ profile }) => profile._id)),
    [followerPeople],
  );

  useEffect(() => {
    setOptimisticFollowingIds((current) => {
      const next = new Set(current);
      confirmedFollowingIds.forEach((id) => next.delete(id));
      return next.size === current.size ? current : next;
    });
    setOptimisticUnfollowingIds((current) => {
      const next = new Set(current);
      Array.from(next).filter((id) => !confirmedFollowingIds.has(id)).forEach((id) => next.delete(id));
      return next.size === current.size ? current : next;
    });
  }, [confirmedFollowingIds]);

  const addOptimisticFollow = (id: string, action: () => void) => {
    setPendingIds((current) => new Set(current).add(id));
    setOptimisticFollowingIds((current) => new Set(current).add(id));
    action();
  };

  const addOptimisticUnfollow = (id: string, followId: string) => {
    setPendingIds((current) => new Set(current).add(id));
    setOptimisticUnfollowingIds((current) => new Set(current).add(id));
    unFollow(followId, {
      onError: () => setOptimisticUnfollowingIds((current) => {
        const next = new Set(current);
        next.delete(id);
        return next;
      }),
      onSettled: () => setPendingIds((current) => {
        const next = new Set(current);
        next.delete(id);
        return next;
      }),
    });
  };

  const handleFollow = (person: FollowProfile) => {
    if (!userId) return;
    addOptimisticFollow(person._id, () => addFollow(
      { follower: userId, following: person._id },
      {
        onError: () => setOptimisticFollowingIds((current) => {
          const next = new Set(current);
          next.delete(person._id);
          return next;
        }),
        onSettled: () => setPendingIds((current) => {
          const next = new Set(current);
          next.delete(person._id);
          return next;
        }),
      },
    ));
  };

  const handleUnfollow = (person: FollowProfile, followId?: string) => {
    if (!person._id || !followId) return;
    addOptimisticUnfollow(person._id, followId);
  };

  const findPeopleToFollow = () => {
    document.getElementById("follow-suggestions")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const clearFilters = () => {
    setSearchTerm("");
    setActiveFilter("all");
  };

  if (isUserLoading || !user) return <ScreenSkeleton />;

  const activePeople = activeTab === "followers" ? followerPeople : followingPeople;
  const searchedFollowingRecords: FollowRecord[] = Array.isArray(searchQuery.data?.data)
    ? searchQuery.data.data
    : [];
  const searchedFollowingPeople: ListPerson[] = searchedFollowingRecords.flatMap((record) => {
    const profile = record?.following;
    if (!profile?._id || !profile.username || profile._id === userId) return [];
    return [{ profile, followId: record._id }];
  });
  const followingSearchBase =
    debouncedSearch && !searchQuery.isError && searchedFollowingPeople.length > 0
      ? searchedFollowingPeople
      : followingPeople;
  const searchText = searchTerm.trim().toLocaleLowerCase();
  const currentFollowingIds = new Set([
    ...Array.from(confirmedFollowingIds),
    ...Array.from(optimisticFollowingIds),
  ].filter((id) => !optimisticUnfollowingIds.has(id)));
  const candidatePeople = activeTab === "followings" ? followingSearchBase : activePeople;
  const visiblePeople = candidatePeople.filter(({ profile }) => {
    if (searchText && !profile.username.toLocaleLowerCase().includes(searchText)) return false;
    if (activeFilter === "following" && !currentFollowingIds.has(profile._id)) return false;
    if (activeFilter === "not-following" && currentFollowingIds.has(profile._id)) return false;
    if (activeFilter === "follows-you" && !confirmedFollowerIds.has(profile._id)) return false;
    return true;
  });
  const activeQuery = activeTab === "followers" ? followersQuery : followingsQuery;
  const currentIdsForSuggestions = new Set(confirmedFollowingIds);

  return (
    <main className="px-4 pb-8 pt-[26px] sm:px-8 lg:px-9">
      <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-[28px] font-extrabold leading-[1.15] tracking-tight">Followers &amp; Followings</h1>
          <p className="mt-2 text-sm text-default-500">People who follow you and people you follow.</p>
        </div>
        <div className="flex h-[42px] w-full items-center gap-2.5 rounded-xl bg-default-100 px-3.5 text-default-500 dark:bg-[#27272a] md:w-[280px]">
          <svg aria-hidden="true" className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24">
            <circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" strokeWidth="2" />
            <path d="m16 16 4.5 4.5" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
          </svg>
          <input
            aria-label="Search followed usernames"
            className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-default-500 focus-visible:ring-2 focus-visible:ring-primaryColor"
            id="follow-user-search"
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search usernames"
            type="search"
            value={searchTerm}
          />
          {searchTerm && (
            <button aria-label="Clear username search" className="rounded p-1 text-xs text-default-400 hover:text-foreground" onClick={() => setSearchTerm("")} type="button">
              Clear
            </button>
          )}
        </div>
      </header>

      <div className="mt-2">
        <FollowingsAvatarStrip
          isError={followingsQuery.isError}
          isLoading={followingsQuery.isLoading}
          onRetry={() => void followingsQuery.refetch()}
          users={followingPeople.map(({ profile }) => profile)}
        />
      </div>

      <div className="mb-3 flex flex-col items-start justify-between gap-3 xl:flex-row xl:items-center">
        <div aria-label="Choose followers or followings" className="inline-flex rounded-full bg-default-100 p-1 dark:bg-[#27272a]" role="tablist">
          {(["followers", "followings"] as const).map((tab) => {
            const selected = activeTab === tab;
            const count = tab === "followers" ? followerPeople.length : followingPeople.length;
            return (
              <button
                aria-selected={selected}
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor ${selected ? "bg-primaryColor text-white dark:bg-white dark:text-black" : "text-default-500 hover:text-foreground"}`}
                key={tab}
                onClick={() => setActiveTab(tab)}
                role="tab"
                type="button"
              >
                {tab === "followers" ? "Followers" : "Followings"}
                <span className={`rounded-full px-1.5 text-[11px] ${selected ? "bg-white/15 text-white/90 dark:bg-black/10 dark:text-black/70" : "bg-default-200 text-default-500 dark:bg-white/10 dark:text-default-400"}`}>
                  {count.toLocaleString()}
                </span>
              </button>
            );
          })}
        </div>
        <FollowFilterChips activeFilter={activeFilter} onChange={setActiveFilter} />
      </div>

      {debouncedSearch && activeTab === "followings" && searchQuery.isError && debouncedSearch.toLocaleLowerCase() === searchText && (
        <div className="mb-3 flex items-center gap-3 rounded-xl border border-danger/30 bg-default-50 px-4 py-3 text-sm text-danger dark:bg-[#18181b]" role="alert">
          <span className="flex-1">Username search could not be completed. Showing loaded followings.</span>
          <button className="font-semibold underline underline-offset-2" onClick={() => void searchQuery.refetch()} type="button">Retry search</button>
        </div>
      )}

      {activeQuery.isLoading ? (
        <PeopleListSkeleton />
      ) : activeQuery.isError ? (
        <ListError kind={activeTab} onRetry={() => void activeQuery.refetch()} />
      ) : visiblePeople.length === 0 ? (
        activePeople.length === 0 && !searchText && activeFilter === "all" ? (
          <EmptyPeople kind={activeTab} onFindPeople={findPeopleToFollow} />
        ) : (
          <NoPeopleMatch onClear={clearFilters} />
        )
      ) : (
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {visiblePeople.map(({ profile, followId }) => {
            const isFollowing = currentFollowingIds.has(profile._id);
            const currentFollowRecord = followingsQuery.data?.data?.find(
              (record: FollowRecord) => record?.following?._id === profile._id,
            );
            const currentFollowId = followId ?? currentFollowRecord?._id;
            const status = activeTab === "followings" ? "unfollow" : isFollowing ? "following" : "follow";
            const canUnfollow = status === "follow" || Boolean(currentFollowId);

            return (
              <FollowUserTile
                isDisabled={!canUnfollow}
                isPending={pendingIds.has(profile._id)}
                key={profile._id}
                onAction={() => {
                  if (status === "follow") handleFollow(profile);
                  else handleUnfollow(profile, currentFollowId);
                }}
                status={status}
                user={profile}
              />
            );
          })}
        </ul>
      )}

      <UserListToFollow
        confirmedFollowingIds={currentIdsForSuggestions}
        isFollowingsLoading={followingsQuery.isLoading}
        onFollow={handleFollow}
        pendingIds={pendingIds}
      />
    </main>
  );
}
