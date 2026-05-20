import Link from "next/link";

const isDev = process.env.NODE_ENV === "development";

export default function CheckEmailPage() {
  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold text-zd-teal-dark sm:text-3xl">
        Check your inbox
      </h1>
      <p className="mb-4 text-sm leading-6 text-zd-teal">
        We sent an <strong>account activation</strong> email with a verification link and a
        6-digit code. Use either one before signing in. This is not the same as password reset.
      </p>
      <p className="mb-8 text-sm text-zd-muted">
        Didn&apos;t get the email? Check your spam folder, or enter your code below. After
        verification, sign in to create your organization and access the admin dashboard.
      </p>
      <div className="flex flex-col gap-4 text-sm font-bold">
        <Link
          href="/verify-email"
          className="text-zd-teal underline hover:text-zd-teal-dark"
        >
          Enter verification code
        </Link>
        <Link href="/login" className="text-zd-teal underline hover:text-zd-teal-dark">
          Back to sign in
        </Link>
        <Link href="/register" className="text-zd-teal underline hover:text-zd-teal-dark">
          Use a different email
        </Link>
      </div>
      {isDev ? (
        <p className="mt-8 rounded border border-zd-border bg-zd-mint/30 px-3 py-2 text-xs text-zd-muted">
          Local dev: emails are captured by Mailpit. Open{" "}
          <a
            href="http://localhost:8025"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-zd-teal underline"
          >
            http://localhost:8025
          </a>{" "}
          to read verification and reset messages (SMTP port 1025 must be running).
        </p>
      ) : null}
    </div>
  );
}
