import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { MapSection } from "@/components/MapSection";
import { PageBanner } from "@/components/PageBanner";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Contact et devis",
  description:
    "Contactez FANGA à Cocody Angré, Abidjan : téléphone, WhatsApp, e-mail ou formulaire de demande de devis.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell jsonLd>
      <PageBanner title="Contacts" intro="Par téléphone, WhatsApp, e-mail ou avec le formulaire ci-dessous." />
      <Contact heading={false} />
      <MapSection />
    </PageShell>
  );
}
