import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://theskyyard.com"),
  title: "The Sky Yard | Fine Dine, Bar, Lounge & Cafe",
  description:
    "Discover The Sky Yard — an elevated hospitality destination bringing together fine dining, a refined bar, an intimate lounge, and a welcoming cafe.",
  keywords: [
    "The Sky Yard",
    "Fine Dining",
    "Bar",
    "Lounge",
    "Cafe",
    "Dining Experience",
    "Restaurant Reservations",
  ],
  alternates: {
    canonical: "https://theskyyard.com",
  },
  icons: {
    icon: [{ url: "/images/skyyard-logo.png", type: "image/png" }],
    shortcut: "/images/skyyard-logo.png",
    apple: "/images/skyyard-logo.png",
  },
  openGraph: {
    title: "The Sky Yard | Fine Dine, Bar, Lounge & Cafe",
    description:
      "Elevate your evenings at The Sky Yard — exceptional dining, crafted drinks, relaxed conversations, and memorable hospitality experiences.",
    url: "https://theskyyard.com",
    siteName: "The Sky Yard",
    type: "website",
    images: [
      {
        url: "/images/SKYENTRANCE.jpeg",
        width: 1440,
        height: 1080,
        alt: "The Sky Yard twilight courtyard entrance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Sky Yard | Fine Dine, Bar, Lounge & Cafe",
    description:
      "An elevated destination for exceptional dining, crafted drinks, relaxed conversations and memorable experiences.",
    images: ["/images/SKYENTRANCE.jpeg"],
  },
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "The Sky Yard",
    description:
      "An elevated hospitality destination bringing together fine dining, a refined bar, an intimate lounge, and a welcoming cafe.",
    servesCuisine: ["Contemporary Fine Dining", "Craft Cocktails", "Specialty Cafe"],
    url: "https://theskyyard.com",
    image: "/images/SKYENTRANCE.jpeg",
    telephone: "+91 6284 359 871",
    address: {
      "@type": "PostalAddress",
      streetAddress: "PR 7, Airport Lights Road, Near Mohali",
      addressLocality: "Zirakpur",
      addressRegion: "Punjab",
      postalCode: "140603",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "11:00",
        closes: "23:30",
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `if(typeof window!=="undefined"&&window.location.search.indexOf("menu=digital")!==-1){document.documentElement.dataset.qrSplash="1";}`,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[#F7F4EE] text-[#262720] selection:bg-[#6C824B] selection:text-[#F7F4EE]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-[#25311F] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F7F4EE] focus:outline-none focus:ring-2 focus:ring-[#DFBF9B]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
