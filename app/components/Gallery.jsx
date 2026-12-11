"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Reveal from "@/app/components/Reveal";

const GALLERY_IMAGES = [
  {
    src: "/images/SKYENTRANCE.jpeg",
    alt: "The Sky Yard courtyard entrance at twilight with stone arch and palm trees",
    title: "Courtyard Arrival",
    category: "Entrance",
    span: "min-[820px]:col-span-7 min-[820px]:row-span-2 aspect-[4/3] min-[820px]:aspect-auto min-[820px]:min-h-[460px]",
  },
  {
    src: "/images/SKYBAR.jpeg",
    alt: "Fluted mint green bar counter with warm pendant globes and illuminated shelving",
    title: "The Fluted Mint Bar",
    category: "Bar",
    span: "min-[820px]:col-span-5 aspect-[4/3] min-[820px]:min-h-[220px]",
  },
  {
    src: "/images/SKYLOUNGE.jpeg",
    alt: "Open-sided Sky Yard Lounge pavilion with woven rattan chairs and green fluted backdrop",
    title: "Pavilion Lounge",
    category: "Lounge",
    span: "min-[820px]:col-span-5 aspect-[4/3] min-[820px]:min-h-[220px]",
  },
  {
    src: "/images/SKYFINEDINE.jpeg",
    alt: "Twilight garden walkway with curtained private cabanas and stone archway",
    title: "Cabana Walkway",
    category: "Cafe & Cabanas",
    span: "min-[820px]:col-span-4 aspect-[4/3]",
  },
  {
    src: "/images/SKYBAR2.jpeg",
    alt: "Wide view of the Sky Yard Restaurant fluted ivory grey arch and bar counter",
    title: "The Ivory Archway",
    category: "Interiors",
    span: "min-[820px]:col-span-4 aspect-[4/3]",
  },
  {
    src: "/images/SKYFINEDINE1.jpeg",
    alt: "Outdoor pergola dining and lounge seating under warm evening lights",
    title: "Courtyard Pergola Dining",
    category: "Fine Dining",
    span: "min-[820px]:col-span-4 aspect-[4/3]",
  },
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = () => setSelectedIndex(null);

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_IMAGES.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  const activeImage =
    selectedIndex !== null ? GALLERY_IMAGES[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-[#EDE6E1] py-20 sm:py-24 min-[1024px]:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 min-[820px]:px-12 min-[1280px]:px-16">
        <Reveal delay={0} className="flex flex-col gap-4 pb-12 min-[820px]:flex-row min-[820px]:items-end min-[820px]:justify-between">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6C824B]">
              Visual Tour
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-[1.12] text-[#25311F] sm:text-4xl min-[1194px]:text-5xl">
              Spaces Captured in Light.
            </h2>
          </div>
          <p className="text-xs tracking-wide text-[#77756C] sm:text-sm">
            Select any photograph to view full screen.
          </p>
        </Reveal>

        {/* Varied-Proportion Editorial Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 min-[820px]:grid-cols-12">
          {GALLERY_IMAGES.map((img, index) => (
            <Reveal key={img.src} delay={index * 90} className={img.span}>
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Open ${img.title} in lightbox`}
                className="group relative h-full w-full overflow-hidden rounded-sm border border-[#C08A56]/30 bg-[#DFBF9B]/20 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C824B] cursor-pointer"
              >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 819px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#25311F]/80 via-[#25311F]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-5">
                <div>
                  <span className="block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#DFBF9B]">
                    {img.category}
                  </span>
                  <span className="font-serif text-lg font-semibold text-[#F7F4EE] sm:text-xl">
                    {img.title}
                  </span>
                </div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#25311F]/70 text-[#F7F4EE] opacity-85 transition-all group-hover:bg-[#6C824B] group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeImage.title} — Gallery Lightbox`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#25311F]/95 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFBF9B]/40 bg-[#25311F]/80 text-[#F7F4EE] transition-colors hover:bg-[#6C824B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] cursor-pointer sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={showPrev}
            aria-label="Previous photograph"
            className="absolute left-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFBF9B]/40 bg-[#25311F]/80 text-[#F7F4EE] transition-colors hover:bg-[#6C824B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] cursor-pointer sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={showNext}
            aria-label="Next photograph"
            className="absolute right-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFBF9B]/40 bg-[#25311F]/80 text-[#F7F4EE] transition-colors hover:bg-[#6C824B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] cursor-pointer sm:right-6"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            onClick={closeLightbox}
            className="absolute inset-0"
            aria-hidden="true"
          />

          <div className="relative z-10 flex w-full max-w-5xl flex-col items-center">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#C08A56]/50 bg-[#1A2215]">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex w-full items-center justify-between text-[#F7F4EE]">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#DFBF9B]">
                  {activeImage.category}
                </p>
                <p className="font-serif text-2xl font-semibold">
                  {activeImage.title}
                </p>
              </div>
              <span className="text-xs tracking-widest text-[#DFBF9B]/80">
                {selectedIndex + 1} / {GALLERY_IMAGES.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
