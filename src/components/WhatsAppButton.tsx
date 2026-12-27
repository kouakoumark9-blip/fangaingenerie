"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { company } from "@/data/company";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

/**
 * Contact rapide : barre fixe sur mobile, bouton WhatsApp flottant ailleurs.
 * L'ensemble s'efface pendant que la section Contact est à l'écran : il ne peut donc jamais
 * recouvrir les champs ni les boutons d'envoi du formulaire sur mobile.
 */
export function WhatsAppButton() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("contact");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const cell = "flex flex-col items-center justify-center gap-1 py-2 text-xs font-semibold";

  return (
    <>
      {/* Mobile : barre fixe Appeler / WhatsApp / Devis. L'espace réservé évite de masquer le pied de page. */}
      <div className="h-16 bg-navy sm:hidden" aria-hidden="true" />
      <nav
        id="barre-mobile"
        aria-label="Contact rapide"
        className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-slate-200 bg-white text-ink sm:hidden ${hidden ? "invisible" : ""}`}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <a href={`tel:${company.phones[0].tel}`} data-track-place="barre-mobile" className={cell}>
          <Phone className="size-5 text-brand" aria-hidden="true" />
          Appeler
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" data-track-place="barre-mobile" className={`${cell} border-x border-slate-200`}>
          <WhatsAppIcon className="size-5 text-whatsapp" />
          WhatsApp
        </a>
        <Link prefetch={false} href="/contact/" className={`${cell} bg-accent`}>
          <FileText className="size-5" aria-hidden="true" />
          Devis
        </Link>
      </nav>

      <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter avec FANGA sur WhatsApp"
      data-track-place="bouton-flottant"
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden}
      className={`fixed bottom-4 right-4 z-30 hidden size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg ring-2 ring-white transition-opacity duration-200 hover:bg-whatsapp-dark sm:bottom-6 sm:flex sm:right-6 sm:size-16 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <WhatsAppIcon className="size-8" />
    </a>
    </>
  );
}
