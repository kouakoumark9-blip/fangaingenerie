import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { sectors } from "@/data/sectors";
import { SectionHeading } from "./Section";

/** Types de clients : rangées cliquables sur mobile, grille avec texte sur grand écran. */
export function Sectors() {
  return (
    <section className="bg-surface py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading title="Pour quels établissements" />
        <ul className="divide-y divide-slate-200 border border-slate-200 bg-white sm:grid sm:grid-cols-2 sm:gap-6 sm:divide-y-0 sm:border-0 sm:bg-transparent lg:grid-cols-3">
          {sectors.map((s) => (
            <li key={s.title}>
              <Link prefetch={false} href="/secteurs/" className="flex h-full items-center justify-between gap-3 px-4 py-4 hover:text-brand sm:border sm:border-slate-200 sm:bg-white sm:p-5 sm:hover:border-brand">
                <span className="sm:self-start">
                  <span className="block font-semibold sm:font-bold">{s.title}</span>
                  <span className="mt-2 hidden text-slate-600 sm:block">{s.text}</span>
                </span>
                <ChevronRight className="size-5 shrink-0 text-brand sm:hidden" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
