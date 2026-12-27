import Image from "next/image";
import { gsm } from "@/data/gsm";
import { MoreLink } from "./MoreLink";
import { SectionHeading } from "./Section";

/** Rappel de l'offre « amplificateurs GSM » (accueil et page des domaines). */
export function Gsm() {
  return (
    <section className="border-t border-slate-200 bg-white pb-12 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 lg:gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative -mx-4 aspect-[3/2] overflow-hidden sm:mx-0 sm:w-full">
          <Image
            src="/images/appel-bureau.webp"
            alt="Femme au téléphone à son bureau"
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <SectionHeading title="Le téléphone capte mal chez vous ?" />
          <p className="-mt-4 text-slate-700">{gsm.intro}</p>
          <p className="mt-4 text-slate-700">
            Nous mesurons d’abord le signal sur place, puis nous posons les antennes et l’amplificateur, et nous testons la couverture avec vous.
          </p>
          <MoreLink href={gsm.href}>Voir les amplificateurs GSM</MoreLink>
        </div>
      </div>
    </section>
  );
}
