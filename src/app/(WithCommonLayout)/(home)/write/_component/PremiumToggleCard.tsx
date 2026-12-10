function StarIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="m12 2.8 2.75 5.56 6.14.9-4.45 4.34 1.05 6.12L12 16.83l-5.49 2.89 1.05-6.12L3.1 9.26l6.15-.9L12 2.8Z" />
    </svg>
  );
}

export default function PremiumToggleCard({ isPremium, onToggle, disabled = false }: { isPremium: boolean; onToggle: () => void; disabled?: boolean }) {
  return (
    <section className={`rounded-[20px] border p-4 transition-colors ${isPremium ? "border-amber-400/40 bg-gradient-to-br from-amber-400/15 to-primaryColor/10" : "border-default-200 bg-default-50 dark:border-white/10 dark:bg-[#18181b]"}`}>
      <div className="flex items-start gap-3">
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${isPremium ? "bg-amber-400/20 text-amber-400" : "bg-default-100 text-default-500 dark:bg-white/5"}`}>
          <StarIcon />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-bold">Premium post</h2>
          <p className="mt-1 text-xs leading-[18px] text-default-600">
            Only premium members can read it. It appears in Premium Contents.
          </p>
        </div>
      </div>
      <button
        aria-checked={isPremium}
        aria-label="Is it premium?"
        className={`mt-3 inline-flex h-[26px] w-11 items-center rounded-full p-[3px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${isPremium ? "bg-amber-400" : "bg-default-300 dark:bg-[#3f3f46]"}`}
        disabled={disabled}
        onClick={onToggle}
        role="switch"
        type="button"
      >
        <span className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${isPremium ? "translate-x-[18px]" : "translate-x-0"}`} />
      </button>
      <span className="sr-only">{isPremium ? "Yes, it's premium" : "No, it's not premium"}</span>
    </section>
  );
}
