"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TDashboarRoutes } from "@/src/routes/userRoutes";
import { AdminIcon, type AdminIconName } from "@/src/components/admin/AdminIcon";
import { SettingsIcon } from "@/src/assets/icons";
import { useChat } from "@/src/chat/ChatProvider";

const routeIcons: Record<string, AdminIconName> = {
  Home: "home",
  "Profile Management": "user",
  "User Management": "users",
  "Post Management": "edit",
  "News Feed": "filter",
  "Premium Contents": "star",
  Chat: "chat",
  "History Management": "clock",
};

export function SidebarMenu({
  routes,
  onNavigate,
}: {
  routes: TDashboarRoutes[];
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const { unreadCount } = useChat();
  const isCurrentPath = (path?: string) =>
    Boolean(path && (pathname === path || pathname === path.replace(/\/$/, "")));

  const activeChildGroup = routes.find((route) =>
    route.children?.some((child) => isCurrentPath(child.path)),
  )?.label;
  const [expandedGroup, setExpandedGroup] = useState<string | null>(activeChildGroup ?? null);

  useEffect(() => {
    setExpandedGroup(activeChildGroup ?? null);
  }, [activeChildGroup]);

  const toggleGroup = (label: string) => {
    setExpandedGroup((current) => current === label ? null : label);
  };

  return (
    <nav aria-label="Dashboard sections">
      <ul className="space-y-1">
        {routes.map((route) => {
          const activeChild = route.children?.some((child) => isCurrentPath(child.path)) ?? false;
          const isActive = isCurrentPath(route.path) || activeChild;
          const iconName = routeIcons[route.label];
          const iconColor = route.label === "Premium Contents" ? "text-amber-400" : "text-primaryColor";

          return (
            <li key={route.label}>
              {route.children ? (
                <>
                  <button
                    className={`flex w-full items-center gap-2.5 rounded-[10px] px-3 py-[9px] text-left text-sm font-semibold ${
                      isActive
                        ? "bg-default-100 text-foreground"
                        : "text-default-700 hover:bg-default-100/60 hover:text-foreground"
                    }`}
                    aria-expanded={expandedGroup === route.label}
                    onClick={() => toggleGroup(route.label)}
                    type="button"
                  >
                    {iconName ? (
                      <span aria-hidden="true" className={`flex w-[18px] items-center justify-center ${iconColor}`}>
                        <AdminIcon name={iconName} size={14} />
                      </span>
                    ) : route.label === "Settings" ? (
                      <SettingsIcon aria-hidden="true" className={`h-[14px] w-[14px] ${iconColor}`} />
                    ) : null}
                    {route.label}
                  </button>
                  {expandedGroup === route.label && (
                    <ul className="mt-0.5 space-y-0.5">
                      {route.children.map((child) =>
                        child.path ? (
                          <li key={child.path}>
                            <Link
                              aria-current={isCurrentPath(child.path) ? "page" : undefined}
                              className={`block rounded-lg py-[7px] pl-[42px] pr-3 text-sm ${
                                isCurrentPath(child.path)
                                  ? "font-semibold text-foreground"
                                  : "text-default-500 hover:bg-default-100/60 hover:text-foreground"
                              }`}
                              href={child.path}
                              onClick={onNavigate}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ) : null,
                      )}
                    </ul>
                  )}
                </>
              ) : route.path ? (
                <Link
                  aria-current={isCurrentPath(route.path) ? "page" : undefined}
                  className={`flex items-center gap-2.5 rounded-[10px] px-3 py-[9px] text-sm font-semibold ${
                    isCurrentPath(route.path)
                      ? "bg-default-100 text-foreground"
                      : "text-default-700 hover:bg-default-100/60 hover:text-foreground"
                  }`}
                  href={route.path ?? "#"}
                  onClick={onNavigate}
                >
                  {iconName ? (
                    <span aria-hidden="true" className={`flex w-[18px] items-center justify-center ${iconColor}`}>
                      <AdminIcon name={iconName} size={14} />
                    </span>
                  ) : route.label === "Settings" ? (
                    <SettingsIcon aria-hidden="true" className={`h-[14px] w-[14px] ${iconColor}`} />
                  ) : null}
                  {route.label}
                  {route.label === "Chat" && unreadCount > 0 ? (
                    <span
                      aria-label={`${unreadCount} unread chat messages`}
                      className="ml-auto inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-semibold leading-none text-white"
                    >
                      {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                  ) : null}
                </Link>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
