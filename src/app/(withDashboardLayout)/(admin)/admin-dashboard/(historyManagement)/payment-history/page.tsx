"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { format, parseISO } from "date-fns";
import { Skeleton } from "@nextui-org/skeleton";
import { toast } from "sonner";
import { AdminIcon } from "@/src/components/admin/AdminIcon";
import { useGetAllPaymentHistories } from "@/src/hooks/payment.hook";
import styles from "@/src/styles/admin-dashboard.module.css";

type PaymentHistoryEntry = {
  _id: string;
  amount: number | string;
  transactionID: string;
  user: {
    username: string;
    email: string;
    profilePhoto?: string;
  };
  createdAt: string;
};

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

function PaymentAvatar({ payment, index }: { payment: PaymentHistoryEntry; index: number }) {
  const [firstHue, secondHue] = avatarHues[index % avatarHues.length];

  return (
    <span
      className={styles.receiptAvatar}
      style={{ background: `linear-gradient(135deg,hsl(${firstHue} 72% 52%),hsl(${secondHue} 62% 40%))` }}
    >
      {payment.user.profilePhoto ? (
        <Image
          alt={payment.user.username}
          className={styles.receiptAvatarImage}
          height={32}
          src={payment.user.profilePhoto}
          unoptimized
          width={32}
        />
      ) : (
        <AdminIcon name="user" size={16} />
      )}
    </span>
  );
}

function PaymentsLoadingSkeleton() {
  return (
    <div className={styles.receiptsGrid} aria-label="Loading payments" role="status">
      {Array.from({ length: 6 }, (_, index) => (
        <article
          className={`${styles.paymentsLoadingCard} border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]`}
          key={index}
        >
          <div className={`${styles.paymentsLoadingHeader} bg-[linear-gradient(120deg,rgba(251,191,36,.14),rgba(35,157,223,.1))]`}>
            <Skeleton className="h-6 w-32 rounded-md" />
            <AdminIcon name="coin" size={22} />
          </div>
          <div className={styles.paymentsLoadingBody}>
            <div className="flex items-center gap-3">
              <Skeleton className="h-8 w-8 shrink-0 rounded-full" />
              <div className="min-w-0 flex-1">
                <Skeleton className="mb-1.5 h-2.5 w-3/5 rounded-md" />
                <Skeleton className="h-2 w-4/5 rounded-md" />
              </div>
            </div>
            <Skeleton className="h-7 w-full rounded-[9px]" />
            <Skeleton className="h-3 w-3/5 rounded-md" />
          </div>
        </article>
      ))}
      <span className="sr-only">Loading payments</span>
    </div>
  );
}

export default function PaymentHistoryTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const { data, isLoading, isFetching, isError, error, refetch } = useGetAllPaymentHistories(debouncedSearch);
  const payments: PaymentHistoryEntry[] = data?.data ?? [];

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(searchTerm.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [searchTerm]);

  const copyTransactionId = async (transactionID: string) => {
    try {
      await navigator.clipboard.writeText(transactionID);
      toast.success("Copied");
    } catch (copyError) {
      toast.error(copyError instanceof Error ? copyError.message : "Could not copy transaction ID.");
    }
  };

  const isSearching = Boolean(debouncedSearch.trim());

  return (
    <div className={`${styles.page} bg-background text-foreground`}>
      <header className={styles.paymentsPageHeader}>
        <h2 className={styles.paymentsTitle}>Payment History</h2>
        <p className={styles.paymentsSubtitle}>Every premium payment made on HelpTech.</p>
      </header>

      <div className={styles.paymentsToolbar}>
        <label className={styles.paymentsSearch}>
          <AdminIcon name="search" size={15} />
          <input
            aria-label="Search by email or name"
            className={styles.paymentsSearchInput}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by email or name"
            type="search"
            value={searchTerm}
          />
        </label>
      </div>

      {isLoading || isFetching ? (
        <PaymentsLoadingSkeleton />
      ) : isError ? (
        <div className={`${styles.errorBox} bg-default-50 dark:bg-[#18181b]`} role="alert">
          <span>{error instanceof Error ? error.message : "Unable to load payment history."}</span>
          <button className={styles.retryButton} onClick={() => void refetch()} type="button">
            Retry
          </button>
        </div>
      ) : payments.length === 0 ? (
        <section className={`${styles.paymentsEmptyState} bg-default-50 dark:bg-[#18181b]`}>
          <span className={styles.paymentsEmptyIcon}>
            <AdminIcon name="card" size={22} />
          </span>
          <p>{isSearching ? "No results" : "No payments yet."}</p>
        </section>
      ) : (
        <div className={styles.receiptsGrid}>
          {payments.map((payment, index) => (
            <article
              className={`${styles.receiptCard} border border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]`}
              key={payment._id}
            >
              <header className={styles.receiptHeader}>
                <div className={styles.receiptAmount}>
                  <span className={styles.receiptCurrency}>BDT</span>
                  <span className={styles.receiptAmountValue}>{payment.amount}</span>
                </div>
                <AdminIcon name="coin" size={22} />
              </header>
              <div className={styles.receiptBody}>
                <div className={styles.receiptPerson}>
                  <PaymentAvatar payment={payment} index={index} />
                  <div className={styles.receiptIdentity}>
                    <p className={styles.receiptName}>{payment.user.username}</p>
                    <p className={styles.receiptEmail}>{payment.user.email}</p>
                  </div>
                </div>
                <button
                  aria-label={`Copy transaction ID ${payment.transactionID}`}
                  className={styles.transactionChip}
                  onClick={() => void copyTransactionId(payment.transactionID)}
                  title="Copy transaction ID"
                  type="button"
                >
                  <span className={styles.transactionType}>TXN</span>
                  <span className={styles.transactionValue}>{payment.transactionID}</span>
                  <span className={styles.transactionCopy}>
                    <AdminIcon name="copy" size={13} />
                  </span>
                </button>
                <span className={styles.receiptDate}>
                  <AdminIcon name="clock" size={13} />
                  <time className={styles.receiptDateValue} dateTime={payment.createdAt}>
                    {formatDate(payment.createdAt)}
                  </time>
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
