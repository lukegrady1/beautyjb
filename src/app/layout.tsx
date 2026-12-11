import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site.config";
import { theme } from "@/content/theme";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileActionBar } from "@/components/MobileActionBar";
import { RevealObserver } from "@/components/RevealObserver";
import { salonSchema } from "@/lib/schema";
import { inCity, siteUrl } from "@/lib/site";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SiteAnalytics } from "@/components/SiteAnalytics";

/* Manrope everywhere, same as the Stevie Cain build: headings carry weight
   and tight tracking, body text stays crisp on a phone. */
const sans = Manrope({
  variable: "--font-sans-family",
  subsets: ["latin"],
  display: "swap",
});

const description = `Hair designer ${site.owner} brings ${site.yearsExperience} years of artistry to color, highlights, razor and texture cuts, and wedding hair${inCity}. Request an appointment.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.name, template: `%s | ${site.name}` },
  description,
  applicationName: site.name,
  robots: { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: theme.accent,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  /*
    To try the backup palette, add data-theme="blue" to <html>.
    The inline script adds the `js` class before paint so scroll reveals
    never hide content for visitors without JavaScript.
  */
  return (
    <html lang="en" className={`${sans.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-ink focus:rounded-full focus:px-5 focus:py-3 focus:text-on-ink"
        >
          Skip to content
        </a>
        <JsonLd data={salonSchema()} />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
        <RevealObserver />
        <SiteAnalytics />
      </body>
      {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
    </html>
  );
}
