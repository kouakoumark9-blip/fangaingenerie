import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";
import { navLinks, withBase } from "@/lib/site";
import { Logo } from "./Logo";

/** Pied de page en trois blocs : logo + navigation, téléphones, e-mail + adresse ; puis ligne de bas de page. */
export function Footer() {
  const { facebook, tiktok } = company.social;
  const socials = [
    facebook && { label: "Facebook", href: facebook },
    tiktok && { label: "TikTok", href: tiktok },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer className="on-dark border-t-4 border-accent bg-navy text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-5 xl:gap-8">
        <Logo light className="h-14 shrink-0 self-start lg:self-auto" />

        <nav aria-label="Liens rapides" className="border-t border-white/15 pt-6 lg:border-0 lg:pt-0">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1 whitespace-nowrap text-sm font-medium sm:grid-cols-[auto_auto_auto] sm:justify-start sm:gap-x-10 lg:gap-x-4 xl:gap-x-6">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link prefetch={false} href={l.href} className="inline-block py-1.5 underline-offset-4 hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-3 border-t border-white/15 pt-6 text-sm lg:border-0 lg:pt-0">
          <Phone className="mt-1.5 size-4 shrink-0 text-accent lg:hidden xl:block" aria-hidden="true" />
          <ul className="whitespace-nowrap font-medium">
            {company.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="inline-block py-1 underline-offset-4 hover:underline">
                  {p.display}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 text-sm">
          <p className="flex gap-3">
            <Mail className="mt-0.5 size-4 shrink-0 text-accent lg:hidden xl:block" aria-hidden="true" />
            <a href={`mailto:${company.email}`} className="font-medium underline-offset-4 hover:underline">
              {company.email}
            </a>
          </p>
          <p className="flex gap-3 text-neutral-300">
            <MapPin className="mt-0.5 size-4 shrink-0 text-accent lg:hidden xl:block" aria-hidden="true" />
            <span>
              {company.address.street}, <span className="whitespace-nowrap">{company.address.locality}</span>
            </span>
          </p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-sm text-neutral-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {company.name} — Tous droits réservés.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li>
              <a href={withBase("/mentions-legales/")} className="underline-offset-4 hover:underline">
                Mentions légales
              </a>
            </li>
            <li>
              <a href={withBase("/politique-de-confidentialite/")} className="underline-offset-4 hover:underline">
                Confidentialité
              </a>
            </li>
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
