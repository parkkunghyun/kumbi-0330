"use client";

import Link from "next/link";
import * as React from "react";

type ButtonLinkVariant = "primary" | "outline";

export type ButtonLinkProps = Omit<
  React.ComponentProps<typeof Link>,
  "className"
> & {
  className?: string;
  variant?: ButtonLinkVariant;
};

function cn(...values: Array<string | undefined | null | false>) {
  return values.filter(Boolean).join(" ");
}

export function ButtonLink({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400/60 dark:focus-visible:ring-slate-500/60";

  const variants: Record<ButtonLinkVariant, string> = {
    primary:
      "bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-white/90",
    outline:
      "border border-slate-300 bg-transparent text-slate-900 hover:bg-slate-900/5 dark:border-slate-700 dark:text-white dark:hover:bg-white/10",
  };

  return (
    <Link className={cn(base, variants[variant], className)} {...props}>
      {children}
    </Link>
  );
}

