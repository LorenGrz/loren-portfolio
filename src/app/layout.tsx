import type { Metadata } from "next";
import { Mona_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const monaSans = Mona_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-mona-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL = "https://lorengrz.github.io";

// Only the Material Symbols glyphs actually rendered on the page.
const MATERIAL_SYMBOLS = [
  "terminal",
  "dns",
  "storage",
  "settings",
  "query_stats",
  "auto_stories",
  "alternate_email",
  "code",
  "person",
  "chat",
  "close",
  "description",
  "open_in_new",
  "menu",
  "smart_toy",
  "pause",
  "play_arrow",
  "download",
  "arrow_downward",
].sort().join(",");

const description =
  "Portfolio de Lorenzo Graizzaro, Software Developer & AI Engineer con proyectos en React/Next.js, TypeScript, Node.js/NestJS, Kotlin, Spring Boot, Docker y bases de datos SQL.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Lorenzo Graizzaro | Software Developer & AI Engineer",
  description,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/icon.png",
  },
  openGraph: {
    title: "Lorenzo Graizzaro | Software Developer & AI Engineer",
    description,
    url: "/",
    siteName: "Lorenzo Graizzaro",
    locale: "es_AR",
    images: [{ url: "/me.jpg", width: 1080, height: 1080, alt: "Lorenzo Graizzaro" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lorenzo Graizzaro | Software Developer & AI Engineer",
    description,
    images: ["/me.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Lorenzo Graizzaro",
  jobTitle: "Software Developer & AI Engineer",
  url: SITE_URL,
  image: `${SITE_URL}/me.jpg`,
  email: "mailto:lorenzograizzaro55@gmail.com",
  sameAs: [
    "https://github.com/LorenGrz",
    "https://linkedin.com/in/lorenzo-graizzaro",
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "NestJS",
    "Kotlin",
    "Spring Boot",
    "PostgreSQL",
    "Docker",
    "AWS",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`h-full scroll-smooth antialiased ${monaSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Progressive enhancement flag: JS-only motion (hero entrance, pinned project chapters) is gated on html.js. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        { }
        <link
          rel="stylesheet"
          href={`https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=${MATERIAL_SYMBOLS}&display=swap`}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-full bg-background text-on-surface" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
