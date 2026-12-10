"use client";

import { useState, type MouseEvent } from "react";
import { toast } from "sonner";
import { format, isValid, parseISO } from "date-fns";

export interface PaymentHistoryEntry {
  _id: string;
  transactionID: string;
  amount: number;
  createdAt: string;
  user?: {
    username?: string;
    email?: string;
  } | null;
}

export const formatPaymentDate = (value: string) => {
  const date = parseISO(value);
  return isValid(date) ? format(date, "d MMM yyyy, h:mm a") : "—";
};

const formatAmount = (amount: number) => Number(amount).toLocaleString("en-US");

function ReceiptIcon() {
  return <svg aria-hidden="true" className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" /><path d="M9 8h6M9 12h6" stroke="currentColor" strokeLinecap="round" strokeWidth="2" /></svg>;
}

function TimeIcon() {
  return <svg aria-hidden="true" className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" /><path d="M12 7v5l3 2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>;
}

function CopyIcon() {
  return <svg aria-hidden="true" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24"><rect height="14" rx="2" stroke="currentColor" strokeWidth="1.8" width="14" x="7" y="7" /><path d="M5 17H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" /></svg>;
}

function ChevronIcon({ expanded }: { expanded: boolean }) {
  return <svg aria-hidden="true" className={`h-[18px] w-[18px] transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24"><path d="m7 10 5 5 5-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" /></svg>;
}

function DetailTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid min-w-0 gap-2.5 rounded-[14px] bg-default-100 p-3.5 dark:bg-[#1f1f23]">
      <span className="text-[11px] font-semibold uppercase tracking-[.08em] text-default-500">{label}</span>
      <span className="break-all text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

export default function PaymentRow({
  expanded,
  onToggle,
  payment,
}: {
  expanded: boolean;
  onToggle: () => void;
  payment: PaymentHistoryEntry;
}) {
  const [copying, setCopying] = useState(false);
  const date = formatPaymentDate(payment.createdAt);
  const amount = `${formatAmount(payment.amount)} BDT`;
  const username = payment.user?.username || "—";
  const email = payment.user?.email || "—";
  const detailsId = `payment-details-${payment._id}`;

  const copyTransactionId = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (!payment.transactionID || copying) return;
    setCopying(true);
    try {
      await navigator.clipboard.writeText(payment.transactionID);
      toast.success("Copied");
    } catch {
      toast.error("Copy failed");
    } finally {
      setCopying(false);
    }
  };

  return (
    <article className={`overflow-hidden rounded-[18px] border bg-default-50 transition-colors duration-150 dark:bg-[#18181b] ${expanded ? "border-primaryColor/55" : "border-default-200 hover:border-default-300 dark:border-white/10 dark:hover:border-white/20"}`}>
      <div className="flex min-h-[88px] items-center gap-3 px-4 py-4 sm:gap-[18px] sm:px-[22px]">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primaryColor/15 text-primaryColor"><ReceiptIcon /></span>
        <div className="grid min-w-0 flex-1 gap-1">
          <span className="text-[11px] font-semibold uppercase tracking-[.08em] text-default-500">Transaction ID</span>
          <div className="flex min-w-0 items-center gap-1.5">
            <button
              aria-controls={detailsId}
              aria-expanded={expanded}
              aria-label={`${expanded ? "Collapse" : "Expand"} payment details for ${payment.transactionID || "payment"}`}
              className="min-w-0 break-all text-left text-sm font-semibold text-primaryColor focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor"
              onClick={onToggle}
              type="button"
            >
              {payment.transactionID || "—"}
            </button>
            <button
              aria-label="Copy transaction ID"
              className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-default-500 transition-colors hover:bg-default-100 hover:text-primaryColor dark:hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor disabled:opacity-40"
              disabled={!payment.transactionID || copying}
              onClick={(event) => void copyTransactionId(event)}
              title="Copy transaction ID"
              type="button"
            >
              <CopyIcon />
            </button>
          </div>
          <button aria-controls={detailsId} aria-expanded={expanded} aria-label={`${expanded ? "Collapse" : "Expand"} payment details for ${payment.transactionID || "payment"}`} className="mt-1 flex items-center gap-2 text-left text-xs text-default-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor lg:hidden" onClick={onToggle} type="button"><TimeIcon />{date}</button>
          <button aria-controls={detailsId} aria-expanded={expanded} aria-label={`${expanded ? "Collapse" : "Expand"} payment details for ${payment.transactionID || "payment"}`} className="mt-1 flex items-center gap-2 text-left text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor sm:hidden" onClick={onToggle} type="button">{amount}</button>
        </div>
        <button aria-controls={detailsId} aria-expanded={expanded} aria-label={`${expanded ? "Collapse" : "Expand"} payment details for ${payment.transactionID || "payment"}`} className="hidden w-[170px] items-center gap-2 text-left text-xs text-default-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor lg:flex" onClick={onToggle} type="button"><TimeIcon />{date}</button>
        <button aria-controls={detailsId} aria-expanded={expanded} aria-label={`${expanded ? "Collapse" : "Expand"} payment details for ${payment.transactionID || "payment"}`} className="hidden w-[110px] shrink-0 justify-end text-left text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor sm:flex" onClick={onToggle} type="button">{amount}</button>
        <button aria-controls={detailsId} aria-expanded={expanded} aria-label={`${expanded ? "Collapse" : "Expand"} payment details for ${payment.transactionID || "payment"}`} className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-default-100 text-default-400 dark:bg-[#27272a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryColor" onClick={onToggle} type="button"><ChevronIcon expanded={expanded} /></button>
      </div>

      <div className={expanded ? "grid grid-cols-1 gap-3 px-4 pb-4 sm:grid-cols-2 sm:px-[22px] sm:pb-[22px] lg:grid-cols-4" : "hidden"} id={detailsId}>
        <DetailTile label="Name" value={username} />
        <DetailTile label="Email" value={email} />
        <DetailTile label="Date" value={date} />
        <DetailTile label="Amount (BDT)" value={formatAmount(payment.amount)} />
      </div>
    </article>
  );
}
