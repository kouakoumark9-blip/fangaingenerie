import Link from "next/link";

/** Bandeau de titre des pages intérieures (fil d'Ariane + titre). */
export function PageBanner({ title, intro }: { title: string; intro?: string }) {
  return (
    <section className="on-dark bg-navy text-white">
      <div className="anim-texte mx-auto max-w-6xl px-4 py-8 sm:py-14">
        <nav aria-label="Fil d’Ariane" className="text-sm text-blue-100">
          <Link prefetch={false} href="/" className="underline-offset-4 hover:underline">
            Accueil
          </Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <h1 className="mt-2 text-[1.75rem] font-bold leading-tight sm:text-4xl">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-blue-50">{intro}</p>}
      </div>
    </section>
  );
}
