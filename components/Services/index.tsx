"use client";

import { Cable, Cog, Disc3, Droplets, Gauge, ScanLine, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/components/UI/LanguageProvider";
import SectionHeading from "@/components/UI/SectionHeading";
import Reveal from "@/components/UI/Reveal";

const serviceIcons: LucideIcon[] = [ScanLine, Droplets, Disc3, Wrench, Cable, Gauge, Cog];

export default function Services() {
  const { dictionary } = useLanguage();
  const services = dictionary.services;

  return (
    <section id="services" className="section-pad scroll-mt-20 bg-carbon">
      <div className="container-px">
        <Reveal>
          <SectionHeading eyebrow={services.eyebrow} title={services.title} />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((service, index) => {
            const Icon = serviceIcons[index] ?? Wrench;
            return (
              <Reveal key={service.title} delay={index * 0.035}>
                <article className="h-full rounded-lg border border-white/10 bg-graphite/[0.64] p-5">
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-white/[0.08] text-signal">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-black text-white">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/[0.62]">{service.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
