"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

import { useUser } from "@/src/context/user.provider";
import { usePay } from "@/src/hooks/payment.hook";

const PREMIUM_PRICE_BDT = 500;

const premiumBenefits = [
  "Read posts marked Premium",
  "Open PDFs attached to Premium posts",
  "Show a Premium badge on your account",
];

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

function BenefitCheck() {
  return (
    <svg
      aria-hidden="true"
      className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.9"
      viewBox="0 0 24 24"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function PremiumMark() {
  return (
    <svg
      aria-hidden="true"
      className="h-3.5 w-3.5"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="m12 2.8 2.8 5.7 6.3.9-4.55 4.44 1.08 6.27L12 17.15l-5.63 2.96 1.08-6.27L2.9 9.4l6.3-.92L12 2.8Z" />
    </svg>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <article className="border-t border-default-200 pt-4 first:border-0 first:pt-0 dark:border-white/10">
      <h3 className="text-sm font-semibold text-default-900 dark:text-zinc-50">
        {question}
      </h3>
      <p className="mt-2 text-sm leading-6 text-default-500 dark:text-zinc-400">
        {answer}
      </p>
    </article>
  );
}

export default function PricingPlan() {
  const { user, isLoading: isUserLoading } = useUser();
  const {
    mutate: startPayment,
    data: paymentResponse,
    error: paymentError,
    isPending,
  } = usePay();

  useEffect(() => {
    if (paymentResponse?.url) {
      window.location.assign(paymentResponse.url);
    }
  }, [paymentResponse?.url]);

  const isRedirecting = Boolean(paymentResponse?.url);
  const isStartingPayment = isPending || isRedirecting;
  const dashboardHref = "/user-dashboard";

  return (
    <main className="min-h-screen bg-background px-0 py-4 text-foreground sm:py-6">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[24px] border border-default-200 bg-default-50 px-4 py-5 shadow-sm dark:border-white/10 dark:bg-[#18181b] sm:px-7 sm:py-7 lg:px-10">
          <header className="mb-7 flex items-center justify-between gap-3 border-b border-default-200 pb-4 dark:border-white/10">
            <Link
              aria-label="HelpTech home"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg text-base font-bold tracking-tight text-default-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-zinc-50"
              href="/"
            >
              <Image alt="" height={34} src="/helpTechLogo.png" width={34} />
              <span>HelpTech</span>
            </Link>
            <Link
              className="inline-flex min-h-10 items-center gap-2 rounded-lg px-2 text-sm font-medium text-default-600 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-zinc-300"
              href="/"
            >
              <span className="hidden sm:inline">Back to HelpTech</span>
              <span className="sm:hidden">Home</span>
              <ArrowIcon />
            </Link>
          </header>

          <div className="mx-auto max-w-[1120px]">
            <section className="mb-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
                HelpTech Premium
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-default-900 dark:text-zinc-50 sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
                Read more of what helps.
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-default-500 dark:text-zinc-400 sm:text-base">
                One premium membership for posts marked Premium across HelpTech.
              </p>
            </section>

            <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
              <section
                aria-labelledby="premium-plan-title"
                className="rounded-[22px] border border-amber-400/35 bg-gradient-to-br from-amber-400/[0.08] via-default-50 to-default-50 p-5 shadow-xl shadow-black/10 dark:via-[#18181b] dark:to-[#18181b] sm:p-6"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/[0.08] px-3 py-1.5 text-xs font-semibold text-amber-600 dark:text-amber-300">
                    <PremiumMark />
                    Premium
                  </div>
                  <span className="text-xs text-default-500 dark:text-zinc-400">
                    One plan
                  </span>
                </div>

                <h2 className="sr-only" id="premium-plan-title">
                  HelpTech Premium plan
                </h2>

                <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-7">
                  <ul aria-label="Premium benefits" className="grid gap-3">
                    {premiumBenefits.map((benefit) => (
                      <li
                        className="flex items-start gap-2.5 text-sm text-default-700 dark:text-zinc-200"
                        key={benefit}
                      >
                        <BenefitCheck />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="sm:min-w-[140px] sm:text-right">
                    <p className="text-4xl font-bold leading-none tracking-tight text-default-900 dark:text-zinc-50">
                      {PREMIUM_PRICE_BDT}
                      <span className="ml-1 text-sm font-semibold tracking-normal">
                        BDT
                      </span>
                    </p>
                    <p className="mt-2 text-xs text-default-500 dark:text-zinc-400">
                      One payment
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-default-200 pt-5 dark:border-white/10">
                  {paymentError && user && !user.isPremiumUser ? (
                    <p
                      className="mb-4 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger"
                      role="alert"
                    >
                      We couldn&apos;t start the payment. Check your connection and try again.
                    </p>
                  ) : null}

                  {isUserLoading ? (
                    <div
                      aria-label="Checking account access"
                      className="h-12 animate-pulse rounded-xl bg-default-200 dark:bg-white/10"
                      role="status"
                    />
                  ) : user?.isPremiumUser ? (
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm font-medium text-default-700 dark:text-zinc-200">
                        Premium access is already active on your account.
                      </p>
                      <Link
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        href={dashboardHref}
                      >
                        Go to dashboard <ArrowIcon />
                      </Link>
                    </div>
                  ) : user ? (
                    <button
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-wait disabled:opacity-70"
                      disabled={isStartingPayment}
                      onClick={() => startPayment(PREMIUM_PRICE_BDT)}
                      type="button"
                    >
                      {isStartingPayment ? "Connecting to payment…" : "Continue to payment"}
                      {!isStartingPayment ? <ArrowIcon /> : null}
                    </button>
                  ) : (
                    <Link
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      href="/login"
                    >
                      Sign in to continue to payment <ArrowIcon />
                    </Link>
                  )}

                  <p className="mt-3 text-center text-xs leading-5 text-default-500 dark:text-zinc-400">
                    You&apos;ll continue to the payment provider to complete checkout.
                  </p>
                </div>
              </section>

              <aside
                aria-labelledby="checkout-faq-title"
                className="rounded-[22px] border border-default-200 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] sm:p-6"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
                  Before checkout
                </p>
                <h2
                  className="mt-2 text-xl font-semibold text-default-900 dark:text-zinc-50"
                  id="checkout-faq-title"
                >
                  Good to know
                </h2>
                <div className="mt-5 grid gap-4">
                  <FAQItem
                    answer="Access to posts marked Premium and their available PDF links."
                    question="What does Premium include?"
                  />
                  <FAQItem
                    answer="You’ll continue to the payment provider. Premium access is enabled after payment succeeds."
                    question="How does payment work?"
                  />
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
