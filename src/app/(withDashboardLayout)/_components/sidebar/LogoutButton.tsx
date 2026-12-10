"use client";

import { useUser } from "@/src/context/user.provider";
import { logout } from "@/src/services/authService";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

const LogoutButton = () => {

  const {setIsLoading} = useUser()
  const router = useRouter();
  const handleLogout = async () => {
    await logout();
    await signOut({ redirect: false });
    router.push("/");
    setIsLoading(true)
  };
  return (<button
    className="w-full px-3 text-left text-[17px] font-bold text-danger"
    onClick={handleLogout}
    aria-label="Logout" // Accessible label for screen readers
  >
    Logout
  </button>
  
  );
};

export default LogoutButton;
