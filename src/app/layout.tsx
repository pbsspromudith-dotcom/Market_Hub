import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import ClientApp from "@/components/ClientApp";
import Script from "next/script";
import ThirdPartyScripts from "@/components/ThirdPartyScripts";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-manrope" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://hitads.ca"),
  title: "Free Classified Ads in Canada | Buy & Sell | HitAds.ca",
  description:
    "Buy and sell locally across Canada on HitAds.ca. Post free classified ads, find used cars, rentals, jobs, electronics, furniture and local services.",
  keywords: [
    "free classified ads Canada",
    "Canada classifieds",
    "Buy and sell Canada",
    "Post free ads Canada",
    "Free advertising sites Canada",
    "used cars Canada",
    "rentals Canada",
    "jobs Canada",
    "electronics",
    "furniture",
    "local services Canada",
    "HitAds.ca",
  ],
  alternates: {
    canonical: "https://hitads.ca",
  },
  openGraph: {
    title: "Free Classified Ads in Canada | Buy & Sell | HitAds.ca",
    description:
      "Buy and sell locally across Canada on HitAds.ca. Post free classified ads, find used cars, rentals, jobs, electronics, furniture and local services.",
    url: "https://hitads.ca",
    siteName: "HitAds.ca",
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Classified Ads in Canada | Buy & Sell | HitAds.ca",
    description:
      "Buy and sell locally across Canada on HitAds.ca. Post free classified ads, find used cars, rentals, jobs, electronics, furniture and local services.",
  },
  verification: {
    google: ["Wded4juWATB0pGbu0HrLHrUu7ujY55TlXEflNXejU7M", "c-cidgyEcNErCFJpYOhfp_RQm8Cqm9Xn1uHpVmNkvVM"],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <head>
        <meta name="google-site-verification" content="Wded4juWATB0pGbu0HrLHrUu7ujY55TlXEflNXejU7M" />
        <meta name="google-site-verification" content="c-cidgyEcNErCFJpYOhfp_RQm8Cqm9Xn1uHpVmNkvVM" />
        {/* Favicon links for Google Search crawler and modern browsers */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* Preconnect to Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Google Tag Manager (GTM-N6N7F2XC) - invisible head script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  'gtm.start': new Date().getTime(),
  event: 'gtm.js'
});`,
          }}
        />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-N6N7F2XC" />
      </head>
      <body className={`min-h-full flex flex-col bg-background-light text-slate-900 ${inter.variable} ${manrope.variable} ${inter.className}`}>
        {/* Google Tag Manager (noscript) - invisible fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P9WWQ4H7"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N6N7F2XC"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <ClientApp>
          {children}
        </ClientApp>

        {/* Optimized Third Party Marketing & Ad Scripts */}
        <ThirdPartyScripts />
      </body>
    </html>
  );
}
