"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import { QrCode, Search, Smartphone, X, Download } from "lucide-react";
import Reveal from "@/app/components/Reveal";
import { MENU_GROUPS } from "@/app/data/menuData";

const DIET_FILTERS = [
  { id: "all", label: "All" },
  { id: "veg", label: "Veg" },
  { id: "egg", label: "Egg" },
  { id: "non-veg", label: "Non-Veg" },
];

function DietBadge({ diet }) {
  const styles =
    diet === "veg"
      ? { border: "border-[#3B7A3E]", dot: "bg-[#3B7A3E]", label: "Vegetarian" }
      : diet === "egg"
        ? { border: "border-[#B4781E]", dot: "bg-[#B4781E]", label: "Contains Egg" }
        : { border: "border-[#9B2C2C]", dot: "bg-[#9B2C2C]", label: "Non-Vegetarian" };

  return (
    <span
      title={styles.label}
      aria-label={styles.label}
      className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[2px] border ${styles.border}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
    </span>
  );
}

export default function Menu({ lanIp = "", initialDigitalMenu = false }) {
  const [qrSvg, setQrSvg] = useState("");
  const [qrMenuUrl, setQrMenuUrl] = useState("");
  const [downloadingQr, setDownloadingQr] = useState(false);
  const [menuStage, setMenuStage] = useState(
    initialDigitalMenu ? "splash" : "closed"
  ); // "closed" | "splash" | "menu"
  const [activeGroup, setActiveGroup] = useState("all");
  const [dietFilter, setDietFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const handleDownloadQr = async () => {
    if (!qrMenuUrl || downloadingQr) return;
    setDownloadingQr(true);
    try {
      const qrDataUrl = await QRCode.toDataURL(qrMenuUrl, {
        width: 720,
        margin: 2,
        color: {
          dark: "#25311F",
          light: "#F7F4EE",
        },
      });

      const canvas = document.createElement("canvas");
      canvas.width = 1000;
      canvas.height = 1240;
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        const fallbackLink = document.createElement("a");
        fallbackLink.href = qrDataUrl;
        fallbackLink.download = "the-sky-yard-menu-qr.png";
        fallbackLink.click();
        return;
      }

      // Deep Forest Green Card Background
      ctx.fillStyle = "#25311F";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Natural Oak Outer Border
      ctx.strokeStyle = "#C08A56";
      ctx.lineWidth = 6;
      ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

      // Header Label
      ctx.fillStyle = "#DFBF9B";
      ctx.textAlign = "center";
      ctx.font = "600 28px sans-serif";
      ctx.fillText("SCAN FOR DIGITAL MENU", canvas.width / 2, 128);

      // QR Ivory Frame
      const qrBoxSize = 680;
      const qrBoxX = (canvas.width - qrBoxSize) / 2;
      const qrBoxY = 180;
      ctx.fillStyle = "#DFBF9B";
      ctx.fillRect(qrBoxX - 18, qrBoxY - 18, qrBoxSize + 36, qrBoxSize + 36);

      const qrImg = new window.Image();
      await new Promise((resolve, reject) => {
        qrImg.onload = resolve;
        qrImg.onerror = reject;
        qrImg.src = qrDataUrl;
      });
      ctx.drawImage(qrImg, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);

      // Brand Footer Text
      ctx.fillStyle = "#DFBF9B";
      ctx.font = "600 58px Georgia, serif";
      ctx.fillText("THE SKY YARD", canvas.width / 2, 995);

      ctx.fillStyle = "#EDE6E1";
      ctx.font = "500 24px sans-serif";
      ctx.fillText(
        "GARDEN  •  LOUNGE  •  SOCIAL DINING",
        canvas.width / 2,
        1055
      );

      ctx.fillStyle = "#C08A56";
      ctx.font = "400 22px sans-serif";
      ctx.fillText("Point your camera at the QR code to view the menu", canvas.width / 2, 1125);

      const pngUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = pngUrl;
      link.download = "the-sky-yard-menu-qr.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setDownloadingQr(false);
    }
  };

  const openDigitalMenu = (groupId) => {
    setActiveGroup(groupId || "all");
    setMenuStage("splash");
  };

  const handleDietChange = (nextDiet) => {
    setDietFilter(nextDiet);
    if (nextDiet !== "all" && activeGroup !== "all") {
      const currentGroupObj = MENU_GROUPS.find((g) => g.id === activeGroup);
      const hasMatches = currentGroupObj?.sections.some((sec) =>
        sec.items.some((item) => item.diet === nextDiet)
      );
      if (!hasMatches) {
        setActiveGroup("all");
      }
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("menu") === "digital") {
      setMenuStage("splash");
    }

    const isLocalhost =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
    const port = window.location.port ? `:${window.location.port}` : "";
    const origin =
      isLocalhost && lanIp
        ? `${window.location.protocol}//${lanIp}${port}`
        : window.location.origin;
    const menuUrl = `${origin}?menu=digital`;
    setQrMenuUrl(menuUrl);

    QRCode.toString(
      menuUrl,
      {
        type: "svg",
        margin: 1,
        color: {
          dark: "#25311F",
          light: "#F7F4EE",
        },
      },
      (err, svgString) => {
        if (!err && svgString) {
          setQrSvg(svgString);
        }
      }
    );
  }, [lanIp]);

  useEffect(() => {
    if (menuStage !== "splash") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const timer = setTimeout(
      () => {
        setMenuStage("menu");
      },
      prefersReduced ? 250 : 1350
    );

    return () => clearTimeout(timer);
  }, [menuStage]);

  useEffect(() => {
    if (menuStage === "closed") {
      delete document.documentElement.dataset.qrSplash;
      return;
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuStage("closed");
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuStage]);

  const visibleSections = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const sourceSections =
      query || activeGroup === "all"
        ? MENU_GROUPS.flatMap((group) => group.sections)
        : (MENU_GROUPS.find((g) => g.id === activeGroup) || MENU_GROUPS[0])
            .sections;

    return sourceSections
      .map((section) => {
        const filteredItems = section.items.filter((item) => {
          const matchesDiet = dietFilter === "all" || item.diet === dietFilter;
          if (!matchesDiet) return false;
          if (!query) return true;
          return (
            item.name.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query) ||
            section.title.toLowerCase().includes(query)
          );
        });
        return { ...section, items: filteredItems };
      })
      .filter((section) => section.items.length > 0);
  }, [activeGroup, dietFilter, searchQuery]);

  return (
    <section
      id="menu"
      className="bg-[#F7F4EE] py-20 sm:py-24 min-[1024px]:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 min-[820px]:px-12 min-[1280px]:px-16">
        <div className="grid grid-cols-1 items-center gap-10 rounded-sm border border-[#C08A56]/40 bg-[#DFBF9B]/30 p-6 sm:p-10 min-[820px]:grid-cols-12 min-[1024px]:p-14">
          {/* Left: Editorial QR Menu Introduction */}
          <Reveal delay={0} className="space-y-6 min-[820px]:col-span-7">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6C824B]">
                Digital QR Menu
              </p>
              <h2 className="font-serif text-3xl font-semibold leading-[1.12] text-[#25311F] sm:text-4xl min-[1194px]:text-5xl">
                A Taste Worth Remembering.
              </h2>
            </div>

            <div className="h-[1px] w-14 bg-[#C08A56]" aria-hidden="true" />

            <p className="max-w-xl text-sm leading-relaxed text-[#262720]/85 sm:text-base">
              Desi Soul. Global Flavours. Explore all 32 sections of The Sky
              Yard menu — from Crunch Factory, Egg-O-Mania, and Garden Tandoor
              to Wok, Wood-Fired Pizzas, Indian Mains, and Refreshments.
            </p>

            {/* Quick Category Pills */}
            <div className="flex flex-wrap gap-2">
              {MENU_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => openDigitalMenu(group.id)}
                  className="rounded-full border border-[#C08A56]/45 bg-[#EDE6E1] px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#25311F] transition-colors hover:border-[#6C824B] hover:bg-[#6C824B] hover:text-[#F7F4EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C824B] cursor-pointer"
                >
                  {group.label}
                </button>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openDigitalMenu()}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#6C824B] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#F7F4EE] shadow-sm transition-colors hover:bg-[#5b6f3e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C824B] cursor-pointer"
              >
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span>Open Complete Menu</span>
              </button>
              <span className="text-xs text-[#77756C]">
                32 curated sections · Prices in INR
              </span>
            </div>
          </Reveal>

          {/* Right: Scannable QR Card */}
          <Reveal
            delay={160}
            className="flex justify-center min-[820px]:col-span-5 min-[820px]:justify-end"
          >
            <div className="w-full max-w-[320px] rounded-sm border border-[#C08A56]/55 bg-[#25311F] p-6 text-center text-[#F7F4EE] shadow-lg">
              <div className="flex items-center justify-center gap-2 text-[#DFBF9B]">
                <QrCode className="h-4 w-4" aria-hidden="true" />
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase">
                  Scan For Menu
                </span>
              </div>

              <div className="mx-auto mt-4 flex aspect-square w-full max-w-[216px] items-center justify-center rounded-sm border-4 border-[#DFBF9B] bg-[#F7F4EE] p-3">
                {qrSvg ? (
                  <div
                    aria-label="QR code to open The Sky Yard digital menu list"
                    className="h-full w-full [&>svg]:h-full [&>svg]:w-full"
                    dangerouslySetInnerHTML={{ __html: qrSvg }}
                  />
                ) : (
                  <QrCode
                    className="h-24 w-24 text-[#25311F]/40"
                    aria-hidden="true"
                  />
                )}
              </div>

              <p className="mt-4 font-serif text-xl font-semibold text-[#DFBF9B]">
                The Sky Yard
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#EDE6E1]/80">
                Point your phone camera at this QR code to display the complete
                menu on your screen.
              </p>

              <button
                type="button"
                onClick={handleDownloadQr}
                disabled={!qrMenuUrl || downloadingQr}
                className="mt-5 inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#DFBF9B]/60 bg-[#6C824B] px-5 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F7F4EE] transition-colors hover:bg-[#5b6f3e] hover:border-[#DFBF9B] disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{downloadingQr ? "Preparing..." : "Download Menu QR"}</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Logo Splash + Rounded Loading Animation -> Complete Digital Menu */}
      {menuStage === "splash" && (
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading The Sky Yard Digital Menu"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#25311F] px-6 text-center"
        >
          <Image
            src="/images/skyyard-logo.png"
            alt="The Sky Yard"
            width={420}
            height={236}
            priority
            className="h-28 w-auto sm:h-36 object-contain opacity-90 drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]"
          />

          <div
            aria-hidden="true"
            className="mt-8 h-11 w-11 rounded-full border-[3px] border-[#DFBF9B]/25 border-t-[#DFBF9B] border-r-[#6C824B] motion-safe:animate-spin"
          />

          <p className="mt-4 text-xs font-medium tracking-[0.22em] uppercase text-[#DFBF9B]/85">
            Preparing Menu...
          </p>
        </div>
      )}

      {menuStage === "menu" && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="The Sky Yard Complete Digital Menu"
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#25311F]/85 backdrop-blur-sm sm:items-center sm:p-4 min-[1024px]:p-6"
        >
          <div
            onClick={() => setMenuStage("closed")}
            className="absolute inset-0"
            aria-hidden="true"
          />

          <div className="relative z-10 flex h-[100dvh] w-full max-w-5xl flex-col overflow-hidden bg-[#F7F4EE] shadow-2xl sm:h-auto sm:max-h-[92dvh] sm:rounded-sm sm:border sm:border-[#C08A56]/50">
            {/* Modal Header */}
            <div className="shrink-0 flex items-center justify-between border-b border-[#C08A56]/35 bg-[#25311F] px-4 py-3.5 text-[#F7F4EE] sm:px-8 sm:py-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#DFBF9B]">
                  Sky Yard · Garden • Lounge • Social Dining
                </p>
                <h3 className="font-serif text-xl font-semibold sm:text-3xl">
                  The Complete Menu
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setMenuStage("closed")}
                aria-label="Close digital menu"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFBF9B]/40 text-[#F7F4EE] transition-colors hover:bg-[#6C824B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Search & Dietary Filter Bar */}
            <div className="shrink-0 flex flex-col gap-2.5 border-b border-[#C08A56]/25 bg-[#EDE6E1] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-3.5">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77756C]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes, flavours, or sections..."
                  aria-label="Search menu items"
                  className="w-full rounded-full border border-[#C08A56]/45 bg-[#F7F4EE] py-2 pl-10 pr-4 text-xs text-[#262720] placeholder:text-[#77756C] focus:border-[#6C824B] focus:outline-none focus:ring-2 focus:ring-[#6C824B]/30 sm:text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {DIET_FILTERS.map((filter) => {
                  const active = dietFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleDietChange(filter.id)}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C824B] ${
                        active
                          ? "bg-[#25311F] text-[#F7F4EE]"
                          : "bg-[#F7F4EE] text-[#25311F] hover:bg-[#DFBF9B]/55"
                      }`}
                    >
                      {filter.id !== "all" && <DietBadge diet={filter.id} />}
                      <span>{filter.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category Group Tabs (wrapped cleanly with zero horizontal-scroll clipping) */}
            {!searchQuery.trim() && (
              <div
                role="tablist"
                aria-label="Menu category groups"
                className="shrink-0 flex flex-wrap gap-1.5 border-b border-[#C08A56]/25 bg-[#F7F4EE] px-4 py-2.5 sm:gap-2 sm:px-8 sm:py-3"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeGroup === "all"}
                  onClick={() => setActiveGroup("all")}
                  className={`inline-flex min-h-[36px] items-center justify-center rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C824B] sm:px-4 sm:text-xs ${
                    activeGroup === "all"
                      ? "bg-[#6C824B] text-[#F7F4EE]"
                      : "bg-[#EDE6E1] text-[#25311F] hover:bg-[#DFBF9B]/55"
                  }`}
                >
                  All Sections
                </button>
                {MENU_GROUPS.filter(
                  (group) =>
                    dietFilter === "all" ||
                    group.sections.some((sec) =>
                      sec.items.some((item) => item.diet === dietFilter)
                    )
                ).map((group) => {
                  const isSelected = group.id === activeGroup;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveGroup(group.id)}
                      className={`inline-flex min-h-[36px] items-center justify-center rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C824B] sm:px-4 sm:text-xs ${
                        isSelected
                          ? "bg-[#6C824B] text-[#F7F4EE]"
                          : "bg-[#EDE6E1] text-[#25311F] hover:bg-[#DFBF9B]/55"
                      }`}
                    >
                      {group.label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Scrollable Complete Menu List */}
            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
              {visibleSections.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="font-serif text-2xl font-semibold text-[#25311F]">
                    No matching dishes found
                  </p>
                  <p className="mt-2 text-sm text-[#77756C]">
                    Try clearing your search or switching dietary filters.
                  </p>
                </div>
              ) : (
                <div className="space-y-12">
                  {visibleSections.map((section) => (
                    <div key={section.id}>
                      <div className="mb-5 border-b border-[#C08A56]/40 pb-3">
                        <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#6C824B]">
                          {section.code}
                        </span>
                        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-serif text-2xl font-semibold text-[#25311F] sm:text-3xl">
                            {section.title}
                          </h4>
                          <span className="text-xs text-[#77756C]">
                            {section.subtitle}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-x-10 gap-y-5 min-[820px]:grid-cols-2">
                        {section.items.map((item) => (
                          <div
                            key={`${section.id}-${item.name}`}
                            className="flex flex-col justify-between border-b border-[#C08A56]/20 pb-4"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-start gap-2.5">
                                <span className="mt-1.5">
                                  <DietBadge diet={item.diet} />
                                </span>
                                <div>
                                  <h5 className="font-serif text-lg font-semibold leading-snug text-[#25311F] sm:text-xl">
                                    {item.name}
                                  </h5>
                                  <span className="text-[11px] font-medium text-[#77756C]">
                                    {item.portion}
                                  </span>
                                </div>
                              </div>
                              <span className="shrink-0 font-serif text-lg font-semibold text-[#25311F]">
                                {item.price}
                              </span>
                            </div>
                            <p className="mt-1.5 pl-6 text-xs leading-relaxed text-[#262720]/80 sm:text-sm">
                              {item.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Dietary & Tax Footer Note from Official Menu */}
              <div className="mt-10 border-t border-[#C08A56]/35 pt-5 text-center text-xs leading-relaxed text-[#77756C]">
                <p>
                  Vegetarian recipes require egg-free batters, cheese and sauces
                  suitable for vegetarians. Please inform our team of allergies
                  and special dietary needs.
                </p>
                <p className="mt-1.5 font-medium text-[#25311F]">
                  SKY YARD / ZIRAKPUR · Prices in INR • Applicable taxes extra
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
