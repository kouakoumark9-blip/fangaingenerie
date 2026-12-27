import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { About } from "@/components/About";
import { PageBanner } from "@/components/PageBanner";
import { PageShell } from "@/components/PageShell";
import { QuoteBand } from "@/components/QuoteBand";
import { SectionHeading } from "@/components/Section";
import { company } from "@/data/company";
import { processSteps } from "@/data/process";

export const metadata: Metadata = {
  title: "Qui sommes-nous ?",
  description:
    "FANGA, ingénierie et infrastructures multitechniques à Abidjan : nos domaines, nos clients et notre façon de travailler.",
  alternates: { canonical: "/qui-sommes-nous" },
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageBanner
        title="Qui sommes-nous ?"
        intro="Étude, installation et maintenance d’équipements techniques, à Abidjan et dans les environs."
      />
      <About />

      <section className="bg-surface py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="Comment se déroule un projet" />
          <ol className="divide-y divide-slate-200 border-y border-slate-200">
            {processSteps.map((step) => (
              <li key={step.title} className="grid gap-1 py-5 sm:grid-cols-[1fr_2fr] sm:gap-8">
                <h3 className="font-semibold text-ink">{step.title}</h3>
                <p className="text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2">
          <div>
            <h2 className="text-[1.65rem] font-bold leading-tight text-sky sm:text-4xl">Où nous trouver</h2>
            <p className="mt-3 text-slate-600">
              Nos bureaux sont à Cocody Angré. Nous intervenons à {company.serviceArea.replace("et environs", "et dans les environs")}.
            </p>
            <ul className="mt-6 space-y-4 text-slate-800">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  {company.address.street}, {company.address.locality}
                  <br />
                  <span className="text-sm text-slate-600">{company.address.landmark}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                <span className="space-y-1">
                  {company.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="block font-medium hover:underline">
                      {p.display}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                <a href={`mailto:${company.email}`} className="font-medium hover:underline">
                  {company.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                <dl className="flex-1 text-sm">
                  {company.hours.map((h) => (
                    <div key={h.days} className="flex max-w-72 justify-between gap-4 py-0.5">
                      <dt>{h.days}</dt>
                      <dd className="font-semibold">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            </ul>
          </div>
          <div className="relative min-h-72 overflow-hidden">
            <Image src="/services/conseil-audit.webp" alt="Équipe en réunion de travail autour d’une table" fill loading="lazy" sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <QuoteBand />
    </PageShell>
  );
}
