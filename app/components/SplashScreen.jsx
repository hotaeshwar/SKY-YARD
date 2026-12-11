"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function SplashScreen() {
  const [phase, setPhase] = useState("visible"); // "visible" | "fading" | "done"

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("menu") === "digital") {
      setPhase("done");
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const holdMs = prefersReduced ? 150 : 1050;
    const fadeMs = prefersReduced ? 100 : 450;

    const fadeTimer = setTimeout(() => {
      setPhase("fading");
    }, holdMs);

    const doneTimer = setTimeout(() => {
      setPhase("done");
    }, holdMs + fadeMs);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading The Sky Yard"
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#25311F] px-6 text-center transition-opacity duration-500 ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <Image
        src="/images/skyyard-logo.png"
        alt="The Sky Yard"
        width={420}
        height={236}
        priority
        className="h-28 w-auto sm:h-36 min-[1024px]:h-40 object-contain opacity-95 drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]"
      />

      <div
        aria-hidden="true"
        className="mt-8 h-11 w-11 rounded-full border-[3px] border-[#DFBF9B]/25 border-t-[#DFBF9B] border-r-[#6C824B] motion-safe:animate-spin"
      />
    </div>
  );
}
