import { Clock, Facebook, Mail, MapPin, Phone, Instagram, Globe } from "lucide-react";
import Reveal from "@/app/components/Reveal";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#EDE6E1] py-20 sm:py-24 min-[1024px]:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 min-[820px]:px-12 min-[1280px]:px-16">
        <div className="grid grid-cols-1 gap-12 min-[1024px]:grid-cols-12">
          {/* Contact Information */}
          <Reveal delay={0} className="space-y-8 min-[1024px]:col-span-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6C824B]">
                Visit &amp; Connect
              </p>
              <h2 className="font-serif text-3xl font-semibold leading-[1.12] text-[#25311F] sm:text-4xl min-[1194px]:text-5xl">
                Find Us Above the Everyday.
              </h2>
              <p className="text-sm leading-relaxed text-[#77756C] sm:text-base">
                The details below are placeholders ready to be replaced with
                your official venue address, phone line, and social handles.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-sm border border-[#C08A56]/35 bg-[#F7F4EE] p-5">
                <div className="flex items-center gap-2.5 text-[#6C824B]">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#25311F]">
                    Address
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#262720]/85">
                  Address Placeholder
                  <br />
                  Sky Yard Courtyard &amp; Terrace
                  <br />
                  City, State — Postal Code
                </p>
              </div>

              <div className="rounded-sm border border-[#C08A56]/35 bg-[#F7F4EE] p-5">
                <div className="flex items-center gap-2.5 text-[#6C824B]">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#25311F]">
                    Opening Hours
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#262720]/85">
                  Monday – Sunday
                  <br />
                  11:00 AM – 11:30 PM
                  <br />
                  <span className="text-xs text-[#77756C]">
                    Fine Dine · Bar · Lounge · Cafe
                  </span>
                </p>
              </div>

              <div className="rounded-sm border border-[#C08A56]/35 bg-[#F7F4EE] p-5">
                <div className="flex items-center gap-2.5 text-[#6C824B]">
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#25311F]">
                    Phone &amp; WhatsApp
                  </h3>
                </div>
                <p className="mt-2.5 text-sm text-[#262720]/85">
                  <a
                    href="tel:+916284359871"
                    className="hover:text-[#6C824B] transition-colors"
                  >
                    +91 6284 359 871
                  </a>
                </p>
                <p className="mt-1 text-xs text-[#77756C]">
                  <a
                    href="https://wa.me/916284359871"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#6C824B] hover:underline"
                  >
                    Message us on WhatsApp
                  </a>
                </p>
              </div>

              <div className="rounded-sm border border-[#C08A56]/35 bg-[#F7F4EE] p-5">
                <div className="flex items-center gap-2.5 text-[#6C824B]">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#25311F]">
                    Email &amp; Social
                  </h3>
                </div>
                <p className="mt-2.5 text-sm text-[#262720]/85">
                  hello@theskyyard.example.com
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#6C824B]">
                  <a
                    href="https://www.instagram.com/theskyyardlounge"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    @theskyyardlounge
                  </a>
                  <a
                    href="https://www.facebook.com/theskyyardlounge"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <Facebook className="h-3.5 w-3.5" aria-hidden="true" />
                    Facebook
                  </a>
                  <a
                    href="https://theskyyard.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    theskyyard.com
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Architectural Map Placeholder */}
          <Reveal delay={150} className="min-[1024px]:col-span-6">
            <div className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-sm border border-[#C08A56]/45 bg-[#25311F] p-8 text-[#F7F4EE]">
              <div
                aria-hidden="true"
                className="fluted-mint-texture absolute inset-0 opacity-40"
              />
              <div className="relative z-10 flex items-center justify-between border-b border-[#C08A56]/30 pb-4">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#DFBF9B]">
                  Location Map Placeholder
                </span>
                <span className="rounded-sm bg-[#6C824B] px-3 py-1 text-[11px] font-medium tracking-wider uppercase text-[#F7F4EE]">
                  Valet &amp; Courtyard Entry
                </span>
              </div>

              <div className="relative z-10 my-auto flex flex-col items-center py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#DFBF9B]/50 bg-[#6C824B]/30 text-[#DFBF9B]">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#F7F4EE]">
                  The Sky Yard Destination
                </h3>
                <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#EDE6E1]/80">
                  Embed your verified Google Maps coordinates or interactive
                  directions link here once the venue address is finalized.
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#C08A56]/30 pt-4 text-xs text-[#DFBF9B]/80">
                <span>Fine Dine ✦ Bar ✦ Lounge ✦ Cafe</span>
                <span>Placeholder Map Canvas</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
