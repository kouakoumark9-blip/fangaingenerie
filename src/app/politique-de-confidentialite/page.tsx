import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment FANGA collecte, utilise et protège les données transmises via son formulaire de devis.",
  alternates: { canonical: "/politique-de-confidentialite" },
};

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalLayout title="Politique de confidentialité">
      <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
        {/* TODO: valeur réelle — faire valider ce texte (loi ivoirienne n° 2013-450 sur la protection des données personnelles, ARTCI ; RGPD pour les visiteurs de l’UE) */}
        Modèle de politique à faire valider par FANGA avant la mise en ligne.
      </p>

      <h2>Responsable du traitement</h2>
      <p>{company.legalName}, {company.address.street}, {company.address.locality} — <a href={`mailto:${company.email}`}>{company.email}</a>.</p>

      <h2>Données collectées</h2>
      <p>Via le formulaire de devis : nom complet, numéro de téléphone, domaine concerné, localisation du site, budget estimatif (facultatif) et description du projet.</p>

      <h2>Finalité et base légale</h2>
      <p>Ces données servent uniquement à répondre à votre demande de devis et à vous recontacter. La base légale est votre consentement, donné en cochant la case prévue à cet effet.</p>

      <h2>Destinataires et sous-traitants</h2>
      <p>Les données sont reçues par {company.name}. L’envoi du message est assuré par le prestataire d’e-mail Resend ; l’hébergement par le prestataire indiqué dans les mentions légales. Aucune donnée n’est vendue ni cédée à des tiers à des fins commerciales.</p>

      <h2>Durée de conservation</h2>
      <p>Les demandes sont conservées le temps nécessaire au traitement de votre projet, puis au maximum 3 ans après le dernier contact, sauf obligation légale contraire. {/* TODO: valeur réelle */}</p>

      <h2>Vos droits</h2>
      <p>Vous pouvez demander l’accès, la rectification ou la suppression de vos données, ou retirer votre consentement, en écrivant à <a href={`mailto:${company.email}`}>{company.email}</a>.</p>

      <h2>Cookies et mesure d’audience</h2>
      <p>Si la mesure d’audience Google Analytics 4 est activée, elle enregistre de façon anonymisée les pages vues et les clics sur les boutons d’appel, WhatsApp et d’envoi du formulaire. Aucun cookie publicitaire n’est utilisé par ce site.</p>

      <h2>Liens externes</h2>
      <p>Les boutons WhatsApp, la carte Google Maps, Facebook et TikTok renvoient vers des services tiers soumis à leurs propres politiques de confidentialité.</p>
    </LegalLayout>
  );
}
