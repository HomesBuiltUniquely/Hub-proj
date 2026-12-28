import Script from "next/script";
import Header from "./Header";
import Footer from "./Footer";
import { getOffer } from "@/new-site/lib/settings";

// Raise this number after editing a file in public/assets/css or public/assets/js, so visitors get the new copy.
const ASSET_VERSION = "7";

// The frame around every page: fonts, stylesheet, header, footer and the three scripts.
export default function Shell({ children, bodyClass, home = false }: { children: React.ReactNode; bodyClass?: string; home?: boolean }) {
  return (
    <html lang="en-IN" data-root="/">
      <head>
        <link rel="preload" href="/assets/fonts/Manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/assets/fonts/WulkanDisplayRegular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="stylesheet" href={`/assets/css/site.css?v=${ASSET_VERSION}`} />
        <meta name="theme-color" content="#2a1e18" />
      </head>
      <body className={bodyClass}>
        <Header />
        {children}
        <Footer />
        {/* Offer pop-up settings, edited in the admin screen (content/new-site/settings/offer.json). popup.js reads this. */}
        <script id="hub-offer" type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getOffer()).replace(/</g, "\\u003c") }} />
        <Script src={`/assets/js/site.js?v=${ASSET_VERSION}`} strategy="afterInteractive" />
        {home && <Script src={`/assets/js/home.js?v=${ASSET_VERSION}`} strategy="afterInteractive" />}
        <Script src={`/assets/js/popup.js?v=${ASSET_VERSION}`} strategy="afterInteractive" />
      </body>
    </html>
  );
}
