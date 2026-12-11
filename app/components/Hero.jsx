"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { scrollToSection } from "@/app/lib/scroll";
import Reveal from "@/app/components/Reveal";

function detectIsIPad(width, height) {
  if (typeof navigator === "undefined" || typeof document === "undefined") {
    return false;
  }
  return (
    (width === 768 && height === 1024) ||
    (width === 820 && height === 1180) ||
    (width === 834 && height === 1194) ||
    (width === 1024 && height === 1366) ||
    (height === 768 && width === 1024) ||
    (height === 820 && width === 1180) ||
    (height === 834 && width === 1194) ||
    (height === 1024 && width === 1366) ||
    navigator.userAgent.includes("iPad") ||
    (navigator.userAgent.includes("Macintosh") && "ontouchend" in document)
  );
}

export default function Hero() {
  const [heroStyle, setHeroStyle] = useState({
    height: "100svh",
    minHeight: "560px",
    objectPosition: "center center",
  });

  useEffect(() => {
    const updateHeroMetrics = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const isIPad = detectIsIPad(width, height);
      const screenRatio = width / Math.max(height, 1);
      const imageRatio = 4 / 3; // SKYENTRANCE.jpeg natural aspect ratio

      let containerHeight = "100svh";
      let minHeight = "560px";

      if (width < 768 && !isIPad) {
        // Mobile phones (portrait & compact landscape)
        containerHeight = `${Math.max(Math.min(height * 0.92, 740), 560)}px`;
        minHeight = "560px";
      } else if (isIPad) {
        // iPad Mini, Air, Pro (portrait & landscape)
        containerHeight =
          width > height
            ? "100svh"
            : `${Math.max(Math.min(width * 0.78, height * 0.72), 600)}px`;
        minHeight = "580px";
      } else if (width < 1024) {
        // Other tablets & small viewports
        containerHeight = `${Math.max(Math.min(height * 0.82, 700), 560)}px`;
        minHeight = "560px";
      }

      const objectPosition = isIPad
        ? "center center"
        : screenRatio > imageRatio
          ? "center center"
          : "center 40%";

      setHeroStyle({
        height: containerHeight,
        minHeight,
        objectPosition,
      });
    };

    updateHeroMetrics();

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(updateHeroMetrics, 250);
    };

    const handleOrientation = () => {
      setTimeout(updateHeroMetrics, 350);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("orientationchange", handleOrientation, {
      passive: true,
    });

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleOrientation);
    };
  }, []);

  return (
    <section
      id="home"
      style={{
        height: heroStyle.height,
        minHeight: heroStyle.minHeight,
      }}
      className="relative flex w-full items-center justify-center overflow-hidden bg-[#25311F]"
    >
      {/* Background Venue Entrance Photograph */}
      <Image
        src="/images/SKYENTRANCE.jpeg"
        alt="The Sky Yard twilight courtyard entrance with stone archway and warm pathway lighting"
        fill
        priority
        sizes="100vw"
        style={{ objectPosition: heroStyle.objectPosition }}
        className="object-cover scale-[1.01]"
      />

      {/* Balanced Overlay for photography clarity, logo visibility, and text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#25311F]/75 via-[#25311F]/45 to-[#25311F]/78"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#25311F]/65 via-[#25311F]/20 to-[#25311F]/45"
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
