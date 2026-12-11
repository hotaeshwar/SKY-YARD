"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import { QrCode, Smartphone, X } from "lucide-react";

const MENU_CATEGORIES = [
  {
    id: "fine-dining",
    label: "Fine Dining",
    subtitle: "Seasonal plates & wood-fired mains",
    items: [
      {
        name: "Charred Heirloom Cauliflower & Herb Veloute",
        description: "Toasted pine nuts, truffle oil drizzle, crisp sage leaves.",
        tag: "Starter",
      },
      {
        name: "Burrata, Fig & Pistachio Tartine",
        description: "Artisanal sourdough, aged balsamic glaze, micro basil.",
        tag: "Starter",
      },
      {
        name: "Herb-Crusted Pan-Seared Sea Bass",
        description: "Saffron fennel puree, blistered cherry tomatoes, citrus jus.",
        tag: "Main Course",
      },
      {
        name: "Wild Mushroom & Aged Parmesan Risotto",
        description: "Slow-simmered arborio rice, roasted garlic confit, thyme butter.",
        tag: "Main Course",
      },
      {
        name: "Slow-Braised Lamb Shank",
        description: "Creamy polenta, rosemary reduction, glazed baby carrots.",
        tag: "Chef Signature",
      },
      {
        name: "Dark Chocolate & Espresso Ganache Tart",
        description: "Salted caramel tuile, Madagascar vanilla bean gelato.",
        tag: "Dessert",
      },
    ],
  },
  {
    id: "bar-cocktails",
    label: "Bar & Cocktails",
    subtitle: "Signature infusions & classic pours",
    items: [
      {
        name: "The Mint Fluted Collins",
        description: "Botanical gin, garden mint cordial, cucumber ribbon, tonic mist.",
        tag: "House Signature",
      },
      {
        name: "Oak & Amber Old Fashioned",
        description: "Small-batch bourbon, smoked oak bitters, demerara, orange peel.",
        tag: "Classic",
      },
      {
        name: "Twilight Courtyard Spritz",
        description: "Elderflower liqueur, ruby grapefruit, prosecco, rosemary sprig.",
        tag: "Aperitif",
      },
      {
        name: "Spiced Saffron Margarita",
        description: "Reposado tequila, saffron agave, fresh lime, smoked salt rim.",
        tag: "House Signature",
      },
      {
        name: "Velvet Espresso Martini",
        description: "Single-origin cold brew, vanilla vodka, dark cacao crema.",
        tag: "After Dinner",
      },
      {
        name: "Zero-Proof Botanical Highball",
        description: "Distilled juniper botanicals, green cardamom, crisp ginger ale.",
        tag: "Zero Proof",
      },
    ],
  },
  {
    id: "cafe-refreshments",
    label: "Cafe & Refreshments",
    subtitle: "Specialty coffees, teas & daytime plates",
    items: [
      {
        name: "Single-Origin Pour Over",
        description: "Hand-brewed medium roast with notes of toasted hazelnut and cocoa.",
        tag: "Coffee",
      },
      {
        name: "Iced Honey Oat Cortado",
        description: "Double ristretto, wildflower honey, chilled barista oat milk.",
        tag: "Coffee",
      },
      {
        name: "Ceremonial Matcha & Vanilla Cloud",
        description: "First-harvest green tea whisked over ice with lightly sweet cream.",
        tag: "Tea",
      },
      {
        name: "Avocado & Poached Egg Brioche",
        description: "Chili oil, toasted sesame, pickled shallots, herb salad.",
        tag: "All-Day",
      },
      {
        name: "Warm Almond Croissant",
        description: "Flaky laminated pastry filled with roasted almond frangipane.",
        tag: "Bakery",
      },
      {
        name: "Citrus & Mint Sparkling Cooler",
        description: "Freshly pressed kaffir lime, garden mint, sparkling mineral water.",
        tag: "Refreshment",
      },
    ],
  },
];

export default function Menu({ lanIp = "", initialDigitalMenu = false }) {
  const [qrSvg, setQrSvg] = useState("");
  const [qrUrl, setQrUrl] = useState("");
  const [menuStage, setMenuStage] = useState(
    initialDigitalMenu ? "splash" : "closed"
  ); // "closed" | "splash" | "menu"
  const [activeTab, setActiveTab] = useState("fine-dining");

  const openDigitalMenu = (tabId) => {
    if (tabId) setActiveTab(tabId);
    setMenuStage("splash");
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
    const menuUrl = `${origin}/?menu=digital`;
    setQrUrl(menuUrl);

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

  const currentCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeTab) || MENU_CATEGORIES[0];

  return (
    <section
      id="menu"
      className="bg-[#F7F4EE] py-20 sm:py-24 min-[1024px]:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 min-[820px]:px-12 min-[1280px]:px-16">
        <div className="grid grid-cols-1 items-center gap-10 rounded-sm border border-[#C08A56]/40 bg-[#DFBF9B]/30 p-6 sm:p-10 min-[820px]:grid-cols-12 min-[1024px]:p-14">
          {/* Left: Editorial QR Menu Introduction */}
          <div className="space-y-6 min-[820px]:col-span-7">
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
              Explore our curated Fine Dining, Bar &amp; Cocktails, and Cafe
              selections directly on your device. Scan the table QR code to
              open the full digital menu list, or preview it right here.
            </p>

            {/* Quick Category Pills */}
            <div className="flex flex-wrap gap-2.5">
              {MENU_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => openDigitalMenu(category.id)}
                  className="rounded-full border border-[#C08A56]/45 bg-[#EDE6E1] px-5 py-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#25311F] transition-colors hover:border-[#6C824B] hover:bg-[#6C824B] hover:text-[#F7F4EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C824B] cursor-pointer"
                >
                  {category.label}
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
                <span>Open Digital Menu List</span>
              </button>
              <span className="text-xs text-[#77756C]">
                Illustrative sample selections · Seasonal curation
              </span>
            </div>
          </div>

          {/* Right: Scannable QR Card */}
          <div className="flex justify-center min-[820px]:col-span-5 min-[820px]:justify-end">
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
                Point your phone camera at this QR code to display the full
                menu list on your screen.
              </p>
              {qrUrl && (
                <p className="mt-2 truncate text-[10px] tracking-wide text-[#DFBF9B]/65">
                  {qrUrl}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Logo Splash + Rounded Loading Animation -> Digital Menu List */}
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
          aria-label="The Sky Yard Digital Menu"
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#25311F]/85 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <div
            onClick={() => setMenuStage("closed")}
            className="absolute inset-0"
            aria-hidden="true"
          />

          <div className="relative z-10 flex max-h-[90svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-md border border-[#C08A56]/50 bg-[#F7F4EE] shadow-2xl sm:rounded-sm">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-[#C08A56]/35 bg-[#25311F] px-5 py-4 text-[#F7F4EE] sm:px-8">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#DFBF9B]">
                  The Sky Yard · Digital Menu
                </p>
                <h3 className="font-serif text-2xl font-semibold">
                  Curated Selections
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setMenuStage("closed")}
                aria-label="Close digital menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFBF9B]/40 text-[#F7F4EE] transition-colors hover:bg-[#6C824B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBF9B] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Category Tabs inside Digital Menu */}
            <div
              role="tablist"
              aria-label="Digital menu categories"
              className="flex flex-wrap gap-2 border-b border-[#C08A56]/30 bg-[#EDE6E1] px-5 py-3 sm:px-8"
            >
              {MENU_CATEGORIES.map((category) => {
                const isSelected = category.id === activeTab;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(category.id)}
                    className={`min-h-[40px] rounded-full px-5 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C824B] ${
                      isSelected
                        ? "bg-[#6C824B] text-[#F7F4EE]"
                        : "bg-[#F7F4EE] text-[#25311F] hover:bg-[#DFBF9B]/55"
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            {/* Scrollable Price-Free Menu List */}
            <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#C08A56]/30 pb-3">
                <h4 className="font-serif text-2xl font-semibold text-[#25311F]">
                  {currentCategory.label}
                </h4>
                <span className="text-xs text-[#77756C]">
                  {currentCategory.subtitle}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-x-8">
                {currentCategory.items.map((item) => (
                  <div
                    key={item.name}
                    className="border-b border-[#C08A56]/25 pb-4"
                  >
                    <span className="inline-block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#6C824B]">
                      {item.tag}
                    </span>
                    <h5 className="mt-1 font-serif text-xl font-semibold text-[#25311F]">
                      {item.name}
                    </h5>
                    <p className="mt-1 text-sm leading-relaxed text-[#262720]/80">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
