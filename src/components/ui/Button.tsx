import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "onDark" | "sun";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-deep",
  secondary:
    "bg-transparent text-ink border border-line hover:border-brand hover:text-brand",
  ghost:
    "bg-transparent text-white border border-white/40 hover:bg-white/10",
  sun: "bg-sun text-navy-deep hover:bg-sun-deep",
  onDark: "bg-white text-navy-deep hover:bg-white/90",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

type ButtonAsButton = CommonProps & {
  href?: undefined;
} & ComponentProps<"button">;

function hasDisplayOverride(className: string) {
  return /\b(hidden|block|inline-block|inline|flex|inline-flex|grid|contents)\b/.test(
    className,
  );
}

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonAsLink | ButtonAsButton) {
  const display = hasDisplayOverride(className) ? "" : "inline-flex";
  const classes = [
    display,
    "items-center justify-center gap-2 min-h-11 rounded-full px-6 py-2.5 text-sm font-bold tracking-wide whitespace-nowrap transition duration-200",
    variants[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in props && props.href) {
    const { href, ...rest } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ComponentProps<"button">;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
