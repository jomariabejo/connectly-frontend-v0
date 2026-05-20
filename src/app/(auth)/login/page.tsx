"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ApiError, apiRequest } from "@/lib/api";
import { setAuthToken } from "@/lib/auth";
import { clearTenantId, setTenants } from "@/lib/tenant";
import type { LoginUserDto } from "@/types/auth";
import type { LoginResponse } from "@/types/platform";

function LoginFormFallback() {
  return <p className="text-sm text-zd-muted">Loading…</p>;
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const banner = searchParams.get("registered")
    ? "Account created. Please check your email to verify before signing in."
    : searchParams.get("reset") === "success"
      ? "Password reset successful. You can sign in now."
      : searchParams.get("verified") === "1"
        ? "Email verified. You can sign in now."
        : null;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const body: LoginUserDto = { email: email.trim(), password };
      const res = await apiRequest<LoginResponse>("/v1/auth/login", {
        method: "POST",
        body: JSON.stringify(body),
      });
      setAuthToken(res.token, res.expiresIn);
      const redirectParam = searchParams.get("redirect");
      if (res.tenants?.length) {
        setTenants(res.tenants);
        if (redirectParam?.startsWith("/")) {
          router.replace(redirectParam);
        } else if (res.suggestedRedirect) {
          router.replace(res.suggestedRedirect);
        } else {
          router.replace("/admin");
        }
      } else {
        clearTenantId();
        if (redirectParam?.startsWith("/admin")) {
          router.replace(redirectParam);
        } else if (res.suggestedRedirect?.startsWith("/admin")) {
          router.replace(res.suggestedRedirect);
        } else {
          router.replace("/admin/setup");
        }
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark sm:text-3xl">
        Sign in
      </h1>
      <p className="mb-8 text-sm text-zd-muted">
        Welcome back. Use the email and password for your account.
      </p>

      {banner ? (
        <p className="mb-6 rounded border border-zd-green/40 bg-zd-mint/50 px-3 py-2 text-sm text-zd-teal-dark">
          {banner}
        </p>
      ) : null}

      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error ? (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" variant="secondary" disabled={loading} className="w-full">
          {loading ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      <div className="mt-6 flex flex-col gap-3 text-center text-sm font-bold sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
        <Link href="/forgot-password" className="text-zd-teal underline hover:text-zd-teal-dark">
          Forgot password?
        </Link>
        <Link href="/register" className="text-zd-teal underline hover:text-zd-teal-dark">
          Create an account
        </Link>
      </div>
      <p className="mt-4 text-center text-xs text-zd-muted">
        Invited as an employee? Use the link in your email or{" "}
        <Link href="/register/invite" className="font-bold text-zd-teal underline">
          complete invitation
        </Link>
        .
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFormFallback />}>
      <LoginForm />
    </Suspense>
  );
}
