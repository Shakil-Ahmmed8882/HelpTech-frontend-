"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Logo from "@/src/components/UI/Logo";
import { useUser } from "@/src/context/user.provider";
import { confirmPayment, signInForPayment, type PaymentConfirmation } from "@/src/services/payment";

function SuccessIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export default function PaymentResult({ transactionId }: { transactionId: string }) {
  const { setUser } = useUser();
  const [confirmation, setConfirmation] = useState<PaymentConfirmation | null>(null);
  const [checking, setChecking] = useState(true);
  const checkPayment = useCallback(async () => {
    setChecking(true);
    try {
      const result = await confirmPayment(transactionId);
      setConfirmation(result);
      if (result.user) setUser(result.user);
    } catch {
      setConfirmation({ status: "UNKNOWN", message: "The payment status could not be loaded. Please check again." });
    } finally {
      setChecking(false);
    }
  }, [transactionId, setUser]);
  useEffect(() => { void checkPayment(); }, [checkPayment]);
  const isPaid = confirmation?.status === "PAID";
  const failed = confirmation?.status === "FAILED";
  const title = checking ? "Checking your payment" : isPaid ? "Premium access is active" : failed ? "Payment not completed" : "Payment confirmation pending";
  const dashboardHref = confirmation?.user?.role === "admin" ? "/admin-dashboard" : "/user-dashboard";
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground">
      <section
        aria-labelledby="payment-success-title"
        className="w-full max-w-xl rounded-[24px] border border-default-200 bg-default-50 p-6 shadow-xl shadow-black/10 dark:border-white/10 dark:bg-[#18181b] sm:p-9"
      >
        <Logo
          className="mx-auto mb-7 rounded-lg text-default-900 dark:text-zinc-50"
          href="/"
          size={34}
          wordmarkClassName="text-base"
        />

        <div className={`mx-auto mb-4 grid h-[60px] w-[60px] place-items-center rounded-full border ${isPaid ? "border-success/25 bg-success/10 text-success" : "border-default-200 bg-default-100 text-default-600"}`}>
          {isPaid ? <SuccessIcon /> : <span aria-hidden="true" className="text-2xl">{failed ? "!" : "…"}</span>}
        </div>
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
          Payment confirmation
        </p>
        <h1
          className="mt-2 text-center text-2xl font-bold tracking-tight text-default-900 dark:text-zinc-50 sm:text-3xl"
          id="payment-success-title"
        >
          {title}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-center text-sm leading-6 text-default-500 dark:text-zinc-400">
          {checking ? "Checking the verified payment status for your account…" : confirmation?.message}
        </p>

        <dl className="mt-6 rounded-2xl border border-default-200 bg-background/70 p-4 dark:border-white/10 dark:bg-black/20">
          <dt className="text-xs font-medium text-default-500 dark:text-zinc-400">
            Transaction ID
          </dt>
          <dd className="mt-2 break-all font-mono text-sm text-default-900 dark:text-zinc-100">
            {transactionId}
          </dd>
        </dl>

        <div className="mt-6 grid gap-2.5">
          {confirmation?.needsSignIn ? (
            <form action={signInForPayment.bind(null, transactionId)}>
              <button className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white" type="submit">
                Sign in to check your account
              </button>
            </form>
          ) : !isPaid && !failed ? (
            <button className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white disabled:opacity-60" disabled={checking} onClick={() => void checkPayment()} type="button">
              {checking ? "Checking payment…" : "Check payment status"}
            </button>
          ) : failed ? (
            <Link className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white" href="/pricing">Retry payment</Link>
          ) : null}
          <Link
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            href={dashboardHref}
          >
            Go to dashboard <ArrowIcon />
          </Link>
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-default-200 px-5 text-sm font-semibold text-default-700 transition-colors hover:bg-default-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
            href="/"
          >
            Back to HelpTech
          </Link>
        </div>
      </section>
    </main>
  );
}
