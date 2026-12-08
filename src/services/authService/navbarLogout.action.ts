"use server";

import { cookies } from "next/headers";
import { createLoginLogoutHistory } from "@/src/services/login-history";

export async function logoutFromNavbar() {
  // The audit request can be slow or unavailable; clearing auth cookies is the priority.
  void createLoginLogoutHistory({ actionType: "logout" }).catch(() => undefined);
  cookies().delete("accessToken");
  cookies().delete("refreshToken");
}
