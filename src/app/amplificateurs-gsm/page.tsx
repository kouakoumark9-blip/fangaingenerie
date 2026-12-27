import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";
import { gsm } from "@/data/gsm";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Amplificateurs de signal GSM 2G, 3G, 4G, 5G à Abidjan",
  description:
    "Étude, installation et mise en service d’amplificateurs de signal GSM 2G, 3G, 4G et 5G : bureaux, hôtels, entrepôts, résidences.",
  alternates: { canonical: "/amplificateurs-gsm" },
};

export default function GsmPage() {
  return (
    <PageShell>
      <section className="on-dark relative isolate flex min-h-[16rem] items-end overflow-hidden bg-ink text-white sm:min-h-[22rem]">
        <Image src="/images/antennes-relais.webp" alt="Antennes-relais de téléphonie mobile" fill priority sizes="100vw" className="anim-photo -z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 to-black/25" aria-hidden="true" />
        <div className="anim-texte mx-auto w-full max-w-6xl px-4 pb-8">
          <nav aria-label="Fil d’Ariane" className="text-sm">
            <Link prefetch={false} href="/" className="underline-offset-4 hover:underline">Accueil</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <Link prefetch={false} href="/services/telecommunications/" className="underline-offset-4 hover:underline">Télécommunications</Link>
          </nav>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{gsm.title}</h1>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:py-16 lg:grid-cols-[2fr_1fr] lg:gap-16">
        <div>
          <p className="text-lg font-medium text-ink">{gsm.intro}</p>

          <h2 className="mt-10 text-2xl font-bold text-ink">Nos prestations</h2>
          <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {gsm.steps.map((step) => (
              <div key={step.title} className="grid gap-2 py-5 sm:grid-cols-2 sm:gap-8">
                <h3 className="font-semibold text-ink">{step.title}</h3>
                <ul className="list-disc space-y-1 pl-5 text-slate-600">
                  {step.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h2 className="mt-10 text-2xl font-bold text-ink">Technologies prises en charge</h2>
          <ul className="mt-4 grid max-w-md grid-cols-4 gap-3">
            {gsm.technologies.map((t) => (
              <li key={t} className="bg-brand py-3 text-center text-lg font-bold text-white">{t}</li>
            ))}
          </ul>

          <h2 className="mt-10 text-2xl font-bold text-ink">Ce que cela change</h2>
          <dl className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {gsm.benefits.map((b) => (
              <div key={b.title} className="grid gap-1 py-4 sm:grid-cols-2 sm:gap-8">
                <dt className="font-semibold text-ink">{b.title}</dt>
                <dd className="text-slate-600">{b.text}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-10 text-2xl font-bold text-ink">Où nous intervenons</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
            {gsm.places.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          <h2 className="mt-10 text-2xl font-bold text-ink">Notre engagement</h2>
          <p className="mt-4 leading-relaxed text-slate-700">
            Nous vous accompagnons de l’étude jusqu’à la mise en service, avec une solution fiable, performante et durable.
          </p>
        </div>

        <aside className="lg:sticky lg:top-32 lg:h-fit">
          <div className="bg-surface p-6">
            <h2 className="text-lg font-bold text-ink">Demander une étude</h2>
            <p className="mt-2 text-sm text-slate-700">Zone d’intervention : {company.serviceArea}.</p>
            <ul className="mt-4 space-y-2">
              {company.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} data-track-place="gsm" className="block border border-brand bg-white px-4 py-3 text-center font-semibold text-brand hover:bg-brand hover:text-white">
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
            <Link
              prefetch={false}
              href={`/contact/?projet=${encodeURIComponent(gsm.projectType)}`}
              className="mt-2 block bg-brand px-5 py-3 text-center font-semibold text-white hover:bg-brand-dark"
            >
              Remplir le formulaire
            </Link>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
