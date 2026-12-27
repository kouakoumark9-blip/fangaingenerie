import Image from "next/image";
import Link from "next/link";
import { whatsappLink } from "@/lib/whatsapp";
import { company } from "@/data/company";

/** Accueil : grande photo avec le titre en bas à droite, puis informations pratiques. */
export function Hero() {
  const infos = [
    { label: "Zone d’intervention", value: company.serviceArea },
    { label: "Bureaux", value: company.address.street },
    { label: "Horaires", value: `${company.hours[0].days}, ${company.hours[0].time}` },
  ];

  return (
    <section id="accueil">
      <div className="on-dark relative isolate flex min-h-[clamp(30rem,calc(100svh-9rem),38rem)] items-end sm:min-h-[36rem] overflow-hidden bg-ink text-white lg:min-h-[40rem]">
        <Image
          src="/images/hero-technicien.webp"
          alt="Technicien en casque jaune intervenant sur un boîtier électrique"
          fill
          priority
          sizes="100vw"
          className="anim-photo -z-20 object-cover object-[30%_30%]"
        />
        {/* Dégradé sombre en bas : lisibilité du titre */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/55 to-transparent to-75%" aria-hidden="true" />
        <div className="anim-texte mx-auto w-full max-w-6xl px-4 pb-8 sm:pb-16 sm:text-right">
          <h1 className="max-w-3xl sm:ml-auto text-[1.7rem] font-bold leading-tight sm:text-5xl">
            Ingénierie et infrastructures techniques à Abidjan
          </h1>
          <p className="mt-3 max-w-xl sm:ml-auto sm:mt-4 sm:text-lg">
            Réseaux, télécoms, sécurité électronique, énergie et domotique : étude, installation et maintenance.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:justify-end">
            <Link prefetch={false} href="/contact/" className="bg-brand px-5 py-3 font-semibold hover:bg-brand-dark sm:px-6">
              Demander un devis
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-track-place="hero" className="hidden bg-whatsapp px-6 py-3 font-semibold hover:bg-whatsapp-dark sm:block">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
      <dl className="mx-auto grid max-w-6xl px-4 sm:grid-cols-3 sm:py-7">
        {infos.map((i) => (
          <div key={i.label} className="border-b border-slate-200 flex items-baseline justify-between gap-4 py-3 last:border-b-0 sm:block sm:border-b-0 sm:border-l sm:py-0 sm:pl-6 sm:first:border-l-0 sm:first:pl-0">
            <dt className="text-sm text-slate-600">{i.label}</dt>
            <dd className="text-right text-sm font-semibold text-ink sm:mt-0.5 sm:text-left sm:text-base">{i.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
