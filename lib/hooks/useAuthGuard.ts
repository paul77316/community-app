"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getToken } from "@/lib/auth/token";

export function useAuthGuard() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const token = getToken();

    // 🚫 block login page if logged in
    if (token && pathname.startsWith("/login")) {
      router.replace("/dashboard");
      return;
    }

    // 🚫 block dashboard if NOT logged in
    if (!token && pathname.startsWith("/dashboard")) {
      router.replace("/login");
      return;
    }
  }, [pathname, router]);
}