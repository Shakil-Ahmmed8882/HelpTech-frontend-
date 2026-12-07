"use client";

import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger } from "@nextui-org/dropdown";
import { Avatar } from "@nextui-org/avatar";
import { signOut } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import { useUser } from "@/src/context/user.provider";
import { logout } from "@/src/services/authService";

export default function DashboardNavbarDropdown() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, setIsLoading } = useUser();
  const dashboardPath = pathname.startsWith("/admin-dashboard")
    ? "/admin-dashboard"
    : "/user-dashboard";
  const profilePath = pathname.startsWith("/admin-dashboard")
    ? "/admin-dashboard/profile"
    : "/user-dashboard/profile";

  const handleLogout = async () => {
    await logout();
    await signOut({ redirect: false });
    setIsLoading(true);
    router.replace("/");
  };

  return (
    <Dropdown placement="bottom-end">
      <DropdownTrigger>
        <Avatar
          aria-label="Open account menu"
          className="cursor-pointer"
          name={user?.username}
          size="sm"
          src={user?.profilePhoto}
        />
      </DropdownTrigger>
      <DropdownMenu aria-label="Account menu">
        <DropdownItem key="dashboard" onClick={() => router.push(dashboardPath)}>
          Dashboard
        </DropdownItem>
        <DropdownItem key="profile" onClick={() => router.push(profilePath)}>
          Profile
        </DropdownItem>
        <DropdownItem
          key="logout"
          className="text-danger"
          color="danger"
          onClick={handleLogout}
        >
          Logout
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
