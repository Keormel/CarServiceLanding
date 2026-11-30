"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useLanguage } from "@/components/UI/LanguageProvider";
import Reveal from "@/components/UI/Reveal";
import SectionHeading from "@/components/UI/SectionHeading";
import SkeletonImage from "@/components/UI/SkeletonImage";
import { galleryPhotos } from "@/lib/gallery";

export default function Gallery() {
  const { dictionary } = useLanguage();
  const gallery = dictionary.gallery;
  const [active, setActive] = useState<number | null>(null);
  const total = galleryPhotos.length;

  const close = useCallback(() => setActive(null), []);
  const show = useCallback(
    (step: number) =>
      setActive((current) => (current === null ? current : (current + step + total) % total)),
    [total]
  );

  useEffect(() => {
    if (active === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") show(1);
      if (event.key === "ArrowLeft") show(-1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, show]);

  if (total === 0) return null;

  return (
    <section id="gallery" className="section-pad scroll-mt-20 border-y border-white/10 bg-graphite/[0.45]">
      <div className="container-px">
        <Reveal>
          <SectionHeading eyebrow={gallery.eyebrow} title={gallery.title} align="center" />
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {galleryPhotos.map((src, index) => (
            <Reveal key={src} delay={index * 0.03}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`${gallery.open} ${index + 1}`}
                className="focus-ring group relative block aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10 bg-white/5"
              >
                <SkeletonImage
                  src={src}
                  alt={`${gallery.photoAlt} ${index + 1}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="h-full rounded-none"
                  imageClassName="object-cover transition duration-700 group-hover:scale-105"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={gallery.title}
          onClick={close}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div className="relative h-full max-h-[85vh] w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <Image
              src={galleryPhotos[active]}
              alt={`${gallery.photoAlt} ${active + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            onClick={close}
            aria-label={gallery.close}
            className="focus-ring absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-lg bg-white/10 text-white transition hover:bg-signal"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {total > 1 ? (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  show(-1);
                }}
                aria-label={gallery.previous}
                className="focus-ring absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-lg bg-white/10 text-white transition hover:bg-signal sm:left-4"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  show(1);
                }}
                aria-label={gallery.next}
                className="focus-ring absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-lg bg-white/10 text-white transition hover:bg-signal sm:right-4"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
              <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-lg bg-white/10 px-3 py-1 text-sm font-semibold text-white">
                {active + 1} / {total}
              </p>
            </>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
