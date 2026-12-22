"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import Reveal from "@/app/components/Reveal";

const WHATSAPP_NUMBER = "916284359871";

const INITIAL_FORM = {
  fullName: "",
  phone: "",
  email: "",
  date: "",
  time: "19:30",
  guests: "2 Guests",
  specialRequests: "",
};

function buildWhatsAppUrl(data) {
  const lines = [
    "Hello The Sky Yard,",
    "I would like to request a table reservation:",
    `• Name: ${data.fullName}`,
    `• Phone: ${data.phone}`,
    `• Email: ${data.email}`,
    `• Date: ${data.date}`,
    `• Time: ${data.time}`,
    `• Guests: ${data.guests}`,
  ];
  if (data.specialRequests.trim()) {
    lines.push(`• Special Requests: ${data.specialRequests.trim()}`);
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default function Reservation() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submittedPreview, setSubmittedPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const snapshot = { ...formData };
    setSubmittedPreview(snapshot);
    const url = buildWhatsAppUrl(snapshot);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleReset = () => {
    setSubmittedPreview(null);
    setFormData(INITIAL_FORM);
  };

  return (
    <section
      id="reservation"
      className="bg-[#F7F4EE] py-20 sm:py-24 min-[1024px]:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 min-[820px]:px-12 min-[1280px]:px-16">
        <div className="grid grid-cols-1 gap-12 rounded-sm border border-[#C08A56]/40 bg-[#DFBF9B]/30 p-6 sm:p-10 min-[1024px]:grid-cols-12 min-[1024px]:p-14">
          {/* Left Copy */}
          <Reveal delay={0} className="flex flex-col justify-between space-y-6 min-[1024px]:col-span-5">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6C824B]">
                Reservations
              </p>
              <h2 className="font-serif text-3xl font-semibold leading-[1.12] text-[#25311F] sm:text-4xl min-[1194px]:text-5xl">
                Your Table Awaits.
              </h2>
              <div className="h-[1px] w-14 bg-[#C08A56]" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-[#262720]/85 sm:text-base">
                Make your next dining experience memorable. Connect with us to
                plan your visit.
              </p>
            </div>

            <div className="rounded-sm border-l-2 border-[#6C824B] bg-[#F7F4EE]/80 p-4 text-xs leading-relaxed text-[#77756C]">
              <p className="font-semibold text-[#25311F]">
                Experience Preferences
              </p>
              <p className="mt-1">
                Let us know whether you prefer the indoor fluted dining hall,
                the craft bar counter, the open-sided lounge, or twilight
                courtyard seating.
              </p>
            </div>
          </Reveal>

          {/* Right Form */}
          <Reveal delay={150} className="min-[1024px]:col-span-7">
            {submittedPreview ? (
              <div className="flex h-full flex-col justify-center space-y-5 rounded-sm border border-[#6C824B]/40 bg-[#F7F4EE] p-6 sm:p-8">
                <div className="flex items-center gap-3 text-[#6C824B]">
                  <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <h3 className="font-serif text-2xl font-semibold text-[#25311F]">
                    Inquiry Preview Recorded
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#262720]/85">
                  Thank you, <span className="font-semibold">{submittedPreview.fullName}</span>.
                  Your reservation details are ready to send directly to our
                  WhatsApp desk (+91 6284 359 871).
                </p>
                <dl className="grid grid-cols-1 gap-3 border-y border-[#C08A56]/30 py-4 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="uppercase tracking-wider text-[#77756C]">Date &amp; Time</dt>
                    <dd className="mt-0.5 font-medium text-[#25311F]">
                      {submittedPreview.date} at {submittedPreview.time}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-[#77756C]">Party Size</dt>
                    <dd className="mt-0.5 font-medium text-[#25311F]">
                      {submittedPreview.guests}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-[#77756C]">Contact</dt>
                    <dd className="mt-0.5 font-medium text-[#25311F]">
                      {submittedPreview.phone} · {submittedPreview.email}
                    </dd>
                  </div>
                  {submittedPreview.specialRequests && (
                    <div>
                      <dt className="uppercase tracking-wider text-[#77756C]">Notes</dt>
                      <dd className="mt-0.5 font-medium text-[#25311F]">
                        {submittedPreview.specialRequests}
                      </dd>
                    </div>
                  )}
                </dl>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedPreview)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#6C824B] px-7 py-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#F7F4EE] transition-colors hover:bg-[#5c703f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C824B]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full border border-[#C08A56]/60 bg-transparent px-7 py-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#25311F] transition-colors hover:bg-[#EDE6E1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C824B] cursor-pointer"
                  >
                    Plan Another Visit
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 gap-4 rounded-sm bg-[#F7F4EE] p-6 shadow-sm sm:grid-cols-2 sm:p-8"
              >
                <div className="sm:col-span-2">
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#25311F]"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-sm border border-[#C08A56]/45 bg-[#EDE6E1]/40 px-3.5 py-2.5 text-sm text-[#262720] placeholder:text-[#77756C]/70 focus:border-[#6C824B] focus:outline-none focus:ring-2 focus:ring-[#6C824B]/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#25311F]"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+00 00000 00000"
                    className="mt-1.5 w-full rounded-sm border border-[#C08A56]/45 bg-[#EDE6E1]/40 px-3.5 py-2.5 text-sm text-[#262720] placeholder:text-[#77756C]/70 focus:border-[#6C824B] focus:outline-none focus:ring-2 focus:ring-[#6C824B]/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#25311F]"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="guest@example.com"
                    className="mt-1.5 w-full rounded-sm border border-[#C08A56]/45 bg-[#EDE6E1]/40 px-3.5 py-2.5 text-sm text-[#262720] placeholder:text-[#77756C]/70 focus:border-[#6C824B] focus:outline-none focus:ring-2 focus:ring-[#6C824B]/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="date"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#25311F]"
                  >
                    Date
                  </label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-sm border border-[#C08A56]/45 bg-[#EDE6E1]/40 px-3.5 py-2.5 text-sm text-[#262720] focus:border-[#6C824B] focus:outline-none focus:ring-2 focus:ring-[#6C824B]/30"
                  />
                </div>

                <div>
                  <label
                    htmlFor="time"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#25311F]"
                  >
                    Time
                  </label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-sm border border-[#C08A56]/45 bg-[#EDE6E1]/40 px-3.5 py-2.5 text-sm text-[#262720] focus:border-[#6C824B] focus:outline-none focus:ring-2 focus:ring-[#6C824B]/30"
                  >
                    <option value="11:00">11:00 AM</option>
                    <option value="12:30">12:30 PM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="17:30">05:30 PM</option>
                    <option value="19:30">07:30 PM</option>
                    <option value="21:00">09:00 PM</option>
                    <option value="22:30">10:30 PM</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="guests"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#25311F]"
                  >
                    Guests
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-sm border border-[#C08A56]/45 bg-[#EDE6E1]/40 px-3.5 py-2.5 text-sm text-[#262720] focus:border-[#6C824B] focus:outline-none focus:ring-2 focus:ring-[#6C824B]/30"
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="6 Guests">6 Guests</option>
                    <option value="8+ Guests">8+ Guests</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="specialRequests"
                    className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#25311F]"
                  >
                    Special Requests
                  </label>
                  <textarea
                    id="specialRequests"
                    name="specialRequests"
                    rows={3}
                    value={formData.specialRequests}
                    onChange={handleChange}
                    placeholder="Seating preference, celebration note, or dietary request"
                    className="mt-1.5 w-full rounded-sm border border-[#C08A56]/45 bg-[#EDE6E1]/40 px-3.5 py-2.5 text-sm text-[#262720] placeholder:text-[#77756C]/70 focus:border-[#6C824B] focus:outline-none focus:ring-2 focus:ring-[#6C824B]/30"
                  />
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="w-full min-h-[48px] rounded-full bg-[#6C824B] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#F7F4EE] transition-colors duration-200 hover:bg-[#5b6f3e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C824B] cursor-pointer"
                  >
                    Request a Table
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
