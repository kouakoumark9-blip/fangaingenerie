import { maintenance } from "@/data/services";
import { MoreLink } from "./MoreLink";

/** Maintenance : 4 prestations du roll-up. `teaser` = rappel sur fond bleu (accueil). */
export function Maintenance({ teaser = false }: { teaser?: boolean }) {
  if (!teaser) {
    return (
      <section className="bg-white py-12 sm:py-20">
        <dl className="mx-auto grid max-w-6xl gap-4 px-4 sm:grid-cols-2 sm:gap-6">
          {maintenance.map((m) => (
            <div key={m.title} className="border border-slate-200 border-l-4 border-l-accent p-5">
              <dt className="text-lg font-bold leading-snug text-ink">{m.title}</dt>
              <dd className="mt-2 text-slate-600">{m.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    );
  }
  return (
    <section className="on-dark bg-navy py-12 text-white sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <h2 className="text-[1.65rem] font-bold leading-tight sm:text-4xl">Maintenance</h2>
          <p className="mt-3 text-neutral-200">
            Nous entretenons les équipements que nous installons, ainsi que des installations existantes, après vérification.
          </p>
          <div className="hidden lg:block">
            <MoreLink href="/maintenance/" light>Voir la maintenance</MoreLink>
          </div>
        </div>
        <div>
          <dl className="divide-y divide-white/20 border-y border-white/20">
            {maintenance.map((m) => (
              <div key={m.title} className="py-4">
                <dt className="font-semibold">{m.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-neutral-300">{m.text}</dd>
              </div>
            ))}
          </dl>
          <div className="lg:hidden">
            <MoreLink href="/maintenance/" light>Voir la maintenance</MoreLink>
          </div>
        </div>
      </div>
    </section>
  );
}
