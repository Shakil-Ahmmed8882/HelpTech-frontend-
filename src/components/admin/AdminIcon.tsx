import type { ReactNode } from "react";

export type AdminIconName =
  | "home"
  | "user"
  | "users"
  | "edit"
  | "eye"
  | "up"
  | "down"
  | "chat"
  | "doc"
  | "login"
  | "logout"
  | "pin"
  | "phone"
  | "pc"
  | "clock"
  | "card"
  | "coin"
  | "copy"
  | "search"
  | "trash"
  | "check"
  | "block"
  | "plus"
  | "filter"
  | "star";

const paths: Record<AdminIconName, ReactNode> = {
  home: <path d="M3 10.5 12 3l9 7.5M5 9v12h14V9M9 21v-7h6v7" />,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.5 3.6-7 8-7s8 2.5 8 7z" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2 20c0-4 3-6 7-6s7 2 7 6z" /><circle cx="17" cy="9" r="2.5" /><path d="M17 14c3 0 5 1.6 5 5h-4.5c0-2-.6-3.6-2-4.6z" /></>,
  edit: <path d="M4 20l1-5L16 4l4 4L9 19z" />,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" fill="#18181b" /></>,
  up: <path d="M12 5l7 8h-4v6H9v-6H5z" />,
  down: <path d="M12 19l-7-8h4V5h6v6h4z" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  doc: <><path d="M6 3h8l5 5v13H6z" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M9 13h7M9 17h7" fill="none" stroke="currentColor" strokeWidth="2" /></>,
  login: <path d="M10 4h8v16h-8M3 12h11m0 0-4-4m4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />,
  logout: <path d="M14 4H6v16h8M21 12H10m11 0-4-4m4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />,
  pin: <><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" fill="#18181b" /></>,
  phone: <><rect x="7" y="2.5" width="10" height="19" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M11 18h2" fill="none" stroke="currentColor" strokeWidth="2" /></>,
  pc: <><rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M8 20h8m-4-4v4" fill="none" stroke="currentColor" strokeWidth="2" /></>,
  clock: <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="2" /></>,
  card: <><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M3 10h18" fill="none" stroke="currentColor" strokeWidth="2" /></>,
  coin: <><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M9 9.5h4.5a1.8 1.8 0 0 1 0 3.6H9m0 0h5a1.8 1.8 0 0 1 0 3.6H9m0-7.2V17" fill="none" stroke="currentColor" strokeWidth="1.8" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" fill="none" stroke="currentColor" strokeWidth="2" /></>,
  search: <><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="m16 16 5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></>,
  trash: <path d="M6 7h12l-1 14H7zM9 4h6l1 2H8z" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />,
  block: <><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="m6 6 12 12" fill="none" stroke="currentColor" strokeWidth="2.4" /></>,
  plus: <path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z" />,
  filter: <path d="M3 5h18l-7 8v6l-4-2v-4z" />,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />,
};

export function AdminIcon({
  name,
  size = 16,
  className,
}: {
  name: AdminIconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      height={size}
      viewBox="0 0 24 24"
      width={size}
    >
      {paths[name]}
    </svg>
  );
}
