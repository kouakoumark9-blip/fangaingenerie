import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { PageShell } from "@/components/PageShell";
import { QuoteBand } from "@/components/QuoteBand";
import { sectors } from "@/data/sectors";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Secteurs",
  description:
    "Entreprises, administrations, hôtels, cliniques, industries et commerces : les solutions techniques adaptées à chaque activité.",
  alternates: { canonical: "/secteurs" },
};

export default function SectorsPage() {
  return (
    <PageShell>
      <PageBanner title="Secteurs" intro="Les travaux les plus demandés selon le type d’établissement." />
      <section className="bg-surface py-10 sm:py-20">
        <ul className="mx-auto grid max-w-6xl gap-4 px-4 sm:grid-cols-2 sm:gap-6">
          {sectors.map((s) => (
            <li key={s.title} className="flex flex-col border border-slate-200 bg-white">
              <div className="p-5">
                <h2 className="text-lg font-bold leading-snug text-ink sm:text-xl">{s.title}</h2>
                <p className="mt-2 text-slate-700">{s.text}</p>
              </div>
              <ul className="mt-auto divide-y divide-slate-200 border-t border-slate-200">
                {services
                  .filter((x) => s.services.includes(x.id))
                  .map((x) => (
                    <li key={x.id}>
                      <Link prefetch={false} href={`/services/${x.id}/`} className="flex items-center justify-between gap-3 px-5 py-3 text-sm font-semibold text-brand hover:bg-surface">
                        {x.title}
                        <ChevronRight className="size-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
      <QuoteBand />
    </PageShell>
  );
}
