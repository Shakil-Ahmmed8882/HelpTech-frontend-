"use client";

import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@nextui-org/dropdown";
import { Avatar } from "@nextui-org/avatar";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { signOut } from "next-auth/react";
import { toast } from "sonner";

import { protectedRoutes } from "@/src/constants";
import { useUser } from "@/src/context/user.provider";
import { logoutFromNavbar } from "@/src/services/authService/navbarLogout.action";

export default function NavbarDropdown() {
  const router = useRouter();
  const pathname = usePathname();
  const { setIsLoading, setUser, user } = useUser();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const dashboardPath = user?.role === "user" ? "/user-dashboard" : "/admin-dashboard";
  const profilePath = user?.role === "user" ? "/user-dashboard/profile" : "/admin-dashboard/profile";
  const followersPath = user?.role === "user" ? "/user-dashboard/followings-followers" : "/admin-dashboard/followings-followers";
  const activityPath = user?.role === "user" ? "/user-dashboard/login-logout-history" : "/admin-dashboard/login-history";

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    let failed = false;

    try {
      await logoutFromNavbar();
    } catch {
      failed = true;
    }

    try {
      await signOut({ redirect: false });
    } catch {
      failed = true;
    }

    setUser(null);
    setIsLoading(false);
    setIsLoggingOut(false);

    if (protectedRoutes.some((route) => pathname.match(route))) {
      router.replace("/");
    } else {
      router.refresh();
    }

    if (failed) toast.error("Some session data could not be cleared. Reload if you still appear signed in.");
  };

  return (
    <Dropdown placement="bottom-end">
      <DropdownTrigger>
        <button
          aria-label="Open account menu"
          className="flex h-10 w-10 items-center justify-center rounded-full ring-offset-background transition hover:ring-2 hover:ring-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          disabled={isLoggingOut}
          type="button"
        >
          <Avatar
            alt={user?.username ? `${user.username} profile` : "Your profile"}
            className="cursor-pointer"
            size="sm"
            src={user?.profilePhoto}
          />
        </button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Account menu" className="min-w-52">
        <DropdownItem key="dashboard" onPress={() => router.push(dashboardPath)}>
          Dashboard
        </DropdownItem>
        <DropdownItem key="profile" onPress={() => router.push(profilePath)}>
          Profile
        </DropdownItem>
        <DropdownItem key="follows" onPress={() => router.push(followersPath)}>
          Followers/Followings
        </DropdownItem>
        <DropdownItem key="activity" onPress={() => router.push(activityPath)}>
          Login/logout activity
        </DropdownItem>
        <DropdownItem
          key="logout"
          className="text-danger"
          color="danger"
          isDisabled={isLoggingOut}
          onPress={handleLogout}
        >
          {isLoggingOut ? "Logging out…" : "Logout"}
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
