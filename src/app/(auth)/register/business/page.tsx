"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthBackLink } from "@/components/auth/AuthBackLink";
import { RegistrationForm } from "@/components/auth/RegistrationForm";
import { apiRequest } from "@/lib/api";
import type { RegisterUserDto, UserResponseDto } from "@/types/auth";

export default function RegisterBusinessPage() {
  const router = useRouter();

  async function register(user: RegisterUserDto) {
    await apiRequest<UserResponseDto>("/v1/auth/registration", {
      method: "POST",
      body: JSON.stringify(user),
    });
    router.push("/check-email");
  }

  return (
    <div>
      <AuthBackLink />
      <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark sm:text-3xl">
        Start your business
      </h1>
      <p className="mb-8 text-sm text-zd-muted">
        Create a Connectly account to run your business. After you verify your email and sign in,
        you&apos;ll create your organization to open the admin dashboard.
      </p>
      <RegistrationForm onSubmit={register} submitLabel="Create account" />
      <p className="mt-6 text-center text-sm text-zd-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-zd-teal underline hover:text-zd-teal-dark">
          Sign in
        </Link>
      </p>
    </div>
  );
}
