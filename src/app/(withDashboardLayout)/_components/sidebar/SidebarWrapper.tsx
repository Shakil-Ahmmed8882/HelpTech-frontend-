"use client";

import Link from "next/link";
import { WriteIcon } from "@/src/assets/icons";
import { useUser } from "@/src/context/user.provider";
import { adminRoutes } from "@/src/routes/adminRoutes";
import { userRoutes } from "@/src/routes/userRoutes";
import { SidebarMenu } from "./SidebarMenu";
import LogoutButton from "./LogoutButton";

export default function SidebarWrapper({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { user } = useUser();
  const isAdmin = user?.role === "admin";
  const routes = isAdmin ? adminRoutes : userRoutes;
  const createPostPath = isAdmin
    ? "/admin-dashboard/create-post"
    : "/user-dashboard/create-post";

  return (
    <aside
      aria-label="Dashboard navigation"
      className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-default-200 bg-background px-4 py-[22px] transition-transform duration-200 dark:border-white/10 lg:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <button
        aria-label="Close dashboard menu"
        className="absolute right-3 top-3 rounded-lg p-2 text-default-500 hover:bg-default-100 lg:hidden"
        onClick={onClose}
        type="button"
      >
        ×
      </button>
      <Link
        className="mx-1 mb-5 flex h-[46px] items-center justify-center gap-2 rounded-xl bg-primaryColor font-semibold text-white"
        href={createPostPath}
        onClick={onClose}
      >
        <WriteIcon className="h-4 w-4" />
        Write
      </Link>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <SidebarMenu onNavigate={onClose} routes={routes} />
      </div>
      <div className="border-t border-default-200 pt-4 dark:border-white/10">
        <LogoutButton />
      </div>
    </aside>
  );
}
