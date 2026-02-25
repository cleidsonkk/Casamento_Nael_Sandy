import { clsx } from "clsx";

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={clsx(
        "rounded-3xl border border-olive-200 bg-white/80 shadow-[0_18px_50px_rgba(21,27,16,0.06)] backdrop-blur",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("p-6 sm:p-7", className)}>{children}</div>;
}
