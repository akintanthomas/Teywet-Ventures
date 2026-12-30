import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type SharedProps = {
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
};

type ButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: never;
  };

type LinkButtonProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | "href"> & {
    href: string;
  };

const variantClasses = {
  primary: "border-amber bg-amber text-navy hover:bg-amber-400",
  outline:
    "border-white/40 bg-transparent text-white hover:border-amber hover:text-amber",
};

function buttonClassName(variant: SharedProps["variant"], className?: string) {
  return [
    "inline-flex min-h-12 items-center justify-center rounded px-6 py-3 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber",
    variantClasses[variant ?? "primary"],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button(props: ButtonProps | LinkButtonProps) {
  if ("href" in props && typeof props.href === "string") {
    const {
      href,
      children,
      variant = "primary",
      className,
      ...attributes
    } = props;
    return (
      <Link
        href={href}
        className={buttonClassName(variant, className)}
        {...attributes}
      >
        {children}
      </Link>
    );
  }

  const { children, variant = "primary", className, ...attributes } = props;
  return (
    <button
      className={buttonClassName(variant, className)}
      {...attributes}
    >
      {children}
    </button>
  );
}
