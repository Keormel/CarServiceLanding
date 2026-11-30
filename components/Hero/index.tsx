"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { ButtonLink } from "@/components/UI/Button";
import { useLanguage } from "@/components/UI/LanguageProvider";
import { siteConfig } from "@/lib/site";

export default function Hero() {
  const { dictionary } = useLanguage();
  const hero = dictionary.hero;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate min-h-[80svh] overflow-hidden border-b border-white/10 pt-24 md:pt-28"
    >
      <Image
        src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=2400&q=86"
        alt={hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(11,11,11,0.95)_0%,rgba(11,11,11,0.75)_55%,rgba(11,11,11,0.4)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-carbon to-transparent" />

      <div className="container-px flex min-h-[calc(80svh-7rem)] items-center pb-14">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.08] px-3 py-2 text-sm font-semibold text-white/[0.78] backdrop-blur-lg">
            <MapPin className="h-4 w-4 text-signal" aria-hidden="true" />
            {hero.badge}
          </div>

          <h1
            id="hero-title"
            className="text-balance text-4xl font-black leading-[1.05] text-white sm:text-5xl lg:text-7xl"
          >
            {hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/[0.72] sm:text-xl">
            {hero.text}
          </p>

          <ButtonLink
            href={siteConfig.phoneHref}
            size="lg"
            className="mt-9 w-full sm:w-auto"
            icon={<Phone className="h-5 w-5" aria-hidden="true" />}
          >
            {hero.call}: {siteConfig.phone}
          </ButtonLink>

          <div className="mt-10 grid max-w-md grid-cols-2 gap-3">
            {hero.stats.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-white/10 bg-white/[0.08] p-4 backdrop-blur-lg"
              >
                <p className="text-2xl font-black text-white">{item.value}</p>
                <p className="mt-1 text-xs font-semibold text-white/[0.56]">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
