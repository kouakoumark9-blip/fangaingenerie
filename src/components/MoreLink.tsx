import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Lien d'action en fin de section : pleine largeur sur mobile. */
export function MoreLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link
      prefetch={false}
      href={href}
      className={`mt-7 flex items-center justify-between gap-3 border px-5 py-3 font-semibold sm:inline-flex ${
        light ? "border-white/60 text-white hover:bg-white hover:text-brand-dark" : "border-brand text-brand hover:bg-brand hover:text-white"
      }`}
    >
      {children}
      <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
    </Link>
  );
}
