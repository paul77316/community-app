"use client";

import LoginForm from "@/components/auth/LoginForm";
import { useAuthGuard } from "@/lib/hooks/useAuthGuard";

export default function LoginPage() {

  useAuthGuard();

  return <LoginForm />;
  

}