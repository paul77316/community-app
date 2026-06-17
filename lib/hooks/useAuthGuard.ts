"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

const PUBLIC_PATHS = ["/login", "/register"];

export function useAuthGuard() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const isPublicPath = PUBLIC_PATHS.some((p) => pathname.startsWith(p));

    if (token && isPublicPath) {
      router.replace("/user/home");
      return;
    }

    if (!token && !isPublicPath) {
      router.replace("/login");
      return;
    }
  }, [pathname, router]);
}