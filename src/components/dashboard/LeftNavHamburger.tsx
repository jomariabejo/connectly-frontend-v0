"use client";

interface LeftNavHamburgerProps {
  open: boolean;
  onToggle: () => void;
  controlsId?: string;
}

/** Zendesk Admin Center hamburger — toggles left navigation (Figma LeftNavHamburger). */
export function LeftNavHamburger({
  open,
  onToggle,
  controlsId = "dashboard-left-nav",
}: LeftNavHamburgerProps) {
  return (
    <button
      type="button"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-zd-cyan"
      aria-label={open ? "Close navigation" : "Open navigation"}
      aria-expanded={open}
      aria-controls={controlsId}
      onClick={onToggle}
    >
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden
      >
        {open ? (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        ) : (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        )}
      </svg>
    </button>
  );
}
