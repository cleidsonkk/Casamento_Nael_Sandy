import Link from "next/link";
import { clsx } from "clsx";

type Props = {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Button({ href, onClick, children, variant = "primary", type = "button", disabled }: Props) {
  const className = clsx(
    "inline-flex items-center justify-center rounded-2xl px-5 py-3 min-h-[44px] text-sm font-medium transition",
    "focus:outline-none focus:ring-2 focus:ring-olive-300",
    disabled && "opacity-60 pointer-events-none",
    variant === "primary" && "bg-olive-800 text-white hover:bg-olive-900",
    variant === "ghost" && "border border-olive-200 bg-white text-olive-900 hover:bg-olive-50"
  );

  if (href) return <Link className={className} href={href}>{children}</Link>;
  return <button type={type} className={className} onClick={onClick} disabled={disabled}>{children}</button>;
}
