import Image from "next/image";
import Reveal from "@/app/components/Reveal";

const MATERIALS = [
  {
    code: "WPC 650",
    name: "Mint Green Fluted",
    swatch: "bg-[#6C824B]",
    note: "Vertical fluted walls & bar facade",
  },
  {
    code: "WPC 661",
    name: "Ivory Grey Fluted",
    swatch: "bg-[#DFBF9B]",
    note: "Sculpted arches & billing surround",
  },
  {
    code: "PVC Floor",
    name: "Natural Oak",
    swatch: "bg-[#C08A56]",
    note: "Warm wood-look tonal accents",
  },
  {
    code: "Ceiling",
    name: "Ceiling White",
    swatch: "bg-[#EDE6E1]",
    note: "Crisp coffered overhead planes",
  },
];

export default function Ambience() {
  return (
    <section
      id="ambience"
      className="relative overflow-hidden bg-[#25311F] py-20 text-[#F7F4EE] sm:py-24 min-[1024px]:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 min-[820px]:px-12 min-[1280px]:px-16">
        <div className="grid grid-cols-1 gap-12 min-[1024px]:grid-cols-12 min-[1024px]:items-end">
          <Reveal delay={0} className="space-y-4 min-[1024px]:col-span-6">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#DFBF9B]">
              Architecture &amp; Atmosphere
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-[1.12] text-[#F7F4EE] sm:text-4xl min-[1194px]:text-5xl">
              Where Every Moment Feels Different.
            </h2>
          </Reveal>

          <Reveal delay={120} className="min-[1024px]:col-span-6">
            <p className="text-sm leading-relaxed text-[#EDE6E1]/85 sm:text-base">
              From the illuminated stone archway at arrival to the fluted mint
              green bar, ivory grey dining arch, and open-air twilight pergola,
              every surface at The Sky Yard is crafted to shift mood from day to
              night.
            </p>
          </Reveal>
        </div>

        {/* Material Palette Integration Strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 min-[820px]:grid-cols-4">
          {MATERIALS.map((mat, idx) => (
            <Reveal key={mat.code} delay={150 + idx * 80}>
              <div className="flex items-center gap-3.5 rounded-sm border border-[#C08A56]/30 bg-[#F7F4EE]/5 p-3.5">
              <span
                aria-hidden="true"
                className={`h-10 w-10 shrink-0 rounded-sm border border-[#F7F4EE]/20 ${mat.swatch}`}
              />
              <div className="min-w-0">
                <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#DFBF9B]">
                  {mat.code}
                </p>
                <p className="truncate font-serif text-base font-semibold text-[#F7F4EE]">
                  {mat.name}
                </p>
                <p className="truncate text-[11px] text-[#EDE6E1]/70">
                  {mat.note}
                </p>
              </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Editorial Three-Photo Ambience Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 min-[820px]:grid-cols-12">
          <div className="group relative overflow-hidden rounded-sm border border-[#C08A56]/30 min-[820px]:col-span-6">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/images/SKYBAR2.jpeg"
                alt="Arched Ivory Grey entrance and Mint Green fluted bar wall"
                fill
                sizes="(max-width: 819px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="bg-[#1C2617] px-5 py-4">
              <h3 className="font-serif text-xl font-semibold text-[#DFBF9B]">
                Indoor Bar &amp; Dining Arch
              </h3>
              <p className="mt-1 text-xs text-[#EDE6E1]/75">
                Fluted mint green and ivory grey joinery framing the main dining room.
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-sm border border-[#C08A56]/30 min-[820px]:col-span-3">
            <div className="relative aspect-[4/3] min-[820px]:aspect-[4/5] w-full">
              <Image
                src="/images/SKYLOUNGE.jpeg"
                alt="Pavilion lounge with coffered white ceiling and warm ring chandeliers"
                fill
                sizes="(max-width: 819px) 100vw, 25vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="bg-[#1C2617] px-5 py-4">
              <h3 className="font-serif text-xl font-semibold text-[#DFBF9B]">
                Pavilion Lounge
              </h3>
              <p className="mt-1 text-xs text-[#EDE6E1]/75">
                Coffered ceiling white &amp; woven seating.
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-sm border border-[#C08A56]/30 min-[820px]:col-span-3">
            <div className="relative aspect-[4/3] min-[820px]:aspect-[4/5] w-full">
              <Image
                src="/images/SKYENTRANCE.jpeg"
                alt="Twilight courtyard arrival arch and illuminated Sky Yard signage"
                fill
                sizes="(max-width: 819px) 100vw, 25vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="bg-[#1C2617] px-5 py-4">
              <h3 className="font-serif text-xl font-semibold text-[#DFBF9B]">
                Twilight Arrival
              </h3>
              <p className="mt-1 text-xs text-[#EDE6E1]/75">
                Stone archway &amp; lush palm courtyard.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
