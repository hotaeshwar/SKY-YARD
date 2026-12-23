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
                Visit us in Zirakpur or reach out directly for table bookings,
                private gazebos, and social gatherings.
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
                  PR 7, Airport Lights Road,
                  <br />
                  Near Mohali, Zirakpur,
                  <br />
                  Punjab – 140603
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

          {/* Responsive Google Maps Embed */}
          <Reveal delay={150} className="min-[1024px]:col-span-6">
            <div className="flex h-full min-h-[340px] flex-col overflow-hidden rounded-sm border border-[#C08A56]/45 bg-[#25311F] text-[#F7F4EE] shadow-sm sm:min-h-[400px] min-[1024px]:min-h-[450px]">
              <div className="flex items-center justify-between border-b border-[#C08A56]/30 px-5 py-3.5">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#DFBF9B]">
                  The Sky Yard · Zirakpur
                </span>
                <span className="rounded-full bg-[#6C824B] px-3 py-1 text-[11px] font-medium tracking-wider uppercase text-[#F7F4EE]">
                  Location Map
                </span>
              </div>

              <div className="relative flex-1 min-h-[280px] sm:min-h-[340px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54935.35238563986!2d76.71469614863283!3d30.621004499999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390feb9988931c2f%3A0xed6e9a50e2132154!2sThe%20Sky%20Yard!5e0!3m2!1sen!2sin!4v1798019486487!5m2!1sen!2sin"
                  title="The Sky Yard Location Map — PR 7, Airport Lights Road, Zirakpur"
                  className="absolute inset-0 h-full w-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#C08A56]/30 px-5 py-3 text-xs text-[#DFBF9B]/85">
                <span>PR 7, Airport Lights Road, Near Mohali</span>
                <span>Zirakpur, Punjab – 140603</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
