"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { AuthBackLink } from "@/components/auth/AuthBackLink";
import { ApiError, apiGetText, apiRequest } from "@/lib/api";
import type { GenericResponse, ResendVerificationRequest, VerifyOtpRequest } from "@/types/auth";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err" | "form">("idle");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setStatus("form");
      return;
    }
    let cancelled = false;
    (async () => {
      setStatus("loading");
      try {
        const text = await apiGetText(
          `/v1/auth/verify?token=${encodeURIComponent(token)}`
        );
        if (!cancelled) {
          setStatus("ok");
          setMessage(text);
        }
      } catch (e) {
        if (!cancelled) {
          setStatus("err");
          setMessage(e instanceof ApiError ? e.message : "Verification failed.");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token]);

  async function submitOtp(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    setSubmitting(true);
    try {
      const body: VerifyOtpRequest = { email: email.trim(), otp: otp.trim() };
      const res = await apiRequest<GenericResponse<string>>("/v1/auth/verify/otp", {
        method: "POST",
        body: JSON.stringify(body),
      });
      setStatus("ok");
      setMessage(res.message);
    } catch (err) {
      setStatus("form");
      setMessage(err instanceof ApiError ? err.message : "Verification failed.");
    } finally {
      setSubmitting(false);
    }
  }

  async function resendVerification() {
    if (!email.trim()) {
      setMessage("Enter your email to resend the verification message.");
      return;
    }
    setResendMessage(null);
    setResendLoading(true);
    try {
      const body: ResendVerificationRequest = { email: email.trim() };
      const res = await apiRequest<GenericResponse<string>>("/v1/auth/verify/resend", {
        method: "POST",
        body: JSON.stringify(body),
      });
      setResendMessage(res.message);
    } catch (err) {
      setResendMessage(err instanceof ApiError ? err.message : "Could not resend.");
    } finally {
      setResendLoading(false);
    }
  }

  if (status === "form" || (status === "err" && !token)) {
    return (
      <div>
        <AuthBackLink href="/check-email" label="Back to check your inbox" />
        <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark sm:text-3xl">
          Verify your email
        </h1>
        <p className="mb-8 text-sm text-zd-muted">
          Enter the 6-digit code from your activation email, or open the verification link we sent you.
        </p>
        <form onSubmit={submitOtp} className="flex flex-col gap-5">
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
            label="Verification code"
            name="otp"
            inputMode="numeric"
            autoComplete="one-time-code"
            required
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="000000"
          />
          {message ? (
            <p className="text-sm text-red-600" role="alert">
              {message}
            </p>
          ) : null}
          <Button type="submit" variant="secondary" disabled={submitting} className="w-full">
            {submitting ? "Verifying…" : "Verify email"}
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-zd-muted">
          Didn&apos;t receive it?{" "}
          <button
            type="button"
            className="font-bold text-zd-teal underline hover:text-zd-teal-dark"
            disabled={resendLoading}
            onClick={resendVerification}
          >
            {resendLoading ? "Sending…" : "Resend verification email"}
          </button>
        </p>
        {resendMessage ? (
          <p className="mt-3 text-center text-sm text-zd-teal-dark" role="status">
            {resendMessage}
          </p>
        ) : null}
        <p className="mt-6 text-center text-sm">
          <Link href="/login" className="font-bold text-zd-teal underline hover:text-zd-teal-dark">
            Back to sign in
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark sm:text-3xl">
        Email verification
      </h1>
      {status === "loading" ? (
        <p className="text-sm text-zd-teal">Verifying your email…</p>
      ) : status === "ok" ? (
        <>
          <p className="mb-6 text-sm leading-6 text-zd-teal">{message}</p>
          <Link
            href="/login?verified=1"
            className="inline-flex text-sm font-bold text-zd-teal underline hover:text-zd-teal-dark"
          >
            Continue to sign in
          </Link>
        </>
      ) : (
        <>
          <p className="mb-6 text-sm leading-6 text-red-600" role="alert">
            {message}
          </p>
          <Link
            href="/verify-email"
            className="mr-4 text-sm font-bold text-zd-teal underline hover:text-zd-teal-dark"
          >
            Enter verification code
          </Link>
          <Link
            href="/login"
            className="text-sm font-bold text-zd-teal underline hover:text-zd-teal-dark"
          >
            Back to sign in
          </Link>
        </>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<p className="text-sm text-zd-muted">Loading…</p>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
