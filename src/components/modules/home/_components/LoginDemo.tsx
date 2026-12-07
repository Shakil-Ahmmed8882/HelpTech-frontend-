
import Link from "next/link";

const LoginDemo = () => {
  return (
    <section className="mx-4 mb-7 flex flex-col items-start justify-between gap-4 rounded-2xl border border-primaryColor/40 bg-gradient-to-r from-[#0f3a57] to-[#0b1118] px-5 py-4 sm:mx-10 sm:flex-row sm:items-center sm:px-6">
      <p className="text-sm font-medium text-foreground sm:text-base">
        Sign in now to enjoy personalized recommendations and early access to new releases.
      </p>
      <Link
        className="shrink-0 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black"
        href="/login"
      >
        Sign In Now
      </Link>
    </section>
  );
};
export default LoginDemo
