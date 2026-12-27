import type { Metadata } from "next";
import { Gsm } from "@/components/Gsm";
import { PageBanner } from "@/components/PageBanner";
import { PageShell } from "@/components/PageShell";
import { Services } from "@/components/Services";

export const metadata: Metadata = {
  title: "Nos domaines d’expertise",
  description:
    "Réseaux, serveurs et cloud, télécoms, sécurité électronique, domotique, IoT, énergie, conseil et audit à Abidjan.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageShell>
      <PageBanner title="Nos domaines" intro="Sélectionnez un domaine pour consulter le détail des prestations." />
      <Services heading={false} />
      <Gsm />
    </PageShell>
  );
}
