import { clsx } from "clsx";

export function Badge({
  children,
  variant = "soft"
}: {
  children: React.ReactNode;
  variant?: "soft" | "solid";
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        variant === "soft" && "border border-olive-200 bg-olive-50 text-olive-900",
        variant === "solid" && "bg-olive-800 text-white"
      )}
    >
      {children}
    </span>
  );
}
