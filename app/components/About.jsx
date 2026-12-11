import Image from "next/image";
import Reveal from "@/app/components/Reveal";

const PILLARS = [
  {
    name: "Fine Dining",
    detail: "Thoughtful seasonal plates served beneath warm brass and fluted ivory arches.",
  },
  {
    name: "The Bar",
    detail: "Signature pours and classic spirits framed by signature mint fluted panels.",
  },
  {
    name: "The Lounge",
    detail: "Open-air pavilion seating designed for unhurried evening conversations.",
  },
  {
    name: "The Cafe",
    detail: "Artisanal coffee and light refreshments in a calm, sunlit-to-twilight setting.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#F7F4EE] py-20 sm:py-24 min-[1024px]:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 min-[820px]:px-12 min-[1280px]:px-16">
        <div className="grid grid-cols-1 items-center gap-12 min-[1024px]:grid-cols-12 min-[1024px]:gap-14">
          {/* Editorial Photograph Composition */}
          <Reveal delay={0} className="relative min-[1024px]:col-span-7">
            <div className="relative overflow-hidden rounded-sm border border-[#C08A56]/35 bg-[#DFBF9B]/30 p-3 sm:p-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm">
                <Image
                  src="/images/SKYBAR2.jpeg"
                  alt="The Sky Yard indoor bar and arched entrance leading to the fine dining room"
                  fill
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </Reveal>

          {/* Editorial Copy */}
          <div className="space-y-6 min-[1024px]:col-span-5">
            <Reveal delay={100}>
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6C824B]">
                  Our Story
                </p>
                <h2 className="font-serif text-3xl font-semibold leading-[1.12] text-[#25311F] sm:text-4xl min-[1194px]:text-5xl">
                  A Destination Above the Ordinary.
                </h2>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="h-[1px] w-16 bg-[#C08A56]" aria-hidden="true" />
            </Reveal>

            <Reveal delay={240}>
              <p className="text-base leading-relaxed text-[#262720]/85 sm:text-lg">
                The Sky Yard brings together four distinct hospitality experiences
                under one roof and open sky: an intimate fine-dining room, a
                craft-forward bar, a breezy pavilion lounge, and a welcoming cafe.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <p className="text-sm leading-relaxed text-[#77756C] sm:text-base">
                Shaped by fluted mint green walls, warm ivory grey arches, natural
                oak tones, and soft white coffered ceilings, every corner shifts
                effortlessly from relaxed daytime coffee to candlelit evening
                gatherings.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              {PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.name} delay={360 + idx * 80}>
                  <div className="border-l-2 border-[#DFBF9B] pl-3.5 py-0.5">
                    <h3 className="font-serif text-lg font-semibold text-[#25311F]">
                      {pillar.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#77756C]">
                      {pillar.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
