import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { agentSearchMeta } from "@/lib/seo/agent-search";
import { siteGraph, jsonLdHtml } from "@/lib/seo/jsonld";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { PromoBar } from "@/components/layout/PromoBar";
import { Container } from "@/components/ui/container";
import { SearchProvider } from "@/components/search/SearchProvider";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
// Mono sets the wordmark and the small box labels on every page, but none of
// the LCP text, so it is not preloaded: a preload would compete with the body
// font, and next/font's metric-adjusted fallback keeps the swap from shifting.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: site.description,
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
  other: {
    "google-adsense-account": "ca-pub-7682614488237262",
    ...agentSearchMeta,
  },
  // Icons are auto-wired from the app dir: favicon.ico, icon.svg, apple-icon.png.
};

const jsonLd = siteGraph();

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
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
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7682614488237262"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SearchProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
            >
              Skip to content
            </a>
            {/* Applies the dismissal before first paint — same technique as
                next-themes uses for the theme class, so there is no flash
                and no layout shift either way. */}
            <script
              dangerouslySetInnerHTML={{
                __html: `try{if(localStorage.getItem('promo-dismissed-v1')==='1')document.documentElement.dataset.promo='off'}catch(e){}`,
              }}
            />
            <PromoBar />
            <Nav />
            <main id="main" tabIndex={-1} className="focus:outline-none">
              <Container className="min-h-[60vh] py-8 sm:py-12">
                {children}
              </Container>
            </main>
            <Footer />
            <Toaster richColors position="bottom-right" />
          </SearchProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
