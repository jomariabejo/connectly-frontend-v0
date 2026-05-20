import Link from "next/link";
import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "outline-dark";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
  /** When set, renders as a Next.js Link with the same visual styles as a button. */
  href?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-zd-cream border-2 border-zd-cream text-zd-teal-dark hover:bg-zd-cream/90",
  secondary:
    "bg-zd-teal border-2 border-zd-teal text-white hover:bg-zd-teal/90",
  outline:
    "bg-transparent border-2 border-zd-cream text-zd-cream hover:bg-zd-cream/10",
  "outline-dark":
    "bg-transparent border-2 border-zd-teal text-zd-teal hover:bg-zd-teal/5",
};

export function Button({
  variant = "primary",
  children,
  className = "",
  href,
  type = "button",
  onClick,
  disabled,
  ...rest
}: ButtonProps) {
  const cn = `inline-flex items-center justify-center px-7 py-2.5 text-[15px] font-bold leading-7 transition-colors ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        className={cn}
        onClick={onClick as MouseEventHandler<HTMLAnchorElement> | undefined}
        aria-disabled={disabled || undefined}
        data-disabled={disabled ? "" : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={cn}
      onClick={onClick}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
}
