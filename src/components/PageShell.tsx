import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";
import { JsonLd } from "./JsonLd";
import { Motion } from "./Motion";

/** Gabarit commun des pages : en-tête, contenu, pied de page, bouton WhatsApp. */
export function PageShell({ children, jsonLd = false }: { children: React.ReactNode; jsonLd?: boolean }) {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-ink"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">{children}</main>
      <Footer />
      <WhatsAppButton />
      <Motion />
      {jsonLd && <JsonLd />}
    </>
  );
}
