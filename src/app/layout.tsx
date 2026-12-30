import type { Metadata, Viewport } from "next";
import { Geist_Mono, Poppins } from "next/font/google";
import localFont from "next/font/local";
import { Suspense } from "react";
import { BackToTop } from "@/components/BackToTop";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageBackNav } from "@/components/PageBackNav";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { IdentityHeader } from "@/components/IdentityHeader";
import { LanguageProvider } from "@/components/LanguageProvider";
import { NewsTicker } from "@/components/NewsTicker";
import { SchoolSignature } from "@/components/SchoolSignature";
import { SearchDialog } from "@/components/SearchDialog";
import { SkipLink } from "@/components/SkipLink";
import { site } from "@/lib/site";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const myanmar = localFont({
  src: [
    { path: "../fonts/Pyidaungsu-Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/Pyidaungsu-Bold.ttf", weight: "500", style: "normal" },
    { path: "../fonts/Pyidaungsu-Bold.ttf", weight: "600", style: "normal" },
    { path: "../fonts/Pyidaungsu-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-myanmar",
  display: "swap",
  adjustFontFallback: false,
});

const themeScript = `(function(){try{var t=localStorage.getItem("uit-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;var l=localStorage.getItem("uit-lang");if(l!=="en"&&l!=="my"){l="en";}document.documentElement.lang=l;document.documentElement.dataset.lang=l;}catch(e){}})();`;

export const metadata: Metadata = {
  title: {
    default: "UIT Innovation | NASA Space Apps projects from Yangon",
    template: "%s | UIT Innovation",
  },
  description: site.description,
  icons: { icon: site.logo },
  openGraph: {
    title: "UIT Innovation | NASA Space Apps projects from Yangon",
    description: site.description,
    siteName: site.name,
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1a1f" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${geistMono.variable} ${myanmar.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <LanguageProvider>
          <SkipLink />
          <NewsTicker />
          <IdentityHeader />
          <SchoolSignature />
          <Header />
          <main id="main" tabIndex={-1}>
            <Suspense fallback={null}>
              <Breadcrumbs />
            </Suspense>
            <PageBackNav />
            {children}
          </main>
          <Footer />
          <BackToTop />
          <SearchDialog />
        </LanguageProvider>
      </body>
    </html>
  );
}
