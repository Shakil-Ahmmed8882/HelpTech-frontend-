"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Skeleton } from "@nextui-org/skeleton";
import { useGetAllPaymentHistoriesOfSingleUser } from "@/src/hooks/payment.hook";
import PaymentRow, { type PaymentHistoryEntry } from "./PaymentRow";

function PaymentListSkeleton() {
  return (
    <div aria-label="Loading payments" className="grid gap-2.5" role="status">
      {Array.from({ length: 6 }, (_, index) => (
        <div className="flex min-h-[88px] items-center gap-4 rounded-[18px] border border-default-200 bg-default-50 px-5 py-4 dark:border-white/10 dark:bg-[#18181b]" key={index}>
          <Skeleton className="h-10 w-10 shrink-0 rounded-xl" />
          <div className="grid min-w-0 flex-1 gap-2">
            <Skeleton className="h-2.5 w-32 rounded" />
            <Skeleton className="h-3 w-1/3 rounded" />
          </div>
          <Skeleton className="hidden h-3 w-36 rounded lg:block" />
          <Skeleton className="h-3 w-20 rounded" />
          <Skeleton className="h-[30px] w-[30px] rounded-full" />
        </div>
      ))}
    </div>
  );
}

function EmptyPayments() {
  return (
    <section className="grid min-h-[330px] justify-items-center content-center rounded-[22px] border border-default-200 bg-default-50 px-6 py-10 text-center dark:border-white/10 dark:bg-[#18181b]">
      <span aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-full bg-primaryColor/15 text-primaryColor">
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24">
          <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
          <path d="M9 8h6M9 12h6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
        </svg>
      </span>
      <h2 className="mt-5 text-lg font-bold">No payments yet</h2>
      <Link className="mt-5 rounded-xl bg-primaryColor px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primaryColor/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor focus-visible:ring-offset-2 focus-visible:ring-offset-[#18181b]" href="/pricing">
        Go Premium
      </Link>
    </section>
  );
}

function PaymentError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-[18px] border border-danger/30 bg-danger/5 p-5 text-danger sm:flex-row sm:items-center" role="alert">
      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-danger/10 font-bold">!</span>
      <p className="flex-1 text-sm">Payments could not be loaded.</p>
      <button className="rounded-full bg-danger px-4 py-2 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger" onClick={onRetry} type="button">Retry</button>
    </div>
  );
}

export default function PaymentHistoryTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const query = useGetAllPaymentHistoriesOfSingleUser(debouncedSearch, page, 6, "-createdAt");

  useEffect(() => {
    const timeout = window.setTimeout(() => setDebouncedSearch(searchTerm.trim()), 300);
    return () => window.clearTimeout(timeout);
  }, [searchTerm]);

  const payments = useMemo<PaymentHistoryEntry[]>(() => {
    const data = query.data?.data;
    return Array.isArray(data) ? data : [];
  }, [query.data]);

  useEffect(() => {
    setExpandedId(payments[0]?._id ?? null);
  }, [payments]);

  const total = Number(query.data?.meta?.total ?? payments.length);
  const pageCount = Math.max(1, Number(query.data?.meta?.totalPage) || Math.ceil(total / 6));
  const hasSearch = Boolean(debouncedSearch);
  const isEmpty = !query.isLoading && !query.isError && total === 0 && !hasSearch;

  return (
    <main className="min-h-screen px-4 pb-8 pt-[26px] sm:px-8 lg:px-9">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="mb-[18px] flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
          <div>
            <h1 className="text-[28px] font-extrabold leading-tight tracking-[-.03em] text-foreground">Payment History</h1>
            <p className="mt-2 max-w-[640px] text-sm text-default-400">Your payments and transactions.</p>
          </div>
          <label className="flex h-11 w-full items-center gap-2.5 rounded-xl bg-default-100 px-4 text-default-500 dark:bg-[#27272a] sm:mt-1 sm:w-[300px] sm:shrink-0">
            <svg aria-hidden="true" className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2.2" />
              <path d="m16 16 5 5" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" />
            </svg>
            <input
              aria-label="Search payments by username or email"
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

        {query.isLoading ? (
          <PaymentListSkeleton />
        ) : query.isError ? (
          <PaymentError onRetry={() => void query.refetch()} />
        ) : isEmpty ? (
          <EmptyPayments />
        ) : payments.length === 0 && hasSearch ? (
          <section className="grid min-h-[250px] justify-items-center content-center rounded-[22px] border border-default-200 bg-default-50 px-6 py-10 text-center dark:border-white/10 dark:bg-[#18181b]">
            <h2 className="text-base font-semibold">No payments match your search</h2>
          </section>
        ) : (
          <>
            <div className="grid gap-2.5">
              {payments.map((payment) => (
                <PaymentRow
                  expanded={expandedId === payment._id}
                  key={payment._id}
                  onToggle={() => setExpandedId((current) => current === payment._id ? null : payment._id)}
                  payment={payment}
                />
              ))}
            </div>
            {total > 0 && (
              <div className="mt-4 flex flex-col gap-3 rounded-[18px] border border-default-200 bg-default-50 px-4 py-3 text-xs text-default-500 dark:border-white/10 dark:bg-[#18181b] sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <span>{(page - 1) * 6 + 1}–{Math.min(page * 6, total)} of {total}</span>
                <div className="flex items-center gap-3">
                  <span aria-live="polite">Page {page} of {pageCount}</span>
                  <button aria-label="Previous page" className="rounded-lg border border-default-200 px-3 py-1.5 text-foreground transition-colors hover:bg-default-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:hover:bg-white/5" disabled={page <= 1} onClick={() => setPage((current) => current - 1)} type="button">Previous</button>
                  <button aria-label="Next page" className="rounded-lg border border-default-200 px-3 py-1.5 text-foreground transition-colors hover:bg-default-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:hover:bg-white/5" disabled={page >= pageCount} onClick={() => setPage((current) => current + 1)} type="button">Next</button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
