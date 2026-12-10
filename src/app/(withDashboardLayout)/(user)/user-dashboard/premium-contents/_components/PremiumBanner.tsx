function StarIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="m12 2.8 2.75 5.56 6.14.9-4.45 4.34 1.05 6.12L12 16.83l-5.49 2.89 1.05-6.12L3.1 9.26l6.15-.9L12 2.8Z" />
    </svg>
  );
}

export default function PremiumBanner({ total }: { total: number }) {
  return (
    <section className="mb-5 flex flex-col justify-between gap-5 rounded-[22px] border border-amber-400/30 bg-gradient-to-br from-amber-400/15 via-amber-300/5 to-primaryColor/10 p-5 sm:flex-row sm:items-center sm:p-6 lg:p-[30px]">
      <div className="min-w-0">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 px-3 py-1 text-xs font-semibold text-amber-400">
          <StarIcon className="h-[13px] w-[13px]" /> Premium member
        </span>
        <h1 className="mt-3 text-[26px] font-extrabold leading-tight tracking-tight sm:text-[30px]">
          Premium Contents
        </h1>
        <p className="mt-1.5 max-w-[560px] text-sm leading-6 text-default-600">
          Exclusive tutorials, in-depth guides and downloadable PDFs for Help Tech Premium members.
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3 rounded-2xl bg-black/10 px-5 py-3 text-center dark:bg-black/30 sm:min-w-[130px] sm:flex-col sm:gap-1 sm:px-6">
        <StarIcon className="h-7 w-7 text-amber-400" />
        <span className="text-sm font-bold tabular-nums">{total}</span>
        <span className="text-xs text-default-500">premium posts</span>
      </div>
    </section>
  );
}
