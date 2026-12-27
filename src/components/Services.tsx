import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { SectionHeading } from "./Section";

/** Cartes photo avec bandeau anthracite. Un clic ouvre la page du domaine. */
export function Services({ heading = true }: { heading?: boolean }) {
  return (
    <section id="services" className={heading ? "bg-surface py-12 sm:py-20" : "bg-white py-10 sm:py-16"}>
      <div className="mx-auto max-w-6xl px-4">
        {heading && <SectionHeading title="Nos domaines d’intervention" />}
        <ul className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.id}>
              <Link href={`/services/${service.id}/`} prefetch={false} className="group flex h-full flex-col border border-slate-200 bg-white hover:border-brand">
                <span className="relative block aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 50vw"
                    className="object-cover"
                  />
                </span>
                <span className="flex min-h-[4.75rem] items-center border-t-4 border-accent bg-brand px-2.5 py-2.5 text-[0.8rem] font-semibold max-[350px]:px-2 max-[350px]:text-[0.68rem] leading-snug sm:px-4 sm:py-3 sm:text-base text-white group-hover:bg-brand-dark">
                  {service.title}
                </span>
                <span className="hidden p-4 text-sm text-slate-600 sm:block">{service.pitch}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
