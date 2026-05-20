import Link from "next/link";

export function AuthBackLink({ href = "/register", label = "All registration options" }: { href?: string; label?: string }) {
  return (
    <p className="mb-6">
      <Link
        href={href}
        className="text-sm font-bold text-zd-teal underline hover:text-zd-teal-dark"
      >
        ← {label}
      </Link>
    </p>
  );
}
