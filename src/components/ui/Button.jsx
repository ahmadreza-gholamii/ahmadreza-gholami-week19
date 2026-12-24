import { forwardRef } from "react";
/* eslint-disable react/prop-types */
const variants = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  secondary:
    "border border-[var(--color-border)] app-surface app-text hover:bg-[var(--color-surface-muted)]",
  danger: "bg-red-600 text-white hover:bg-red-700",
  ghost: "app-muted-text hover:bg-[var(--color-surface-muted)]",
};

const sizes = {
  sm: "px-3 py-2 text-sm",
  md: "px-4 py-2.5 text-sm",
  lg: "px-5 py-3 text-base",
};

const Button = forwardRef(function Button(
  { children, variant = "primary", size = "md", className = "", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] font-semibold disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;
