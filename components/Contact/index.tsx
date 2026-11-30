"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ButtonLink } from "@/components/UI/Button";
import { useLanguage } from "@/components/UI/LanguageProvider";
import Reveal from "@/components/UI/Reveal";
import SectionHeading from "@/components/UI/SectionHeading";
import { siteConfig } from "@/lib/site";

export default function Contact() {
  const { dictionary } = useLanguage();
  const contact = dictionary.contact;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    siteConfig.mapQuery
  )}&output=embed`;
  const contacts = [
    {
      icon: MapPin,
      label: contact.labels.address,
      value: siteConfig.address,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.mapQuery)}`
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
            <div className="h-full overflow-hidden rounded-lg border border-white/10 bg-graphite">
              <iframe
                title={contact.mapTitle}
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0 grayscale invert-[0.9] contrast-125 md:h-96 lg:h-full lg:min-h-[28rem]"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
