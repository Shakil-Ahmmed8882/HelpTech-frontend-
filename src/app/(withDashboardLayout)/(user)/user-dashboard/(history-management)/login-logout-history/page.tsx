"use client";

import { useEffect, useMemo, useState } from "react";
import { ILoginHistory } from "@/src/types/history.type";
import { useGetAllLoginAndOutHistoriesOfSingleUser } from "@/src/hooks/login.logout.hitory..hook";
import ActivityStatCards from "./_components/ActivityStatCards";
import ActivityTable from "./_components/ActivityTable";
import LatestActivityHero from "./_components/LatestActivityHero";
import { mostRecentActivity } from "./_components/ActivityFormatting";

function EmptyActivity() {
  return (
    <section className="grid min-h-[330px] justify-items-center content-center rounded-[22px] border border-default-200 bg-default-50 px-6 py-10 text-center dark:border-white/10 dark:bg-[#18181b]">
      <span aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-full bg-primaryColor/15 text-primaryColor">
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 7v5l3 2M5.7 18.3l-1.3 1.3m13.9-1.3 1.3 1.3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </svg>
      </span>
      <h2 className="mt-5 text-lg font-bold">No sign-in activity yet</h2>
    </section>
  );
}

export default function LoginHistoryTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const query = useGetAllLoginAndOutHistoriesOfSingleUser(debouncedSearch, page, pageSize, "-createdAt");

  useEffect(() => {
    const timeout = window.setTimeout(() => setDebouncedSearch(searchTerm.trim()), 300);
    return () => window.clearTimeout(timeout);
  }, [searchTerm]);

  const activities = useMemo<ILoginHistory[]>(() => {
    const data = query.data?.data;
    return Array.isArray(data) ? data : [];
  }, [query.data]);
  const latestActivity = mostRecentActivity(activities);
  const lastLogin = mostRecentActivity(activities.filter((record) => record.actionType === "login"));
  const lastLogout = mostRecentActivity(activities.filter((record) => record.actionType === "logout"));
  const total = Number(query.data?.meta?.total ?? activities.length);
  const pageCount = Math.max(1, Number(query.data?.meta?.totalPage) || Math.ceil(total / pageSize));
  const hasSearch = Boolean(debouncedSearch);
  const isEmpty = !query.isLoading && !query.isError && total === 0 && !hasSearch;

  const clearSearch = () => {
    setSearchTerm("");
    setDebouncedSearch("");
    setPage(1);
  };

  return (
    <main className="min-h-screen px-4 pb-8 pt-[26px] sm:px-8 lg:px-9">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-5">
          <div>
            <h1 className="text-[28px] font-extrabold leading-tight tracking-[-.03em] text-foreground">Login/Logout History</h1>
            <p className="mt-2 max-w-[640px] text-sm text-default-400">Every sign-in and sign-out of your account.</p>
          </div>
          <label className="flex h-11 w-full items-center gap-2.5 rounded-xl bg-default-100 px-4 text-default-500 dark:bg-[#27272a] md:mt-1 md:w-[360px] md:shrink-0">
            <svg aria-hidden="true" className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="m16.5 16.5 4.5 4.5" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
            </svg>
            <input
              aria-label="Search sign-in activity by name or email"
              className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-default-500 focus-visible:ring-0"
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setPage(1);
              }}
              placeholder="search.."
              type="search"
              value={searchTerm}
            />
          </label>
        </div>

        {isEmpty ? (
          <EmptyActivity />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-[1.9fr_1fr_1fr]">
              <div className="sm:col-span-2 lg:col-span-1">
                <LatestActivityHero activity={latestActivity} isLoading={query.isLoading} />
              </div>
              <ActivityStatCards isLoading={query.isLoading} isUnavailable={query.isError && !query.data} lastLogin={lastLogin} lastLogout={lastLogout} />
            </div>
            <div className="mt-3.5">
              <ActivityTable
                activities={activities}
                hasSearch={hasSearch}
                isError={query.isError}
                isLoading={query.isLoading}
                onClearSearch={clearSearch}
                onPageChange={setPage}
                onPageSizeChange={(size) => {
                  setPageSize(size);
                  setPage(1);
                }}
                onRetry={() => void query.refetch()}
                page={page}
                pageCount={pageCount}
                pageSize={pageSize}
                total={total}
              />
            </div>
          </>
        )}
      </div>
    </main>
  );
}
