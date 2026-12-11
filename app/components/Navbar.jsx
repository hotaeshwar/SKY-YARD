"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { scrollToSection } from "@/app/lib/scroll";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experiences", label: "Experiences" },
  { id: "menu", label: "Menu" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavigate = (id) => {
    setMobileOpen(false);
    setActiveSection(id);
    scrollToSection(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#25311F]/95 backdrop-blur-md border-b border-[#C08A56]/35 shadow-[0_8px_30px_rgba(0,0,0,0.22)] py-1.5"
            : "bg-transparent border-b border-transparent py-2"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 min-[820px]:px-8 min-[1280px]:px-12">
          {/* Left: Official Gold Logo (~60% opacity) */}
          <button
            type="button"
            onClick={() => handleNavigate("home")}
            aria-label="The Sky Yard — Return to top"
            className="group flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] rounded-sm cursor-pointer"
          >
            <Image
              src="/images/skyyard-logo.png"
              alt="The Sky Yard"
              width={420}
              height={236}
              priority
              className="h-[76px] max-w-[220px] w-auto sm:h-[90px] sm:max-w-none min-[820px]:h-[102px] min-[1280px]:h-[115px] object-contain opacity-60 transition-opacity duration-300 group-hover:opacity-90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]"
            />
          </button>

          {/* Center: Six Navigation Links with Top Tubelight Highlight (Desktop & iPad Pro Landscape+) */}
          <nav
            aria-label="Primary navigation"
            className="hidden min-[1024px]:flex items-center gap-5 min-[1194px]:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`relative px-2 py-2.5 text-sm font-medium tracking-[0.14em] uppercase transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] rounded-sm ${
                    isActive
                      ? "text-[#F7F4EE]"
                      : "text-[#F7F4EE]/75 hover:text-[#DFBF9B]"
                  }`}
                >
                  {/* Top Tubelight Bar & Downward Ambient Glow */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-1 -top-1 flex flex-col items-center transition-all duration-300 ${
                      isActive ? "opacity-100 scale-x-100" : "opacity-0 scale-x-50"
                    }`}
                  >
                    <span className="h-[3px] w-full rounded-full bg-[#DFBF9B] shadow-[0_0_12px_2px_rgba(223,191,155,0.85)]" />
                    <span className="h-5 w-[115%] -mt-0.5 rounded-b-full bg-gradient-to-b from-[#DFBF9B]/45 via-[#6C824B]/25 to-transparent blur-[5px]" />
                  </span>

                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: RESERVE CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleNavigate("reservation")}
              className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#C08A56]/70 bg-[#6C824B] px-6 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#F7F4EE] transition-all duration-200 hover:bg-[#5c703f] hover:border-[#DFBF9B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] cursor-pointer"
            >
              RESERVE
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex min-[1024px]:hidden h-11 w-11 items-center justify-center rounded-full border border-[#EDE6E1]/25 bg-[#25311F]/65 text-[#F7F4EE] backdrop-blur-sm transition-colors hover:border-[#DFBF9B] hover:text-[#DFBF9B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 min-[1024px]:hidden transition-all duration-300 ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 bg-[#25311F]/80 backdrop-blur-sm"
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between bg-[#25311F] border-l border-[#C08A56]/30 px-6 pb-8 pt-24 shadow-2xl transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center justify-between rounded-sm px-3 py-3 text-left font-serif text-2xl tracking-wide transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] ${
                    isActive
                      ? "bg-[#6C824B]/25 text-[#DFBF9B] border-l-2 border-[#6C824B]"
                      : "text-[#F7F4EE]/85 hover:bg-[#EDE6E1]/5 hover:text-[#DFBF9B]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[#6C824B]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="space-y-4 border-t border-[#C08A56]/25 pt-6">
            <button
              type="button"
              onClick={() => handleNavigate("reservation")}
              className="w-full rounded-full bg-[#6C824B] py-3.5 text-center text-xs font-semibold tracking-[0.2em] uppercase text-[#F7F4EE] transition-colors hover:bg-[#5c703f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] cursor-pointer"
            >
              RESERVE
            </button>
            <p className="text-center text-xs tracking-wider text-[#DFBF9B]/75">
              Fine Dine ✦ Bar ✦ Lounge ✦ Cafe
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
