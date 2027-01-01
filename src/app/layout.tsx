import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { agentSearchMeta } from "@/lib/seo/agent-search";
import { siteGraph, jsonLdHtml } from "@/lib/seo/jsonld";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { PromoBar } from "@/components/layout/PromoBar";
import { ScrollReset } from "@/components/layout/ScrollReset";
import { resolveSponsor } from "@/lib/sponsors";
import { Container } from "@/components/ui/container";
import { SearchProvider } from "@/components/search/SearchProvider";
import { DeferredToaster } from "@/components/layout/DeferredToaster";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});
// Mono sets tracked Swiss micro-labels, indices, and code; skip preload.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: site.description,
  // Prevent iOS Safari from auto-linking numbers/dates/emails before React
  // hydrates, which triggers React hydration error #418 on mobile Safari.
  formatDetection: {
    telephone: false,
    date: false,
    email: false,
    address: false,
  },
  // No `alternates` here: a canonical set in the layout is inherited by every
  // route that doesn't declare its own (the 404 pointed at the home page).
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: site.xHandle,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: agentSearchMeta,
  // Icons are auto-wired from the app dir: favicon.ico, icon.svg, apple-icon.png.
};

const jsonLd = siteGraph();

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const topBarCampaign = resolveSponsor("top-bar");
  const promoStorageKey = topBarCampaign
    ? `promo-dismissed:${topBarCampaign.id}`
    : null;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Impact site verification requires the non-standard `value` attribute, which Next.js `metadata.other` (emits `content`) cannot produce. */}
        <meta
          name="impact-site-verification"
          {...({
            value: "ed3da380-c6a1-481d-8350-34d2d2659c72",
          } as Record<string, string>)}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${newsreader.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          defer
          src="https://collect.trimstats.com/t.js"
          data-site="pk_live_a43efd374f1ffb75adf9f0cf"
          data-mode="first-party"
          data-friction="true"
          data-vitals="true"
          data-errors="true"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }}
        />
        <SearchProvider>
          <ScrollReset />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          {/* Applies the dismissal before first paint so there is no flash
              and no layout shift either way. */}
          {promoStorageKey && (
            <script
              dangerouslySetInnerHTML={{
                __html: `try{if(localStorage.getItem(${JSON.stringify(promoStorageKey)})==='1')document.documentElement.dataset.promo='off'}catch(e){}`,
              }}
            />
          )}
          <PromoBar campaign={topBarCampaign} storageKey={promoStorageKey} />
          <Nav />
          <main id="main" tabIndex={-1} className="focus:outline-none">
            <Container className="min-h-[60vh] py-8 sm:py-12">
              {children}
            </Container>
          </main>
          <Footer />
          <DeferredToaster />
        </SearchProvider>
      </body>
    </html>
  );
}
