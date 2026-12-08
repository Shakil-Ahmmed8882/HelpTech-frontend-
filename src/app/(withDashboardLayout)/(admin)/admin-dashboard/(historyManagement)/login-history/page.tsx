"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { Skeleton } from "@nextui-org/skeleton";
import { AdminIcon } from "@/src/components/admin/AdminIcon";
import { useGetAllLoginAndOutHistories } from "@/src/hooks/login.logout.hitory..hook";
import type { ILoginHistory } from "@/src/types/history.type";
import styles from "@/src/styles/admin-dashboard.module.css";

const avatarHues = [
  [200, 265],
  [172, 215],
  [265, 320],
  [28, 345],
  [140, 200],
  [215, 280],
  [190, 240],
  [300, 220],
];

function formatDate(dateString: string) {
  return format(parseISO(dateString), "EEEE 'at' hh:mm a");
}

function LoginHistorySkeleton() {
  return (
    <div
      className={`${styles.historyTable} border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]`}
      aria-label="Loading login activity"
      role="status"
    >
      <div className={styles.historyLoadingHeader}>
        {["w-14", "w-12", "w-20", "w-16", "w-12"].map((width, index) => (
          <Skeleton className={`h-3 ${width} rounded-md`} key={index} />
        ))}
      </div>
      {Array.from({ length: 8 }, (_, index) => (
        <div className={styles.historyLoadingRow} key={index}>
          <Skeleton className="h-6 w-[120px] rounded-full" />
          <div className="flex min-w-0 items-center gap-3">
            <Skeleton className="h-[30px] w-[30px] shrink-0 rounded-full" />
            <div className="min-w-0 flex-1">
              <Skeleton className="mb-1.5 h-2.5 w-3/5 rounded-md" />
              <Skeleton className="h-2 w-4/5 rounded-md" />
            </div>
          </div>
          <div className="flex items-center gap-2"><Skeleton className="h-3 w-3 rounded-full" /><Skeleton className="h-2 w-3/5 rounded-md" /></div>
          <div className="flex items-center gap-2"><Skeleton className="h-3 w-3 rounded-md" /><Skeleton className="h-2 w-3/5 rounded-md" /></div>
          <div className="flex items-center gap-2"><Skeleton className="h-3 w-3 rounded-full" /><Skeleton className="h-2 w-3/5 rounded-md" /></div>
        </div>
      ))}
      <span className="sr-only">Loading login activity</span>
    </div>
  );
}

export default function LoginHistoryTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data, isLoading, isError, error, refetch } = useGetAllLoginAndOutHistories("");
  const history: ILoginHistory[] = data?.data ?? [];
  const query = searchTerm.trim().toLowerCase();
  const visibleHistory = query
    ? history.filter((entry) =>
        entry.name.toLowerCase().includes(query) || entry.email.toLowerCase().includes(query),
      )
    : history;

  return (
    <div className={`${styles.page} bg-background text-foreground`}>
      <header className={styles.historyPageHeader}>
        <h2 className={styles.historyTitle}>Login History</h2>
        <p className={styles.historySubtitle}>Who signed in or out, from where, on which device.</p>
      </header>

      <div className={styles.historyToolbar}>
        <label className={styles.historySearch}>
          <AdminIcon name="search" size={15} />
          <input
            aria-label="Search by email or name"
            className={styles.historySearchInput}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by email or name"
            type="search"
            value={searchTerm}
          />
        </label>
      </div>

      {isLoading ? (
        <LoginHistorySkeleton />
      ) : isError ? (
        <div className={`${styles.errorBox} bg-default-50 dark:bg-[#18181b]`} role="alert">
          <span>{error instanceof Error ? error.message : "Unable to load login history."}</span>
          <button className={styles.retryButton} onClick={() => void refetch()} type="button">
            Retry
          </button>
        </div>
      ) : visibleHistory.length === 0 ? (
        <section className={`${styles.historyEmptyState} bg-default-50 dark:bg-[#18181b]`}>
          <span className={styles.historyEmptyIcon}>
            <AdminIcon name="clock" size={21} />
          </span>
          <p>{query ? "No results" : "No login activity yet."}</p>
        </section>
      ) : (
        <section
          className={`${styles.historyTable} border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]`}
          aria-label="Login history"
        >
          <div className={styles.historyHeaderRow}>
            <span>Action</span>
            <span>User</span>
            <span className={styles.historyIpCell}>IP address</span>
            <span className={styles.historyDeviceCell}>Device</span>
            <span>Date</span>
          </div>
          {visibleHistory.map((entry, index) => {
            const isLogin = entry.actionType === "login";
            const isMobile = /mobile|phone|android|iphone|ipad|tablet/i.test(entry.device);
            const [firstHue, secondHue] = avatarHues[index % avatarHues.length];

            return (
              <div className={styles.historyRow} key={entry._id}>
                <span className={`${styles.historyActionCell}`}>
                  <span className={`${styles.historyActionPill} ${isLogin ? styles.historyLogin : styles.historyLogout}`}>
                    <AdminIcon name={isLogin ? "login" : "logout"} size={11} />
                    {entry.actionType}
                  </span>
                </span>
                <div className={`${styles.historyUser} ${styles.historyUserCell}`}>
                  <span
                    className={styles.historyAvatar}
                    style={{ background: `linear-gradient(135deg,hsl(${firstHue} 72% 52%),hsl(${secondHue} 62% 40%))` }}
                  >
                    <AdminIcon name="user" size={15} />
                  </span>
                  <div className={styles.historyUserText}>
                    <p className={styles.historyUserName}>{entry.name}</p>
                    <p className={styles.historyUserEmail}>{entry.email}</p>
                    <div className={styles.historyUserMeta}>
                      <span>{entry.ip}</span>
                      <span>{entry.device}</span>
                    </div>
                  </div>
                </div>
                <span className={`${styles.historyCell} ${styles.historyIpCell}`}>
                  <AdminIcon name="pin" size={13} />
                  <span className={styles.historyIpValue}>{entry.ip}</span>
                </span>
                <span className={`${styles.historyCell} ${styles.historyDeviceCell}`}>
                  <AdminIcon name={isMobile ? "phone" : "pc"} size={13} />
                  <span className={styles.historyDeviceValue}>{entry.device}</span>
                </span>
                <span className={`${styles.historyCell} ${styles.historyDateCell}`}>
                  <AdminIcon name="clock" size={13} />
                  <time className={styles.historyDateValue} dateTime={entry.createdAt}>
                    {formatDate(entry.createdAt)}
                  </time>
                </span>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
