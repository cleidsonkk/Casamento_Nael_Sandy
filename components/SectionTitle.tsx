export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div>
      <h1 className="h-serif text-3xl font-semibold text-olive-950 sm:text-4xl">{title}</h1>
      {subtitle ? <p className="mt-2 text-sm text-olive-700">{subtitle}</p> : null}
    </div>
  );
}
