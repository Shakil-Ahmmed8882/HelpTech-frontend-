"use client";

import Link from "next/link";
import { useGetAdminDashboardAnalyticMatrix } from "@/src/hooks/admin.analytics.hook";
import { AdminIcon, AdminIconName } from "@/src/components/admin/AdminIcon";
import styles from "@/src/styles/admin-dashboard.module.css";

type ActionCount = {
  type: string;
  count: number;
};

const statCards: { label: string; key: string; icon: AdminIconName; note: string }[] = [
  { label: "Posts", key: "post", icon: "edit", note: "post actions" },
  { label: "Views", key: "view", icon: "eye", note: "view actions" },
  { label: "Upvotes", key: "upvote", icon: "up", note: "upvote actions" },
  { label: "Downvotes", key: "downvote", icon: "down", note: "downvote actions" },
];

const actionTypes: { label: string; key: string; color: string }[] = [
  { label: "Views", key: "view", color: "#239DDF" },
  { label: "Upvotes", key: "upvote", color: "#22c55e" },
  { label: "Comments", key: "comment", color: "#a78bfa" },
  { label: "Downvotes", key: "downvote", color: "#f43f5e" },
];

const shareTypes: { label: string; key: string; color: string }[] = [
  ...actionTypes.slice(0, 3),
  actionTypes[3],
  { label: "Posts", key: "post", color: "#fbbf24" },
];

const quickLinks: { label: string; href: string; icon: AdminIconName }[] = [
  { label: "All Users", href: "/admin-dashboard/all-users", icon: "users" },
  { label: "All Posts", href: "/admin-dashboard/all-posts", icon: "doc" },
  { label: "Login History", href: "/admin-dashboard/login-history", icon: "login" },
  { label: "Payment History", href: "/admin-dashboard/payment-history", icon: "card" },
];

const surfaceClass =
  "border border-default-200 bg-default-50 text-foreground transition-colors duration-150 dark:border-white/10 dark:bg-[#18181b] dark:hover:border-white/20";

function MetricCardSkeleton({ label, note }: { label: string; note: string }) {
  return (
    <div className={`${styles.statCard} ${surfaceClass}`} aria-label={`${label} loading`}>
      <span className={styles.statIcon} aria-hidden="true">
        <span className="h-[17px] w-[17px] rounded bg-primaryColor/30" />
      </span>
      <span className={styles.statLabel}>{label}</span>
      <span className={styles.skeletonBar} aria-hidden="true" />
      <small className={styles.statNote}>{note}</small>
    </div>
  );
}

function AnalyticsSkeleton() {
  return (
    <>
      <div className={styles.chartGrid} aria-label="Loading activity charts">
        <section className={`${styles.chartCard} ${surfaceClass}`}>
          <h2 className={styles.cardTitle}>Actions by type</h2>
          <div className={styles.donutLayout}>
            <svg className={styles.donut} viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="44" fill="none" stroke="#27272a" strokeWidth="16" />
            </svg>
            <div className={styles.legend}>
              {actionTypes.map((action) => (
                <span className={styles.legendItem} key={action.key}>
                  <i className={styles.legendDot} style={{ backgroundColor: action.color }} />
                  {action.label}
                </span>
              ))}
            </div>
          </div>
        </section>
        <section className={`${styles.chartCard} ${surfaceClass}`}>
          <h2 className={styles.cardTitle}>Share of actions</h2>
          <div className={styles.shareRows}>
            {shareTypes.map((action) => (
              <div className={styles.shareRow} key={action.key}>
                <span>{action.label}</span>
                <span className={styles.barTrack}>
                  <i className={styles.skeletonBar} style={{ height: "100%", margin: 0, width: "46%", opacity: 0.35 }} />
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className={styles.statGrid} aria-label="Loading action totals">
        {statCards.map((stat) => (
          <MetricCardSkeleton key={stat.key} label={stat.label} note={stat.note} />
        ))}
      </div>
    </>
  );
}

function DashboardQuickLinks() {
  return (
    <section className={styles.quickSection} aria-labelledby="jump-to-heading">
      <h2 className={styles.sectionTitle} id="jump-to-heading">Jump to</h2>
      <div className={styles.quickGrid}>
        {quickLinks.map((item) => (
          <Link className={`${styles.quickCard} ${surfaceClass}`} href={item.href} key={item.href}>
            <span className={styles.quickIcon}>
              <AdminIcon name={item.icon} size={20} />
            </span>
            <span className={styles.quickLabel}>{item.label}</span>
            <span className={styles.quickOpen}>Open <span aria-hidden="true">→</span></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function AdminDashboard() {
  const { data, isLoading, isError, error, refetch } = useGetAdminDashboardAnalyticMatrix();
  const actions: ActionCount[] = data?.data ?? [];
  const counts = actions.reduce<Record<string, number>>((result, action) => {
    result[action.type.toLowerCase()] = Number(action.count) || 0;
    return result;
  }, {});
  const countFor = (key: string) => counts[key] ?? 0;
  const shareTotal = shareTypes.reduce((sum, action) => sum + countFor(action.key), 0);
  const donutTotal = actionTypes.reduce((sum, action) => sum + countFor(action.key), 0);
  const allCountsZero = shareTotal === 0;
  const circumference = 2 * Math.PI * 44;
  let dashOffset = 0;

  return (
    <div className={`${styles.page} bg-background text-foreground`}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Overview</p>
          <h2 className={styles.title}>Platform pulse</h2>
        </div>
        <Link
          className={`${styles.headerButton} bg-default-100 text-default-800 dark:bg-[#27272a] dark:text-[#e4e4e7]`}
          href="/admin-dashboard/create-post"
        >
          Create Post
        </Link>
      </header>

      {isLoading ? (
        <AnalyticsSkeleton />
      ) : isError ? (
        <div className={`${styles.errorBox} bg-default-50 dark:bg-[#18181b]`} role="alert">
          <span>{error instanceof Error ? error.message : "Unable to load analytics."}</span>
          <button className={styles.retryButton} onClick={() => void refetch()} type="button">
            Retry
          </button>
        </div>
      ) : (
        <>
          <div className={styles.chartGrid}>
            <section className={`${styles.chartCard} ${surfaceClass}`} aria-labelledby="actions-by-type">
              <h2 className={styles.cardTitle} id="actions-by-type">Actions by type</h2>
              <div className={styles.donutLayout}>
                <svg
                  className={styles.donut}
                  role="img"
                  aria-label="Share of views, upvotes, comments, and downvotes"
                  viewBox="0 0 120 120"
                >
                  <g fill="none" strokeWidth="16" transform="rotate(-90 60 60)">
                    <circle cx="60" cy="60" r="44" stroke="#27272a" />
                    {actionTypes.map((action) => {
                      const count = countFor(action.key);
                      const segmentLength = donutTotal > 0 ? (count / donutTotal) * circumference : 0;
                      const currentOffset = dashOffset;
                      dashOffset += segmentLength;

                      return count > 0 ? (
                        <circle
                          cx="60"
                          cy="60"
                          key={action.key}
                          r="44"
                          stroke={action.color}
                          strokeDasharray={`${segmentLength} ${circumference}`}
                          strokeDashoffset={-currentOffset}
                        />
                      ) : null;
                    })}
                  </g>
                </svg>
                <div className={styles.legend}>
                  {actionTypes.map((action) => (
                    <span className={styles.legendItem} key={action.key}>
                      <i className={styles.legendDot} style={{ backgroundColor: action.color }} />
                      {action.label}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <section className={`${styles.chartCard} ${surfaceClass}`} aria-labelledby="share-of-actions">
              <h2 className={styles.cardTitle} id="share-of-actions">Share of actions</h2>
              <div className={styles.shareRows}>
                {shareTypes.map((action) => {
                  const percent = shareTotal > 0 ? (countFor(action.key) / shareTotal) * 100 : 0;
                  return (
                    <div className={styles.shareRow} key={action.key}>
                      <span>{action.label}</span>
                      <span className={styles.barTrack}>
                        <i className={styles.barFill} style={{ width: `${percent}%`, backgroundColor: action.color }} />
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {allCountsZero && <p className={styles.emptyMessage}>No activity yet.</p>}

          <div className={styles.statGrid}>
            {statCards.map((stat) => (
              <section className={`${styles.statCard} ${surfaceClass}`} key={stat.key}>
                <span className={styles.statIcon}>
                  <AdminIcon name={stat.icon} size={17} />
                </span>
                <span className={styles.statLabel}>{stat.label}</span>
                <strong className={styles.statValue}>{countFor(stat.key)}</strong>
                <small className={styles.statNote}>{stat.note}</small>
              </section>
            ))}
          </div>
        </>
      )}

      <DashboardQuickLinks />
    </div>
  );
}
