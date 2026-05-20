import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zendesk - Champions of Customer Service",
  description:
    "Zendesk makes customer service better. We build software to meet customer needs, set your team up for success, and keep your business in sync.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
