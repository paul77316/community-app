"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProtectedError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    console.error("Protected route error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-6">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
          <span className="text-2xl">⚠</span>
        </div>
        <h2 className="text-2xl font-bold text-slate-900">
          Something went wrong
        </h2>
        <p className="text-sm text-slate-500">
          We hit an unexpected error loading this page.
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={() => unstable_retry()}
            className="bg-slate-900 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-slate-800 transition-all"
          >
            Try again
          </button>
          <button
            onClick={() => router.push("/user/home")}
            className="text-slate-400 text-xs font-bold uppercase tracking-widest hover:text-slate-600 transition-colors"
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
}
