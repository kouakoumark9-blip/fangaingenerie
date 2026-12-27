import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/company";
import { whatsappLink } from "@/lib/whatsapp";
import { ContactForm } from "./ContactForm";
import { SectionHeading } from "./Section";
import { WhatsAppIcon } from "./Icons";


export function Contact({ heading = true }: { heading?: boolean }) {
  return (
    <section id="contact" className="bg-surface py-8 sm:py-16">
      <div className="mx-auto max-w-6xl px-4">
        {heading && <SectionHeading title="Contacts" />}

        <div className="grid gap-5 sm:gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div data-track-place="contact" className="border border-slate-200 bg-white p-5 sm:p-6">
              <h3 className="text-xl font-bold text-ink">Nos coordonnées</h3>
              <ul className="mt-4 space-y-4 text-slate-800">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <address className="not-italic">
                    {company.address.street}, {company.address.locality}
                    <br />
                    <span className="text-sm text-slate-600">{company.address.landmark}</span>
                  </address>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <ul className="space-y-1">
                    {company.phones.map((p) => (
                      <li key={p.tel}>
                        <a href={`tel:${p.tel}`} className="font-semibold text-brand underline-offset-4 hover:underline">
                          {p.display}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <a href={`mailto:${company.email}`} className="break-all font-semibold text-brand underline-offset-4 hover:underline">
                    {company.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <dl className="flex-1 text-sm">
                  {company.hours.map((h) => (
                    <div key={h.days} className="flex max-w-72 justify-between gap-4 py-0.5">
                      <dt>{h.days}</dt>
                      <dd className="font-semibold">{h.time}</dd>
                    </div>
                  ))}
                </dl>
                </li>
              </ul>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-whatsapp px-5 py-3.5 font-bold text-white hover:bg-whatsapp-dark"
                >
                  <WhatsAppIcon className="size-5" />
                  Écrire sur WhatsApp
                </a>
                <a
                  href={`tel:${company.phones[0].tel}`}
                  className="inline-flex items-center justify-center gap-2 bg-brand px-5 py-3.5 font-bold text-white hover:bg-brand-dark"
                >
                  <Phone className="size-5" aria-hidden="true" />
                  Appeler maintenant
                </a>
                <a
                  href={company.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-slate-400 px-5 py-3 text-sm font-bold text-ink hover:bg-slate-50"
                >
                  Voir sur Google Maps
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>

          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
