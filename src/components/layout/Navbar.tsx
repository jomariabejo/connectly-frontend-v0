"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Dropdown } from "@/components/ui/Dropdown";
import { images } from "@/lib/assets";

const productItems = [
  { label: "Zendesk for Service", href: "#service" },
  { label: "Zendesk for Sales", href: "#sales" },
  { label: "Sunshine Platform", href: "#sunshine" },
  { label: "Marketplace", href: "#marketplace" },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Pricing", href: "#pricing" },
  { label: "Research", href: "#research" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="bg-zd-teal sticky top-0 z-50 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[90px] items-center justify-between">
            <Link href="/" className="shrink-0">
              <Image
                src={images.logo}
                alt="Zendesk"
                width={100}
                height={20}
                priority
                className="h-5 w-auto brightness-0 invert"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-2 xl:gap-8">
              {navLinks.slice(0, 1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-4 text-[15px] font-bold text-white hover:text-zd-cream transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Dropdown label="Products" items={productItems} />
              {navLinks.slice(1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-4 text-[15px] font-bold text-white hover:text-zd-cream transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden lg:block">
              <Button href="/login" variant="primary">
                Free trial
              </Button>
            </div>

            <button
              type="button"
              className="relative z-[70] lg:hidden p-2 text-white"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-[55] bg-black/40 lg:hidden"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          />
          <nav
            id="mobile-navigation"
            aria-label="Main navigation"
            className="fixed left-0 right-0 top-[90px] bottom-0 z-[60] overflow-y-auto bg-zd-teal shadow-lg lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 pb-8 pt-2 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-1 border-t border-white/20 pt-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-4 py-3 text-[15px] font-bold text-white hover:bg-white/10 rounded"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="px-4 py-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-zd-cream mb-2">Products</p>
                  {productItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-2 text-sm text-white/90 hover:text-white"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
                <div className="px-4 pt-4">
                  <Button
                    href="/login"
                    variant="primary"
                    className="w-full"
                    onClick={() => setMobileOpen(false)}
                  >
                    Free trial
                  </Button>
                </div>
              </div>
            </div>
          </nav>
        </>
      )}
    </>
  );
}
