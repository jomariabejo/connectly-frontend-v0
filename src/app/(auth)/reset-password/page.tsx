"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ApiError, apiRequest } from "@/lib/api";
import { RESET_PASSWORD_REQUIREMENTS, validateResetPassword } from "@/lib/auth";
import type { GenericResponse } from "@/types/auth";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tokenFromUrl = searchParams.get("token");

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setError(null);
  }, [tokenFromUrl]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const pwdErr = validateResetPassword(newPassword);
    if (pwdErr) {
      setError(pwdErr);
      return;
    }

    const token = tokenFromUrl?.trim() || undefined;
    const otpVal = otp.trim() || undefined;
    if (!token && !otpVal) {
      setError("Open the link from your email, or enter the verification code.");
      return;
    }
    if (token && otpVal) {
      setError("Use either the email link or the code — not both.");
      return;
    }

    setLoading(true);
    try {
      const body =
        token != null && token !== ""
          ? { token, newPassword }
          : { otp: otpVal, newPassword };

      await apiRequest<GenericResponse<string>>("/v1/auth/reset-password", {
        method: "POST",
        body: JSON.stringify(body),
      });
      router.push("/login?reset=success");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Reset failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark sm:text-3xl">
        Reset password
      </h1>
      <p className="mb-6 text-sm text-zd-muted">
        Choose a new password. {RESET_PASSWORD_REQUIREMENTS}
      </p>

      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        {!tokenFromUrl ? (
          <Input
            label="Verification code"
            name="otp"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="6-digit code from email"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
          />
        ) : (
          <p className="rounded border border-zd-border bg-zd-gray px-3 py-2 text-sm text-zd-teal">
            Reset link loaded. Enter your new password below.
          </p>
        )}

        <Input
          label="New password"
          name="newPassword"
          type="password"
          autoComplete="new-password"
          required
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <Input
          label="Confirm new password"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        {error ? (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}

        <Button type="submit" variant="secondary" disabled={loading} className="w-full">
          {loading ? "Updating…" : "Update password"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm">
        <Link href="/login" className="font-bold text-zd-teal underline hover:text-zd-teal-dark">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<p className="text-sm text-zd-muted">Loading…</p>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
