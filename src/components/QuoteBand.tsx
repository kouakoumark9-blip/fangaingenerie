import Link from "next/link";
import { company } from "@/data/company";

/** Bandeau de contact en bas de page. */
export function QuoteBand({ text = "Vous avez un projet ou une panne à signaler ?", href = "/contact/" }: { text?: string; href?: string }) {
  return (
    <section className="bg-accent py-9 text-ink">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 px-4 sm:flex-row sm:items-center">
        <p className="text-xl font-bold">
          {text}
          <span className="mt-1 block text-base font-medium">
            Appelez le{" "}
            <a href={`tel:${company.phones[0].tel}`} className="whitespace-nowrap underline underline-offset-4">
              {company.phones[0].display}
            </a>
          </span>
        </p>
        <Link prefetch={false} href={href} className="bg-ink px-6 py-3.5 text-center font-semibold text-white hover:bg-brand-dark">
          Demander un devis
        </Link>
      </div>
    </section>
  );
}
