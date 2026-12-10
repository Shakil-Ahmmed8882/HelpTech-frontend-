import type { ReactNode, SVGProps } from "react";

export type ChatIconName =
  | "arrow"
  | "ellipsis"
  | "inbox"
  | "paperclip"
  | "plus"
  | "search"
  | "send"
  | "x";

const iconPaths: Record<ChatIconName, ReactNode> = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  ellipsis: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  inbox: <><path d="M4 5h16v14H4z" /><path d="M4 13h4l1.5 2h5L16 13h4" /></>,
  paperclip: <path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.3 3.3 0 0 1 4.7 4.7L9.5 17a1.7 1.7 0 0 1-2.4-2.4L14 7.7" />,
  plus: <path d="M12 5v14m-7-7h14" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 5 5" /></>,
  send: <><path d="m22 2-7 20-4-9-9-4 20-7Z" /><path d="M22 2 11 13" /></>,
  x: <path d="m6.5 6.5 11 11m0-11-11 11" />,
};

export default function ChatIcon({
  name,
  size = 16,
  ...props
}: SVGProps<SVGSVGElement> & { name: ChatIconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width={size}
      {...props}
    >
      {iconPaths[name]}
    </svg>
  );
}
