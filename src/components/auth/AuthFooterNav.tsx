"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function AuthFooterNav() {
  const pathname = usePathname();
  const isRegisterHub = pathname === "/register";

  if (isRegisterHub) {
    return (
      <nav className="mt-6 flex justify-center text-xs font-bold text-zd-teal">
        <Link href="/login" className="underline hover:text-zd-teal-dark">
          Sign in
        </Link>
      </nav>
    );
  }

  const isRegisterFlow = pathname?.startsWith("/register");

  return (
    <nav className="mt-6 flex flex-wrap justify-center gap-4 text-xs font-bold text-zd-teal">
      {isRegisterFlow ? (
        <Link href="/register" className="underline hover:text-zd-teal-dark">
          All registration options
        </Link>
      ) : (
        <Link href="/register" className="underline hover:text-zd-teal-dark">
          Create an account
        </Link>
      )}
      <Link href="/login" className="underline hover:text-zd-teal-dark">
        Sign in
      </Link>
    </nav>
  );
}
