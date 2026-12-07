"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TDashboarRoutes } from "@/src/routes/userRoutes";

const routeIcons: Record<string, string> = {
  Home: "⌂",
  "Profile Management": "☺",
  "Post Management": "✎",
  "News Feed": "☰",
  "Premium Contents": "✦",
  "History Management": "◷",
  Settings: "⚙",
};

export function SidebarMenu({
  routes,
  onNavigate,
}: {
  routes: TDashboarRoutes[];
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const [expandedGroups, setExpandedGroups] = useState(
    () => new Set(routes.filter((route) => route.children).map((route) => route.label)),
  );

  const isCurrentPath = (path?: string) =>
    Boolean(path && (pathname === path || pathname === path.replace(/\/$/, "")));

  const toggleGroup = (label: string) => {
    setExpandedGroups((current) => {
      const next = new Set(current);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  return (
    <nav aria-label="Dashboard sections">
      <ul className="space-y-1">
        {routes.map((route) => {
          const activeChild = route.children?.some((child) => isCurrentPath(child.path)) ?? false;
          const isActive = isCurrentPath(route.path) || activeChild;
          const icon = routeIcons[route.label];
          const iconColor = route.label === "Premium Contents" ? "text-amber-400" : "text-primaryColor";

          return (
            <li key={route.label}>
              {route.children ? (
                <>
                  <button
                    aria-expanded={expandedGroups.has(route.label)}
                    className={`flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-default-100 text-foreground"
                        : "text-default-700 hover:bg-default-100/60 hover:text-foreground"
                    }`}
                    onClick={() => toggleGroup(route.label)}
                    type="button"
                  >
                    {icon && (
                      <span aria-hidden="true" className={`w-4 text-center ${iconColor}`}>
                        {icon}
                      </span>
                    )}
                    {route.label}
                  </button>
                  {expandedGroups.has(route.label) && (
                    <ul className="ml-7 mt-1 space-y-0.5 border-l border-default-200 pl-3 dark:border-white/10">
                      {route.children.map((child) =>
                        child.path ? (
                          <li key={child.path}>
                            <Link
                              aria-current={isCurrentPath(child.path) ? "page" : undefined}
                              className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                                isCurrentPath(child.path)
                                  ? "bg-default-100 text-foreground"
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
                  className={`flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm font-semibold transition-colors ${
                    isCurrentPath(route.path)
                      ? "bg-default-100 text-foreground"
                      : "text-default-700 hover:bg-default-100/60 hover:text-foreground"
                  }`}
                  href={route.path ?? "#"}
                  onClick={onNavigate}
                >
                  {icon && (
                    <span aria-hidden="true" className={`w-4 text-center ${iconColor}`}>
                      {icon}
                    </span>
                  )}
                  {route.label}
                </Link>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
