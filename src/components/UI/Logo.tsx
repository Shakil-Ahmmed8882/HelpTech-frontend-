import Link from "next/link";

type LogoProps = {
  size?: number;
  showWordmark?: boolean;
  wordmarkClassName?: string;
  className?: string;
  href?: string;
  onClick?: () => void;
};

export default function Logo({
  size = 32,
  showWordmark = true,
  wordmarkClassName,
  className,
  href,
  onClick,
}: LogoProps) {
  const rootClassName = `inline-flex shrink-0 items-center gap-2 ${className ?? ""}`.trim();
  const mark = (
    <svg
      aria-hidden={showWordmark || href ? true : undefined}
      aria-label={!showWordmark && !href ? "HelpTech" : undefined}
      className="block shrink-0 text-current"
      focusable="false"
      height={size}
      role={!showWordmark && !href ? "img" : undefined}
      viewBox="0 0 64 64"
      width={size}
    >
      <circle cx="32" cy="26" fill="#239DDF" r="20" />
      <path d="M24 40h16v7a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4z" fill="currentColor" />
      <rect fill="currentColor" height="5" rx="2.5" width="12" x="26" y="53" />
      <rect fill="#fff" height="20" rx="2" width="4.5" x="23.5" y="16" />
      <rect fill="#fff" height="20" rx="2" width="4.5" x="36" y="16" />
      <rect fill="#fff" height="4.5" width="10" x="27" y="23.75" />
    </svg>
  );

  const content = showWordmark ? (
    <>
      {mark}
      <span
        className={`font-sans font-bold tracking-[-0.03em] ${wordmarkClassName ?? "text-xl"}`}
      >
        Help<span className="text-[#239DDF]">Tech</span>
      </span>
    </>
  ) : (
    mark
  );

  if (href) {
    return (
      <Link
        aria-label="HelpTech home"
        className={`${rootClassName} rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
        href={href}
        onClick={onClick}
      >
        {content}
      </Link>
    );
  }

  return <span className={rootClassName}>{content}</span>;
}
