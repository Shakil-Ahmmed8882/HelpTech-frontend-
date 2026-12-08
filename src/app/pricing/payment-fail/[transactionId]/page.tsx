import Image from "next/image";
import Link from "next/link";

function InfoIcon() {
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
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5m0-8h.01" />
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

export default function PaymentFailed({
  params,
}: {
  params: { transactionId: string };
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-10 text-foreground">
      <section
        aria-labelledby="payment-failed-title"
        className="w-full max-w-xl rounded-[24px] border border-default-200 bg-default-50 p-6 shadow-xl shadow-black/10 dark:border-white/10 dark:bg-[#18181b] sm:p-9"
      >
        <Link
          aria-label="HelpTech home"
          className="mx-auto mb-7 inline-flex items-center gap-2 rounded-lg text-base font-bold tracking-tight text-default-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-zinc-50"
          href="/"
        >
          <Image alt="" height={34} src="/helpTechLogo.png" width={34} />
          HelpTech
        </Link>

        <div className="mx-auto mb-4 grid h-[60px] w-[60px] place-items-center rounded-full border border-danger/25 bg-danger/10 text-danger">
          <InfoIcon />
        </div>
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.15em] text-danger">
          Payment not completed
        </p>
        <h1
          className="mt-2 text-center text-2xl font-bold tracking-tight text-default-900 dark:text-zinc-50 sm:text-3xl"
          id="payment-failed-title"
        >
          You can try again
        </h1>
        <p className="mx-auto mt-3 max-w-md text-center text-sm leading-6 text-default-500 dark:text-zinc-400">
          The payment did not complete. You can retry from the Premium plan page.
        </p>

        <dl className="mt-6 rounded-2xl border border-default-200 bg-background/70 p-4 dark:border-white/10 dark:bg-black/20">
          <dt className="text-xs font-medium text-default-500 dark:text-zinc-400">
            Transaction ID
          </dt>
          <dd className="mt-2 break-all font-mono text-sm text-default-900 dark:text-zinc-100">
            {params.transactionId}
          </dd>
        </dl>

        <div className="mt-6 grid gap-2.5">
          <Link
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            href="/pricing"
          >
            Retry payment <ArrowIcon />
          </Link>
          <Link
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-default-200 px-5 text-sm font-semibold text-default-700 transition-colors hover:bg-default-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/5"
            href="/user-dashboard"
          >
            Back to dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
