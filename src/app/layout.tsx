import type { Metadata, Viewport } from "next";
import { Geist_Mono, Lora, Poppins } from "next/font/google";
import { Suspense } from "react";
import { BackToTop } from "@/components/BackToTop";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SearchDialog } from "@/components/SearchDialog";
import { site } from "@/lib/site";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const themeScript = `(function(){try{var t=localStorage.getItem("uit-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;}catch(e){}})();`;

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
    { media: "(prefers-color-scheme: light)", color: "#f4f8f8" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1a1f" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${lora.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link button-md" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Suspense fallback={null}>
            <Breadcrumbs />
          </Suspense>
          {children}
        </main>
        <Footer />
        <BackToTop />
        <SearchDialog />
      </body>
    </html>
  );
}
