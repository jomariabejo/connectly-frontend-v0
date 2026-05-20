import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AuthFooterNav } from "@/components/auth/AuthFooterNav";
import { images } from "@/lib/assets";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-zd-gray">
      <header className="border-b border-zd-border bg-white px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2">
            <Image
              src={images.logo}
              alt="Home"
              width={100}
              height={20}
              className="h-5 w-auto"
            />
          </Link>
          <Link
            href="/"
            className="text-sm font-bold text-zd-teal hover:text-zd-teal-dark"
          >
            Back to site
          </Link>
        </div>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-lg border border-zd-border bg-white p-6 shadow-lg sm:p-10">
          {children}
        </div>
        <AuthFooterNav />
      </main>
    </div>
  );
}
