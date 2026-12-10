import Link from "next/link";

const perks = ["All premium posts", "PDF download on every post", "Cancel anytime"];

function LockIcon() {
  return (
    <svg aria-hidden="true" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
      <path d="M7 10V7a5 5 0 0 1 10 0v3h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1Zm2 0h6V7a3 3 0 0 0-6 0v3Zm3 4a1.5 1.5 0 0 0-.75 2.8V19h1.5v-2.2A1.5 1.5 0 0 0 12 14Z" />
    </svg>
  );
}

export default function PremiumGate() {
  return (
    <section aria-labelledby="premium-gate-title" className="relative isolate flex min-h-[560px] items-center justify-center overflow-hidden rounded-[22px] px-4 py-8 sm:px-6">
      <div aria-hidden="true" className="absolute inset-0 grid grid-cols-1 gap-4 overflow-hidden p-3 opacity-60 blur-[7px] sm:grid-cols-2 lg:grid-cols-3">
        {["from-sky-900/70 to-indigo-950/70", "from-teal-900/70 to-slate-900/70", "from-violet-900/70 to-pink-950/70"].map((gradient, index) => (
          <div className="min-h-[300px] rounded-[20px] border border-white/10 bg-[#18181b] p-4" key={gradient}>
            <div className={`h-28 rounded-xl bg-gradient-to-br ${gradient}`} />
            <div className="mt-4 h-3 w-2/5 rounded bg-white/15" />
            <div className="mt-5 h-4 w-4/5 rounded bg-white/20" />
            <div className="mt-2 h-4 w-3/5 rounded bg-white/15" />
            <div className="mt-6 h-3 w-1/2 rounded bg-white/10" />
            <span className="sr-only">Decorative premium card {index + 1}</span>
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-[440px] rounded-[24px] border border-amber-400/40 bg-default-50/95 p-6 text-center shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl dark:bg-[#18181b]/95 sm:p-[30px]">
        <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-400">
          <LockIcon />
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight" id="premium-gate-title">Unlock premium contents</h1>
        <p className="mt-2 text-sm leading-6 text-default-600">
          Get every premium tutorial and downloadable PDF with the Premium plan.
        </p>
        <ul className="my-5 grid gap-2 text-left text-sm text-default-700">
          {perks.map((perk) => (
            <li className="flex items-center gap-2.5" key={perk}>
              <svg aria-hidden="true" className="h-4 w-4 shrink-0 text-primaryColor" fill="none" viewBox="0 0 20 20">
                <path d="m4 10 4 4 8-8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              {perk}
            </li>
          ))}
        </ul>
        <Link className="block rounded-xl bg-primaryColor px-5 py-3 text-center font-semibold text-white transition-colors hover:bg-primaryColor/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400" href="/pricing">
          Upgrade, 500 BDT
        </Link>
        <p className="mt-3 text-xs text-default-500">See plan details on the pricing page</p>
      </div>
    </section>
  );
}
