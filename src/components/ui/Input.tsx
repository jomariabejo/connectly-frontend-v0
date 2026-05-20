import { InputHTMLAttributes, forwardRef } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, id, className = "", ...props }, ref) => {
    const inputId = id ?? props.name;

    return (
      <div className="w-full">
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-bold text-zd-teal-dark"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={`w-full border px-3 py-2.5 text-[15px] text-zd-teal-dark outline-none transition-colors placeholder:text-zd-muted focus:border-zd-teal focus:ring-2 focus:ring-zd-teal/30 ${
            error ? "border-red-500" : "border-zd-border"
          } ${className}`}
          {...props}
        />
        {error ? (
          <p className="mt-1.5 text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
