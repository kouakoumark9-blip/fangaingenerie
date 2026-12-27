/** Titre de section. */
export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-8 max-w-2xl sm:mb-10">
      <h2 className="text-[1.65rem] font-bold leading-tight text-ink sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 text-slate-600">{intro}</p>}
    </div>
  );
}
