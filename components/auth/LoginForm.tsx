"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import Input from "../ui/Input";
import Button from "../ui/Button";
import Card from "../ui/Card";

import { login } from "../../lib/api/auth";
import { getErrorMessage } from "../../lib/api";
import { useAuthGuard } from "@/lib/hooks/useAuthGuard";
export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await login({ email, password });

      localStorage.setItem("token", res.token);

      window.location.href = "/user/home";
    } catch (err: unknown) {
      const message = getErrorMessage(err, "Login failed. Please check your credentials.");
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">
          Sign in
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Welcome back to PicklePlace
        </p>
      </div>

      {/* Form */}
      <div className="space-y-5">

        {/* Email */}
        <div>
          <label className="text-sm text-gray-600 mb-1 block">
            Email
          </label>

          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div>
          <label className="text-sm text-gray-600 mb-1 block">
            Password
          </label>

          <Input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Error message */}
        {error && (
          <p className="text-red-500 text-sm">
            {error}
          </p>
        )}

        {/* Submit button */}
        <Button
          onClick={handleLogin}
          disabled={loading}
        >
          {loading
            ? "Signing in..."
            : "Sign in"}
        </Button>
      </div>

      {/* Footer */}
      <p className="text-center text-sm text-gray-500 mt-6">
        Don’t have an account?{" "}
        <span className="text-black font-semibold cursor-pointer">
          Sign up
        </span>
      </p>
    </Card>
  );
}