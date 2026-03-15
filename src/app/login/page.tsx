"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#0B0E11] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 justify-center">
            <div className="w-9 h-9 rounded-xl bg-[#3B82F6] flex items-center justify-center">
              <span className="text-white font-bold">H</span>
            </div>
            <span
              className="text-2xl font-bold text-[#F1F5F9]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Homi
            </span>
          </Link>
          <p className="text-[#64748B] text-sm mt-3">Welcome back. Sign in to your account.</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-[#1E2738] bg-[#141820] p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-[#94A3B8] mb-2">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-[#0B0E11] border border-[#1E2738] text-[#F1F5F9] placeholder-[#64748B] text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-[#94A3B8]">Password</label>
                <a href="#" className="text-xs text-[#3B82F6] hover:underline">
                  Forgot password?
                </a>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-[#0B0E11] border border-[#1E2738] text-[#F1F5F9] placeholder-[#64748B] text-sm focus:outline-none focus:border-[#3B82F6] transition-colors"
              />
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setRemember(!remember)}
                className={`w-5 h-5 rounded border flex items-center justify-center transition-colors shrink-0 ${
                  remember
                    ? "bg-[#3B82F6] border-[#3B82F6]"
                    : "border-[#1E2738] bg-[#0B0E11]"
                }`}
              >
                {remember && (
                  <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6l3 3 5-5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
              <span className="text-sm text-[#94A3B8]">Remember me</span>
            </div>

            {/* Error */}
            {error && (
              <div className="px-4 py-3 rounded-xl bg-[#4a1515] border border-[#EF4444]/30 text-sm text-[#EF4444]">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#3B82F6] text-white font-semibold text-sm hover:bg-[#2563EB] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-[#64748B]">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="text-[#3B82F6] hover:underline font-medium">
                Sign up free
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-[#64748B] mt-6">
          By signing in you agree to our{" "}
          <a href="#" className="hover:underline">Terms</a> and{" "}
          <a href="#" className="hover:underline">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
}
