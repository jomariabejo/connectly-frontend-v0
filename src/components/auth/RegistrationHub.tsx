"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, KeyboardEvent } from "react";

type RegistrationIntent = "business" | "customer";

function HubCards() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const intent = searchParams.get("intent") as RegistrationIntent | null;

  function go(href: string) {
    router.push(href);
  }

  function onKeyActivate(e: KeyboardEvent, href: string) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      go(href);
    }
  }

  const businessHighlight = intent === "business";
  const customerHighlight = intent === "customer";

  const cardClass = (highlight: boolean) =>
    [
      "w-full rounded-lg border p-5 text-left transition-colors",
      "hover:border-zd-teal hover:bg-zd-mint/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-zd-teal",
      highlight ? "border-zd-teal bg-zd-mint/40 ring-1 ring-zd-teal" : "border-zd-border bg-white",
    ].join(" ");

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark sm:text-3xl">
        Create an account
      </h1>
      <p className="mb-8 text-sm text-zd-muted">
        Choose how you want to use Connectly. You can sign in later if you already have an account.
      </p>

      <div className="flex flex-col gap-4" role="group" aria-label="Registration type">
        <button
          type="button"
          className={cardClass(businessHighlight)}
          onClick={() => go("/register/business")}
          onKeyDown={(e) => onKeyActivate(e, "/register/business")}
          aria-label="Start a business — set up Connectly for your organization"
        >
          <span className="block text-lg font-bold text-zd-teal-dark">Start a business</span>
          <span className="mt-1 block text-sm text-zd-muted">
            Set up Connectly for your organization. After email verification you can create your
            workspace.
          </span>
        </button>

        <button
          type="button"
          className={cardClass(customerHighlight)}
          onClick={() => go("/register/customer")}
          onKeyDown={(e) => onKeyActivate(e, "/register/customer")}
          aria-label="Join as a customer — sign up with a business you already use"
        >
          <span className="block text-lg font-bold text-zd-teal-dark">Join as a customer</span>
          <span className="mt-1 block text-sm text-zd-muted">
            Sign up with a business you already use. You&apos;ll need their organization slug.
          </span>
        </button>
      </div>

      <p className="mt-8 text-center text-sm text-zd-muted">
        Invited by your employer or a business?{" "}
        <Link href="/register/invite" className="font-bold text-zd-teal underline hover:text-zd-teal-dark">
          Complete your invitation
        </Link>
      </p>

      <p className="mt-6 text-center text-sm text-zd-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-zd-teal underline hover:text-zd-teal-dark">
          Sign in
        </Link>
      </p>
    </div>
  );
}

export function RegistrationHub() {
  return (
    <Suspense fallback={<p className="text-sm text-zd-muted">Loading…</p>}>
      <HubCards />
    </Suspense>
  );
}
