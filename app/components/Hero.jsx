"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { scrollToSection } from "@/app/lib/scroll";
import Reveal from "@/app/components/Reveal";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#25311F]"
    >
      {/* Background Venue Entrance Photograph */}
      <Image
        src="/images/SKYENTRANCE.jpeg"
        alt="The Sky Yard twilight courtyard entrance with stone archway and warm pathway lighting"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center scale-[1.01]"
      />

      {/* Balanced Subtle Overlay for photography clarity and text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#25311F]/65 via-[#25311F]/35 to-[#25311F]/68"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#25311F]/55 via-transparent to-[#25311F]/35"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start px-5 pt-36 pb-20 sm:px-8 sm:pt-40 min-[820px]:px-12 min-[1280px]:px-16">
        <div className="max-w-2xl space-y-6">
          <Reveal delay={1100}>
            <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 border-l-2 border-[#C08A56] pl-4">
              <span className="text-xs sm:text-sm font-medium tracking-[0.26em] uppercase text-[#DFBF9B]">
                The Sky Yard
              </span>
              <span className="text-xs tracking-[0.18em] uppercase text-[#EDE6E1]/80">
                Fine Dine ✦ Bar ✦ Lounge ✦ Cafe
              </span>
            </div>
          </Reveal>

          <Reveal delay={1250}>
            <h1 className="font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-[#F7F4EE] sm:text-5xl min-[820px]:text-6xl min-[1194px]:text-7xl">
              Elevate Your Evenings.
            </h1>
          </Reveal>

          <Reveal delay={1400}>
            <p className="max-w-xl text-base leading-relaxed text-[#EDE6E1]/90 sm:text-lg min-[1024px]:text-xl">
              An elevated destination for exceptional dining, crafted drinks,
              relaxed conversations and memorable experiences.
            </p>
          </Reveal>

          <Reveal delay={1550}>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection("experiences")}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#6C824B] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#F7F4EE] shadow-lg transition-all duration-200 hover:bg-[#5b6f3e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] cursor-pointer"
              >
                Discover Experiences
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("reservation")}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#DFBF9B]/75 bg-[#25311F]/55 px-7 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#F7F4EE] backdrop-blur-sm transition-all duration-200 hover:bg-[#DFBF9B] hover:text-[#25311F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] cursor-pointer"
              >
                Reserve a Table
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection("about")}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1.5 rounded-full p-2.5 text-[#DFBF9B]/85 transition-colors hover:text-[#F7F4EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] cursor-pointer"
      >
        <span className="text-[10px] font-medium tracking-[0.28em] uppercase">
          Explore
        </span>
        <ChevronDown className="h-4 w-4 motion-safe:animate-bounce" aria-hidden="true" />
      </button>
    </section>
  );
}
