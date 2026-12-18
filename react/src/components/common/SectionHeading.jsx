export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-6 max-w-2xl lg:mb-10">
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-widest text-orange-400 sm:text-sm">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-sm text-zinc-400 sm:text-base">{subtitle}</p>}
    </div>
  );
}
