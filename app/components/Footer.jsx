"use client";

import Image from "next/image";
import { ArrowUp, Facebook, Instagram, Mail, Phone } from "lucide-react";
import { scrollToSection } from "@/app/lib/scroll";

const QUICK_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experiences", label: "Experiences" },
  { id: "menu", label: "Menu" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

const EXPERIENCE_LINKS = ["Fine Dining", "Bar", "Lounge", "Cafe"];

export default function Footer() {
  return (
    <footer className="border-t border-[#C08A56]/35 bg-[#25311F] text-[#F7F4EE]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 min-[820px]:px-12 min-[1280px]:px-16">
        <div className="grid grid-cols-2 gap-8 min-[768px]:grid-cols-12 min-[1024px]:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 space-y-4 min-[768px]:col-span-4">
            <Image
              src="/images/skyyard-logo.png"
              alt="The Sky Yard"
              width={520}
              height={292}
              className="h-28 w-auto sm:h-32 min-[1024px]:h-40 object-contain opacity-60"
            />
            <p className="max-w-sm text-sm leading-relaxed text-[#EDE6E1]/80">
              An elevated hospitality destination uniting fine dining, a craft
              bar, an open-sided lounge, and an inviting cafe in one cohesive
              architectural setting.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="col-span-1 space-y-4 min-[768px]:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#DFBF9B]">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-[#EDE6E1]/80 transition-colors hover:text-[#DFBF9B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] rounded-sm cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Experiences */}
          <div className="col-span-1 space-y-4 min-[768px]:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#DFBF9B]">
              Experiences
            </h3>
            <ul className="space-y-2.5">
              {EXPERIENCE_LINKS.map((exp) => (
                <li key={exp}>
                  <button
                    type="button"
                    onClick={() => scrollToSection("experiences")}
                    className="text-sm text-[#EDE6E1]/80 transition-colors hover:text-[#DFBF9B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] rounded-sm cursor-pointer"
                  >
                    {exp}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="col-span-2 space-y-4 min-[768px]:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#DFBF9B]">
              Contact &amp; Hours
            </h3>
            <div className="space-y-2.5 text-sm text-[#EDE6E1]/80">
              <p>PR 7, Airport Lights Road, Near Mohali, Zirakpur, Punjab – 140603</p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#C08A56]" aria-hidden="true" />
                <a
                  href="tel:+916284359871"
                  className="hover:text-[#DFBF9B] transition-colors"
                >
                  +91 6284 359 871
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#C08A56]" aria-hidden="true" />
                <span>hello@theskyyard.example.com</span>
              </p>
              <p className="text-xs text-[#DFBF9B]/75">
                Daily: 11:00 AM – 11:30 PM
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-4 text-xs text-[#DFBF9B]">
                <a
                  href="https://www.instagram.com/theskyyardlounge"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="The Sky Yard on Instagram"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F7F4EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] rounded-sm"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>@theskyyardlounge</span>
                </a>
                <a
                  href="https://www.facebook.com/theskyyardlounge"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="The Sky Yard on Facebook"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F7F4EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] rounded-sm"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#C08A56]/25 pt-8 text-xs text-[#EDE6E1]/70 sm:flex-row">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} The Sky Yard. Fine Dine ✦ Bar ✦ Lounge ✦ Cafe.
          </p>

          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="inline-flex items-center gap-2 rounded-full border border-[#C08A56]/45 px-5 py-2 text-xs font-medium tracking-[0.14em] uppercase text-[#DFBF9B] transition-colors hover:bg-[#6C824B] hover:border-[#6C824B] hover:text-[#F7F4EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
