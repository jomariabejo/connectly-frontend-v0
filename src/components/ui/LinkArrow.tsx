interface LinkArrowProps {
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export function LinkArrow({ href = "#", children, className = "" }: LinkArrowProps) {
  return (
    <a
      href={href}
      className={`group inline-flex items-end gap-0.5 text-zd-teal font-bold hover:text-zd-teal/80 transition-colors ${className}`}
    >
      <span className="border-b-2 border-zd-teal pb-0.5">{children}</span>
      <span className="text-2xl leading-none mb-0.5" aria-hidden="true">
        →
      </span>
    </a>
  );
}
