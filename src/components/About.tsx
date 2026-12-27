import Image from "next/image";
import { MoreLink } from "./MoreLink";
import { SectionHeading } from "./Section";

/** Présentation courte : texte à gauche, photo à droite. */
export function About({ teaser = false }: { teaser?: boolean }) {
  return (
    <section id="apropos" className="border-t border-slate-200 bg-white pb-12 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 lg:gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading title="Une entreprise d’ingénierie technique à Abidjan" />
          <p className="-mt-4 text-slate-700">
            FANGA conçoit, installe et entretient les équipements techniques des entreprises, des administrations et des
            résidences : réseaux informatiques, serveurs, téléphonie, vidéosurveillance, domotique, électricité et solaire.
          </p>
          <p className="mt-4 text-slate-700">
            Nous intervenons pour un équipement isolé comme pour l’ensemble d’un bâtiment. Le même interlocuteur
            suit votre dossier, de la première visite à la maintenance.
          </p>
          {teaser && (
            <MoreLink href="/qui-sommes-nous/">En savoir plus sur FANGA</MoreLink>
          )}
        </div>
        <div className="relative order-first -mx-4 aspect-[3/2] overflow-hidden sm:mx-0 sm:w-full lg:order-none">
          <Image
            src="/images/technicien-reseau.webp"
            alt="Technicien fixant un commutateur dans une baie réseau"
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
