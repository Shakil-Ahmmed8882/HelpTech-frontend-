import type { CSSProperties } from "react";
import Image from "next/image";
import fixyHappy from "@/src/assets/fixy/fixy-happy-on-color.svg";

const PRIMARY_BLUE = "#239DDF";

export interface FixyIconProps {
  size?: number;
  bg?: string;
  badge?: number;
  open?: boolean;
  className?: string;
}

export default function FixyIcon({
  size = 56,
  bg = PRIMARY_BLUE,
  badge,
  open = false,
  className = "",
}: FixyIconProps) {
  const style: CSSProperties = { height: size, width: size, backgroundColor: bg };
  const badgeLabel = badge && badge > 99 ? "99+" : badge;

  return (
    <span
      aria-hidden="true"
      className={`fixy-icon ${className}`.trim()}
      style={style}
    >
      {open ? (
        <svg
          className="fixy-icon__close"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path d="m6.5 6.5 11 11m0-11-11 11" />
        </svg>
      ) : (
        <Image
          alt=""
          className="fixy-icon__glyph"
          height={Math.round(size * 0.72)}
          src={fixyHappy}
          unoptimized
          width={Math.round(size * 0.72)}
        />
      )}
      {badgeLabel ? <span className="fixy-icon__badge">{badgeLabel}</span> : null}
    </span>
  );
}
