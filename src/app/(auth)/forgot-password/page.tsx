"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ApiError, apiRequest } from "@/lib/api";
import type { ForgotPasswordRequest, GenericResponse } from "@/types/auth";

type Mode = "email" | "otp";

export default function ForgotPasswordPage() {
  const [mode, setMode] = useState<Mode>("email");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }
    setLoading(true);
    try {
      const body: ForgotPasswordRequest = { email: email.trim() };
      const path =
        mode === "email"
          ? "/v1/auth/forgot-password/email"
          : "/v1/auth/forgot-password/otp";
      const res = await apiRequest<GenericResponse<string>>(path, {
        method: "POST",
        body: JSON.stringify(body),
      });
      setMessage(res.message);
      setDone(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Request failed.");
    } finally {
      setLoading(false);
    }
  }

  if (done && message) {
    return (
      <div>
        <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark sm:text-3xl">
          Check your email
        </h1>
        <p className="mb-6 text-sm leading-6 text-zd-teal">{message}</p>
        <p className="mb-8 text-sm text-zd-muted">
          {mode === "email"
            ? "If you have an account, use the link in the email to open the reset password page."
            : "If you have an account, enter the verification code on the reset password page."}
        </p>
        <Link
          href="/reset-password"
          className="text-sm font-bold text-zd-teal underline hover:text-zd-teal-dark"
        >
          Go to reset password
        </Link>
        <p className="mt-4 text-center text-sm">
          <Link href="/login" className="font-bold text-zd-teal underline">
            Back to sign in
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark sm:text-3xl">
        Forgot password
      </h1>
      <p className="mb-6 text-sm text-zd-muted">
        We&apos;ll help you reset it. Choose how you want to receive your reset.
      </p>

      <div
        className="mb-6 flex rounded border border-zd-border p-1"
        role="tablist"
        aria-label="Reset method"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "email"}
          className={`flex-1 py-2 text-sm font-bold transition-colors ${
            mode === "email"
              ? "bg-zd-teal text-white"
              : "bg-transparent text-zd-teal-dark hover:bg-zd-gray"
          }`}
          onClick={() => {
            setMode("email");
            setError(null);
          }}
        >
          Email link
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "otp"}
          className={`flex-1 py-2 text-sm font-bold transition-colors ${
            mode === "otp"
              ? "bg-zd-teal text-white"
              : "bg-transparent text-zd-teal-dark hover:bg-zd-gray"
          }`}
          onClick={() => {
            setMode("otp");
            setError(null);
          }}
        >
          Verification code
        </button>
      </div>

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
        {error ? (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" variant="secondary" disabled={loading} className="w-full">
          {loading ? "Sending…" : mode === "email" ? "Send reset link" : "Send code"}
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
