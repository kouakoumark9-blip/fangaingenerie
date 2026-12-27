import type { Metadata } from "next";
import { Maintenance } from "@/components/Maintenance";
import { PageBanner } from "@/components/PageBanner";
import { PageShell } from "@/components/PageShell";
import { QuoteBand } from "@/components/QuoteBand";
import { SectionHeading } from "@/components/Section";

export const metadata: Metadata = {
  title: "Maintenance et services techniques",
  description:
    "Maintenance préventive et corrective, contrats SLA, assistance sur site et à distance, formation des utilisateurs à Abidjan.",
  alternates: { canonical: "/maintenance" },
};

export default function MaintenancePage() {
  return (
    <PageShell>
      <PageBanner title="Maintenance" intro="Entretien, dépannage et assistance pour vos réseaux, serveurs, systèmes de sécurité et installations électriques." />
      <Maintenance />
      <section className="bg-surface py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading title="Demander un contrat de maintenance" intro="Pour chiffrer un contrat, indiquez-nous :" />
          <ul className="-mt-4 list-disc space-y-2 pl-5 text-slate-700">
            <li>les équipements à couvrir et leur date d’installation ;</li>
            <li>le nombre de sites et leur emplacement ;</li>
            <li>les équipements qui ne peuvent pas rester à l’arrêt ;</li>
            <li>les horaires auxquels un technicien peut intervenir.</li>
          </ul>
        </div>
      </section>
      <QuoteBand text="Demander un contrat ou signaler une panne" href="/contact/?projet=Maintenance%20et%20services%20techniques" />
    </PageShell>
  );
}
