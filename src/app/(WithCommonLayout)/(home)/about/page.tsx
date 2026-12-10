import Link from "next/link";
import WritePostLink from "@/src/components/modules/write/WritePostLink";

type AboutIconName = "reader" | "write" | "premium" | "vote" | "comment" | "follow" | "arrow";

function AboutIcon({ name, className = "h-6 w-6" }: { name: AboutIconName; className?: string }) {
  const common = {
    "aria-hidden": true as const,
    className,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
  };

  switch (name) {
    case "reader":
      return (
        <svg {...common}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z" />
          <path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20M8 7h8M8 11h8" />
        </svg>
      );
    case "write":
      return (
        <svg {...common}>
          <path d="m4 20 4.5-1 11-11a2.8 2.8 0 0 0-4-4l-11 11L4 20Z" />
          <path d="m13.5 6.5 4 4" />
        </svg>
      );
    case "premium":
      return (
        <svg {...common}>
          <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
          <path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
        </svg>
      );
    case "vote":
      return (
        <svg {...common}>
          <path d="M12 5 19 13h-4v6H9v-6H5z" />
        </svg>
      );
    case "comment":
      return (
        <svg {...common}>
          <path d="M4 5h16v11H9l-5 4z" />
        </svg>
      );
    case "follow":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2 20c0-4 3-6 7-6s7 2 7 6M17 8h5m-2.5-2.5v5" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      );
  }
}

const linkClass =
  "inline-flex min-h-8 items-center gap-2 rounded-md text-sm font-semibold text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none";

export default function AboutPage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-background text-foreground">
      <div className="mx-auto w-full max-w-[1300px] px-4 pb-14 pt-7 sm:px-6 sm:pt-9 lg:px-[42px]">
        <header className="mb-6 mt-2 max-w-[820px]">
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">About HelpTech</p>
          <h1 className="mb-3 mt-2 max-w-[740px] text-[clamp(1.9rem,3.2vw,2.7rem)] font-extrabold leading-[1.08] tracking-[-0.05em] text-default-900 dark:text-zinc-50">
            Your beautiful place to grow your tech knowledge.
          </h1>
          <p className="max-w-[670px] text-sm leading-7 text-default-600 dark:text-zinc-400 sm:text-base">
            HelpTech is a place to read and share practical technology tips, guides and product recommendations.
          </p>
        </header>

        <section aria-label="Ways to use HelpTech" className="grid gap-4 md:grid-cols-2">
          <article className="min-h-[255px] rounded-[21px] border border-default-200/80 bg-default-50 p-5 dark:border-white/10 dark:bg-[#18181b] sm:p-[26px]">
            <span className="mb-4 grid h-12 w-12 place-items-center rounded-[14px] bg-primary/10 text-primary dark:bg-primary/15">
              <AboutIcon name="reader" />
            </span>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-default-500">For readers</p>
            <h2 className="mb-2 mt-1.5 text-xl font-bold leading-tight tracking-[-0.03em] text-default-900 dark:text-zinc-50">
              Find practical technology help.
            </h2>
            <p className="max-w-[480px] text-[13px] leading-[1.6] text-default-600 dark:text-zinc-400">
              Explore tips, guides and product recommendations shared in HelpTech posts.
            </p>
            <Link className={`${linkClass} mt-2`} href="/">
              Explore posts <AboutIcon className="h-3.5 w-3.5" name="arrow" />
            </Link>
          </article>

          <article className="min-h-[255px] rounded-[21px] border border-default-200/80 bg-default-50 p-5 transition-colors hover:border-primary/30 dark:border-white/10 dark:bg-[linear-gradient(145deg,rgba(35,157,223,0.1),#18181b_60%)] sm:p-[26px] motion-reduce:transition-none">
            <span className="mb-4 grid h-12 w-12 place-items-center rounded-[14px] bg-primary/10 text-primary dark:bg-primary/15">
              <AboutIcon name="write" />
            </span>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-default-500">For contributors</p>
            <h2 className="mb-2 mt-1.5 text-xl font-bold leading-tight tracking-[-0.03em] text-default-900 dark:text-zinc-50">
              Share what you have learned.
            </h2>
            <p className="max-w-[480px] text-[13px] leading-[1.6] text-default-600 dark:text-zinc-400">
              Create posts with text, images, categories and tags, then take part in comments and votes.
            </p>
            <WritePostLink className={`${linkClass} mt-2`}>
              Write a post <AboutIcon className="h-3.5 w-3.5" name="arrow" />
            </WritePostLink>
          </article>
        </section>

        <section aria-label="Premium posts and community features" className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3 rounded-[18px] border border-amber-400/25 bg-amber-400/[0.06] p-4 dark:bg-[linear-gradient(100deg,rgba(251,191,36,0.09),rgba(35,157,223,0.06))] sm:gap-4 sm:px-5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-400/15 text-amber-500 dark:text-amber-400">
              <AboutIcon className="h-5 w-5" name="premium" />
            </span>
            <div className="min-w-[180px] flex-1">
              <h2 className="text-sm font-bold text-default-900 dark:text-zinc-50">Free and Premium posts</h2>
              <p className="mt-1 text-xs leading-5 text-default-600 dark:text-zinc-400">
                HelpTech includes free posts and posts for Premium members.
              </p>
            </div>
            <Link
              className="inline-flex min-h-8 items-center gap-2 rounded-md text-xs font-semibold text-amber-700 transition-colors hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:text-amber-300 dark:hover:text-amber-200 motion-reduce:transition-none"
              href="/pricing"
            >
              See Premium access <AboutIcon className="h-3.5 w-3.5" name="arrow" />
            </Link>
          </div>

          <ul aria-label="Community features" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-2 text-[11px] text-default-500 lg:justify-end">
            <li className="inline-flex items-center gap-1.5"><AboutIcon className="h-4 w-4 text-primary" name="vote" />Vote</li>
            <li className="inline-flex items-center gap-1.5"><AboutIcon className="h-4 w-4 text-primary" name="comment" />Comment</li>
            <li className="inline-flex items-center gap-1.5"><AboutIcon className="h-4 w-4 text-primary" name="follow" />Follow</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
