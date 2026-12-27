import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { company } from "@/data/company";
import { gsm } from "@/data/gsm";
import { services } from "@/data/services";
import { whatsappLink } from "@/lib/whatsapp";
import { PageShell } from "@/components/PageShell";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) return {};
  return {
    title: `${service.title} à Abidjan`,
    description: `${service.title} à Abidjan avec FANGA : ${service.pitch}`.slice(0, 155),
    alternates: { canonical: `/services/${service.id}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) notFound();
  const others = services.filter((s) => s.id !== service.id);
  const message = `Bonjour FANGA, je souhaite un devis pour : ${service.title}.`;

  return (
    <PageShell>
      <section className="relative isolate flex min-h-[16rem] items-end overflow-hidden bg-ink text-white on-dark sm:min-h-[22rem]">
        <Image src={service.image} alt={service.imageAlt} fill priority sizes="100vw" className="anim-photo -z-20 object-cover object-[50%_30%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 to-black/25" aria-hidden="true" />
        <div className="anim-texte mx-auto w-full max-w-6xl px-4 pb-8">
          <nav aria-label="Fil d’Ariane" className="text-sm">
            <Link prefetch={false} href="/" className="underline-offset-4 hover:underline">Accueil</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <Link prefetch={false} href="/services/" className="underline-offset-4 hover:underline">Nos domaines</Link>
          </nav>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{service.title}</h1>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:py-16 lg:grid-cols-[2fr_1fr] lg:gap-16">
        <div>
          <p className="text-lg font-medium text-ink">{service.intro}</p>

          <h2 className="mt-10 text-2xl font-bold text-ink">Prestations</h2>
          <dl className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {service.scope.map((item) => (
              <div key={item.title} className="grid gap-1 py-4 sm:grid-cols-2 sm:gap-8">
                <dt className="font-semibold text-ink">{item.title}</dt>
                <dd className="text-slate-600">{item.text}</dd>
              </div>
            ))}
          </dl>
          {service.id === "telecommunications" && (
            <Link prefetch={false} href={gsm.href} className="mt-5 inline-block font-semibold text-brand underline underline-offset-4 hover:text-brand-dark">
              Voir le détail des amplificateurs GSM
            </Link>
          )}

          <h2 className="mt-10 text-2xl font-bold text-ink">Comment nous procédons</h2>
          {service.details.map((para) => (
            <p key={para.slice(0, 24)} className="mt-4 leading-relaxed text-slate-700">{para}</p>
          ))}

          <h2 className="mt-10 text-2xl font-bold text-ink">Questions fréquentes</h2>
          {service.faq.map((item) => (
            <div key={item.q} className="mt-5">
              <h3 className="font-semibold text-ink">{item.q}</h3>
              <p className="mt-1 leading-relaxed text-slate-700">{item.a}</p>
            </div>
          ))}
        </div>

        <aside className="space-y-8 lg:sticky lg:top-32 lg:h-fit">
          <div className="bg-surface p-6">
            <h2 className="text-lg font-bold text-ink">Demander un devis</h2>
            <p className="mt-2 text-sm text-slate-700">Zone d’intervention : {company.serviceArea}.</p>
            <Link
              href={`/contact/?projet=${encodeURIComponent(service.title)}`}
              prefetch={false}
              className="mt-5 block bg-brand px-5 py-3 text-center font-semibold text-white hover:bg-brand-dark"
            >
              Remplir le formulaire
            </Link>
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              data-track-place="service"
              className="mt-3 block bg-whatsapp px-5 py-3 text-center font-semibold text-white hover:bg-whatsapp-dark"
            >
              Écrire sur WhatsApp
            </a>
            <a href={`tel:${company.phones[0].tel}`} className="mt-3 block py-2 text-center font-semibold text-brand underline underline-offset-4">
              {company.phones[0].display}
            </a>
          </div>
          <nav aria-label="Autres domaines">
            <h2 className="font-bold text-ink">Autres domaines</h2>
            <ul className="mt-2 divide-y divide-slate-200">
              {others.map((s) => (
                <li key={s.id}>
                  <Link href={`/services/${s.id}/`} prefetch={false} className="block py-2.5 text-sm text-slate-700 hover:text-brand hover:underline">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </PageShell>
  );
}
