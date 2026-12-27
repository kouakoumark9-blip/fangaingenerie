"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { company } from "@/data/company";
import { navLinks } from "@/lib/site";
import { Logo } from "./Logo";

/** En-tête blanc : logo à gauche, menu, burger accessible en mobile. */
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm lg:-top-10">
      {/* Barre de contact : ordinateur seulement, disparaît au défilement */}
      <div className="on-dark hidden h-10 bg-navy text-sm text-white lg:block">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4">
          <p>
            {company.address.street}, {company.address.locality}
          </p>
          <div className="flex gap-8">
            <a href={`mailto:${company.email}`} className="underline-offset-4 hover:underline">{company.email}</a>
            <a href={`tel:${company.phones[0].tel}`} data-track-place="barre-haut" className="font-semibold underline-offset-4 hover:underline">{company.phones[0].display}</a>
          </div>
        </div>
      </div>
      <div className="relative mx-auto flex h-20 max-w-6xl items-center justify-between gap-5 px-4 sm:h-24">
        <Link prefetch={false} href="/" aria-label="FANGA – retour à l’accueil" className="flex shrink-0 items-center">
          <Logo className="h-12 sm:h-16" />
        </Link>

        <nav aria-label="Navigation principale" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-5 whitespace-nowrap xl:gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  prefetch={false}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`border-b-4 py-2 text-[15px] font-semibold hover:text-brand ${isActive(link.href) ? "border-accent text-brand" : "border-transparent text-ink"}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link prefetch={false} href="/contact/" className="hidden shrink-0 whitespace-nowrap bg-accent px-4 py-3 text-[15px] font-semibold text-ink hover:bg-accent-soft xl:block">
          Demander un devis
        </Link>

        <button
          ref={buttonRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-lg text-ink hover:bg-slate-100 lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="menu-mobile" ref={panelRef} className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto bg-white px-4 pb-8 pt-4 sm:top-24 lg:hidden">
          <nav aria-label="Menu mobile">
            <ul className="divide-y divide-slate-200">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    prefetch={false}
                    href={link.href}
                    onClick={close}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`block px-2 py-4 text-base font-bold hover:text-brand ${isActive(link.href) ? "border-l-4 border-accent pl-3 text-ink" : "text-ink"}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link prefetch={false} href="/contact/" onClick={close} className="mt-6 block bg-accent px-4 py-3.5 text-center font-bold text-ink">
            Demander un devis
          </Link>
          <a href={`tel:${company.phones[0].tel}`} data-track-place="menu-mobile" className="mt-3 flex items-center justify-center gap-2 border border-slate-400 px-4 py-3.5 font-semibold text-ink">
            <Phone className="size-5" aria-hidden="true" />
            Appeler {company.phones[0].display}
          </a>
        </div>
      )}
    </header>
  );
}
