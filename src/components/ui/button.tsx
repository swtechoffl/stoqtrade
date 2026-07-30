import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "dark";
type Size = "md" | "lg";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  icon?: ReactNode;
};

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
};

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-[0_8px_30px_-8px_color-mix(in_srgb,var(--primary)_70%,transparent)] hover:shadow-[0_12px_40px_-6px_color-mix(in_srgb,var(--primary)_80%,transparent)] hover:-translate-y-0.5",
  secondary:
    "bg-surface text-foreground border border-border-soft hover:border-primary/40 hover:-translate-y-0.5",
  ghost: "bg-transparent text-foreground hover:bg-surface-muted",
  dark: "bg-dark text-white hover:-translate-y-0.5 hover:shadow-[0_12px_40px_-8px_rgba(15,23,42,0.5)]",
};

const sizeClasses: Record<Size, string> = {
  md: "text-sm px-5 py-2.5 gap-2",
  lg: "text-base px-7 py-3.5 gap-2.5",
};

function classes(variant: Variant, size: Size, className?: string) {
  return cn(
    "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 ease-out focus-ring whitespace-nowrap",
    variantClasses[variant],
    sizeClasses[size],
    className
  );
}

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = "primary", size = "md", className, children, icon, ...rest } = props;

  if ("href" in props && props.href) {
    const { href, target, rel } = rest as { href: string; target?: string; rel?: string };
    return (
      <Link href={href} target={target} rel={rel} className={classes(variant, size, className)}>
        {children}
        {icon}
      </Link>
    );
  }

  return (
    <button className={classes(variant, size, className)} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
      {icon}
    </button>
  );
}
