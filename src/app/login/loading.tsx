import Link from "next/link";

export default function LoginLoading() {
  return (
    <main
      aria-busy="true"
      className="flex min-h-screen flex-col bg-background text-foreground"
    >
      <section className="flex flex-1 flex-col items-center justify-center px-5 py-8 sm:py-12">
        <span className="sr-only" role="status">
          Loading sign in
        </span>
        <div className="mb-5 h-20 w-20 animate-pulse rounded-full bg-default-200 sm:mb-6 sm:h-24 sm:w-24" />
        <div className="mb-7 flex w-full max-w-[400px] flex-col items-center gap-3 sm:mb-8">
          <div className="h-8 w-56 animate-pulse rounded-md bg-default-200" />
          <div className="h-4 w-64 animate-pulse rounded-md bg-default-100" />
        </div>

        <div className="w-full max-w-[400px] animate-pulse space-y-5">
          <div className="space-y-2">
            <div className="h-4 w-12 rounded bg-default-200" />
            <div className="h-12 rounded-lg bg-default-100" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-16 rounded bg-default-200" />
            <div className="h-12 rounded-lg bg-default-100" />
          </div>
          <div className="h-12 rounded-lg bg-default-200" />
          <div className="flex items-center gap-3 py-1">
            <div className="h-px flex-1 bg-default-200" />
            <div className="h-3 w-5 rounded bg-default-100" />
            <div className="h-px flex-1 bg-default-200" />
          </div>
          <div className="h-12 rounded-lg bg-default-100" />
          <div className="h-12 rounded-lg bg-default-100" />
          <div className="mx-auto h-4 w-52 rounded bg-default-100" />
        </div>
      </section>

      <footer className="mt-auto px-5 pb-6 pt-2">
        <nav aria-label="Footer" className="flex justify-center gap-6 text-xs text-default-700 sm:text-sm">
          <Link className="hover:text-[#239DDF]" href="/terms">Terms</Link>
          <Link className="hover:text-[#239DDF]" href="/privacy-policy">Privacy</Link>
          <Link className="hover:text-[#239DDF]" href="/about">About</Link>
        </nav>
      </footer>
    </main>
  );
}
