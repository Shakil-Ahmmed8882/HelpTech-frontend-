import Link from "next/link";
import type { LegalDocument } from "./legalDocuments";

function HomeIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="m3 10 9-7 9 7v10H3z" />
      <path d="M9 20v-6h6v6" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export function LegalDocumentPage({ document }: { document: LegalDocument }) {
  const relatedDocument = document.slug === "terms" ? "privacy-policy" : "terms";
  const relatedLabel = document.slug === "terms" ? "Privacy Policy" : "Terms of Service";
  const relatedHref = document.slug === "terms" ? "/privacy-policy" : "/terms";

  return (
    <div className="min-h-[60vh] bg-background px-4 py-7 text-foreground sm:px-6 sm:py-9 lg:px-8">
      <div className="mx-auto w-full max-w-[1240px]">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-default-500">
          <HomeIcon />
          <Link className="rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>Legal</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-medium text-default-700 dark:text-zinc-300">{document.title}</span>
        </nav>

        <header className="mb-5 flex flex-col gap-5 border-b border-default-200 pb-5 dark:border-white/10 sm:mb-6 sm:pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">HelpTech · Legal</p>
            <h1 className="mt-1.5 text-[30px] font-extrabold leading-tight tracking-[-0.045em] sm:text-[34px]">{document.title}</h1>
            <p className="mt-2 max-w-[720px] text-sm leading-6 text-default-600 dark:text-zinc-400">{document.summary}</p>
          </div>

          <p className="flex shrink-0 items-center gap-2.5 text-xs leading-5 text-default-500">
            <span className="text-primary"><ClockIcon /></span>
            <span>Last updated<br /><time dateTime="2026-12-08" className="font-semibold text-default-800 dark:text-zinc-200">{document.lastUpdated}</time></span>
          </p>
        </header>

        <nav aria-label="Legal documents" className="mb-4 flex flex-wrap gap-2 sm:mb-5">
          <Link
            aria-current={document.slug === "privacy-policy" ? "page" : undefined}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${document.slug === "privacy-policy" ? "border-primary/40 bg-primary/10 text-primary" : "border-default-200 text-default-600 hover:border-primary/40 hover:text-primary dark:border-white/10 dark:text-zinc-400"}`}
            href="/privacy-policy"
          >
            Privacy Policy
          </Link>
          <Link
            aria-current={document.slug === "terms" ? "page" : undefined}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${document.slug === "terms" ? "border-primary/40 bg-primary/10 text-primary" : "border-default-200 text-default-600 hover:border-primary/40 hover:text-primary dark:border-white/10 dark:text-zinc-400"}`}
            href="/terms"
          >
            Terms of Service
          </Link>
        </nav>

        <div className="grid items-start gap-4 lg:grid-cols-[238px_minmax(0,1fr)] lg:gap-5">
          <aside className="rounded-[18px] border border-default-200 bg-default-50 p-4 dark:border-white/10 dark:bg-[#18181b] lg:sticky lg:top-24">
            <nav aria-label="Table of contents">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-primary">On this page</h2>
              <ol className="mt-3 grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
                {document.sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      className="flex min-h-9 items-start gap-2 rounded-lg px-2 py-2 text-xs leading-4 text-default-700 transition-colors hover:bg-primary/5 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-zinc-300"
                      href={`#${section.id}`}
                    >
                      <span className="font-mono text-[11px] text-primary">{String(index + 1).padStart(2, "0")}</span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <article aria-label={document.title} className="min-w-0 rounded-[20px] border border-default-200 bg-default-50 px-5 py-3 shadow-sm dark:border-white/10 dark:bg-[#18181b] sm:px-7 sm:py-5">
            {document.sections.map((section, index) => (
              <section
                aria-labelledby={`${section.id}-heading`}
                className="scroll-mt-28 grid grid-cols-[28px_minmax(0,1fr)] gap-3 border-b border-default-200/70 py-4 last:border-b-0 last:pb-1 dark:border-white/[0.075] sm:grid-cols-[34px_minmax(0,1fr)] sm:gap-3.5 sm:py-[18px]"
                id={section.id}
                key={section.id}
              >
                <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-[9px] bg-primary/10 font-mono text-[11px] text-primary sm:h-8 sm:w-8">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h2 className="text-[15px] font-bold leading-5 tracking-[-0.01em] sm:text-base" id={`${section.id}-heading`}>{section.title}</h2>
                  <div className="mt-1.5 grid gap-2.5 text-[13px] leading-[1.7] text-default-600 dark:text-zinc-400">
                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                </div>
              </section>
            ))}

            <div className="mt-4 flex flex-col gap-2 rounded-[13px] border border-primary/20 bg-primary/[0.06] px-4 py-3 text-xs text-primary dark:text-sky-100 sm:flex-row sm:items-center sm:justify-between">
              <span>HelpTech · {document.title} · Last updated {document.lastUpdated}</span>
              <Link className="inline-flex min-h-8 items-center gap-2 font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" href={relatedHref}>
                Read {relatedLabel}<ArrowIcon />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
