import Image from "next/image";
import Reveal from "@/app/components/Reveal";

export default function Experiences() {
  return (
    <section
      id="experiences"
      className="bg-[#EDE6E1] py-20 sm:py-24 min-[1024px]:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 min-[820px]:px-12 min-[1280px]:px-16">
        {/* Section Header */}
        <Reveal delay={0} className="max-w-2xl space-y-3 pb-12 min-[1024px]:pb-16">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6C824B]">
            Experiences
          </p>
          <h2 className="font-serif text-3xl font-semibold leading-[1.12] text-[#25311F] sm:text-4xl min-[1194px]:text-5xl">
            Four Ways to Experience The Sky Yard.
          </h2>
          <p className="text-sm leading-relaxed text-[#77756C] sm:text-base">
            Each space is composed with its own rhythm, lighting, and material
            character — move seamlessly from one mood to the next.
          </p>
        </Reveal>

        <div className="space-y-12 min-[1024px]:space-y-16">
          {/* 1. FINE DINING — Overlapping Ivory Grey Editorial Split */}
          <Reveal delay={80}>
            <article className="grid grid-cols-1 items-center gap-0 min-[820px]:grid-cols-12">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm min-[820px]:col-span-7 min-[820px]:aspect-[16/11]">
              <Image
                src="/images/SKYFINEDINE1.jpeg"
                alt="Fine dining courtyard tables beneath the twilight pergola at The Sky Yard"
                fill
                sizes="(max-width: 819px) 100vw, 58vw"
                className="object-cover object-center"
              />
            </div>

            <div className="relative z-10 -mt-8 mx-4 rounded-sm border border-[#C08A56]/40 bg-[#DFBF9B] p-6 shadow-md min-[820px]:col-span-6 min-[820px]:-ml-12 min-[820px]:mt-0 min-[820px]:mr-0 min-[820px]:p-8 min-[1194px]:p-12">
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#25311F]/75">
                Culinary
              </span>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-[#25311F] min-[1024px]:text-4xl">
                Fine Dining
              </h3>
              <div className="my-4 h-[1px] w-12 bg-[#25311F]/35" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-[#262720] sm:text-base">
                Thoughtfully prepared dishes, beautiful presentation and
                memorable dining experiences.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#262720]/75 sm:text-sm">
                Dine beneath warm architectural pergolas at dusk or inside our
                ivory-arched dining room surrounded by sage velvet seating.
              </p>
            </div>
          </article>
          </Reveal>

          {/* 2. THE BAR — Deep Forest Green Architectural Showcase */}
          <Reveal delay={100}>
          <article className="overflow-hidden rounded-sm bg-[#25311F] text-[#F7F4EE] border border-[#C08A56]/30">
            <div className="grid grid-cols-1 min-[820px]:grid-cols-12">
              <div className="flex flex-col justify-center p-6 sm:p-8 min-[820px]:col-span-5 min-[1194px]:p-12">
                <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#DFBF9B]">
                  Mixology
                </span>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-[#F7F4EE] min-[1024px]:text-4xl">
                  The Bar
                </h3>
                <div className="my-4 h-[1px] w-12 bg-[#C08A56]" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-[#EDE6E1]/90 sm:text-base">
                  Crafted cocktails, classic favourites and a refined social
                  atmosphere.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#DFBF9B]/80 sm:text-sm">
                  Anchored by our signature fluted mint green counter, backlit
                  brass shelving, and warm globe pendants.
                </p>
              </div>

              <div className="relative aspect-[4/3] w-full min-[820px]:col-span-7 min-[820px]:aspect-[16/10]">
                <Image
                  src="/images/SKYBAR.jpeg"
                  alt="The Sky Yard fluted mint green bar counter with warm pendant lighting"
                  fill
                  sizes="(max-width: 819px) 100vw, 58vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </article>
          </Reveal>

          {/* 3. THE LOUNGE — Framed Pavilion Composition */}
          <Reveal delay={100}>
          <article className="grid grid-cols-1 items-center gap-8 rounded-sm border border-[#6C824B]/25 bg-[#F7F4EE] p-5 sm:p-8 min-[820px]:grid-cols-12 min-[1194px]:p-10">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm min-[820px]:col-span-7">
              <Image
                src="/images/SKYLOUNGE.jpeg"
                alt="The Sky Yard open-air pavilion lounge with woven rattan chairs and green fluted wall"
                fill
                sizes="(max-width: 819px) 100vw, 55vw"
                className="object-cover object-center"
              />
            </div>

            <div className="space-y-4 min-[820px]:col-span-5">
              <span className="inline-block rounded-sm bg-[#6C824B]/12 px-3 py-1 text-xs font-semibold tracking-[0.2em] uppercase text-[#6C824B]">
                Evening Social
              </span>
              <h3 className="font-serif text-3xl font-semibold text-[#25311F] min-[1024px]:text-4xl">
                The Lounge
              </h3>
              <p className="text-sm leading-relaxed text-[#262720]/85 sm:text-base">
                Relaxed sophistication, comfortable surroundings and intimate
                conversations.
              </p>
              <p className="text-xs leading-relaxed text-[#77756C] sm:text-sm">
                Woven textures, olive cushions, and soft overhead ring lighting
                create an inviting open-sided pavilion.
              </p>
            </div>
          </article>
          </Reveal>

          {/* 4. THE CAFE — Intimate Courtyard & Cabana Layout */}
          <Reveal delay={100}>
          <article className="grid grid-cols-1 items-center gap-8 min-[820px]:grid-cols-12">
            <div className="order-2 space-y-4 rounded-sm border-l-4 border-[#C08A56] bg-[#F7F4EE] p-6 sm:p-8 min-[820px]:order-1 min-[820px]:col-span-5 min-[1194px]:p-10">
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C08A56]">
                Daytime &amp; Dusk
              </span>
              <h3 className="font-serif text-3xl font-semibold text-[#25311F] min-[1024px]:text-4xl">
                The Cafe
              </h3>
              <p className="text-sm leading-relaxed text-[#262720]/85 sm:text-base">
                Coffee, conversations and an inviting atmosphere for leisurely
                moments.
              </p>
              <p className="text-xs leading-relaxed text-[#77756C] sm:text-sm">
                Curtained courtyard cabanas and warm pathway lighting offer a
                calm retreat for unhurried pours and small plates.
              </p>
            </div>

            <div className="order-1 relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#DFBF9B] p-2 bg-[#DFBF9B]/25 min-[820px]:order-2 min-[820px]:col-span-7 min-[820px]:aspect-[16/10]">
              <div className="relative h-full w-full overflow-hidden rounded-sm">
                <Image
                  src="/images/SKYFINEDINE.jpeg"
                  alt="Curtained courtyard cabanas and walkway at The Sky Yard"
                  fill
                  sizes="(max-width: 819px) 100vw, 58vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
