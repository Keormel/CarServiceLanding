"use client";

import { Clock, ExternalLink, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { ButtonLink } from "@/components/UI/Button";
import { useLanguage } from "@/components/UI/LanguageProvider";
import Reveal from "@/components/UI/Reveal";
import SectionHeading from "@/components/UI/SectionHeading";
import { getMapDirectionsHref, getMapEmbedSrc, siteConfig } from "@/lib/site";

export default function Contact() {
  const { dictionary, locale } = useLanguage();
  const contact = dictionary.contact;
  const mapSrc = getMapEmbedSrc(locale);
  const contacts = [
    {
      icon: MapPin,
      label: contact.labels.address,
      value: siteConfig.address,
      href: siteConfig.map.shareUrl
    },
    {
      icon: Phone,
      label: contact.labels.phone,
      value: siteConfig.phone,
      href: siteConfig.phoneHref
    },
    {
      icon: Mail,
      label: contact.labels.email,
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`
    },
    {
      icon: Clock,
      label: contact.labels.hours,
      value: siteConfig.workingHours,
      href: null
    }
  ];

  return (
    <section id="contact" className="section-pad scroll-mt-20 bg-carbon">
      <div className="container-px">
        <Reveal>
          <SectionHeading eyebrow={contact.eyebrow} title={contact.title} text={contact.text} />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="glass-panel h-full rounded-lg p-5 sm:p-6">
              <ButtonLink
                href={siteConfig.phoneHref}
                size="lg"
                className="w-full text-lg"
                icon={<Phone className="h-5 w-5" aria-hidden="true" />}
              >
                {contact.call}: {siteConfig.phone}
              </ButtonLink>

              <div className="mt-6 grid gap-3">
                {contacts.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <div className="flex items-start gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-4 transition hover:border-signal/[0.45] hover:bg-white/[0.06]">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-signal/[0.12] text-signal">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white/[0.48]">{item.label}</p>
                        <p className="mt-1 text-base font-bold text-white">{item.value}</p>
                      </div>
                    </div>
                  );

                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                      className="focus-ring block rounded-lg"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.label}>{content}</div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative h-full overflow-hidden rounded-lg border border-white/10 bg-graphite">
              <iframe
                key={locale}
                title={contact.mapTitle}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full border-0 md:h-96 lg:h-full lg:min-h-[28rem]"
                allowFullScreen
              />
              <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap justify-end gap-2">
                <a
                  href={siteConfig.map.shareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring pointer-events-auto inline-flex items-center gap-2 rounded-lg border border-white/10 bg-carbon/90 px-4 py-2.5 text-sm font-bold text-white shadow-panel backdrop-blur-md transition hover:border-signal/60"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {contact.openMap}
                </a>
                <a
                  href={getMapDirectionsHref()}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring pointer-events-auto inline-flex items-center gap-2 rounded-lg bg-signal px-4 py-2.5 text-sm font-bold text-white shadow-red-glow transition hover:bg-[#c81627]"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  {contact.route}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
