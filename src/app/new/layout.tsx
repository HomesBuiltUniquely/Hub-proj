import type { Metadata } from "next";
import Script from "next/script";
import NewSiteFrame from "@/new-site/components/NewSiteFrame";
import { getOffer } from "@/new-site/lib/settings";
import { siteMetadata } from "@/new-site/lib/site";

const ASSET_VERSION = "32";

export const metadata: Metadata = siteMetadata;

export default function NewSiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preload" href="/assets/fonts/Manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/assets/fonts/WulkanDisplayRegular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="stylesheet" href={`/assets/css/site.css?v=${ASSET_VERSION}`} />
      <NewSiteFrame>{children}</NewSiteFrame>
      <script
        id="hub-offer"
        type="application/json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getOffer()).replace(/</g, "\\u003c") }}
      />
      <Script src={`/assets/js/site.js?v=${ASSET_VERSION}`} strategy="afterInteractive" />
      <Script src={`/assets/js/popup.js?v=${ASSET_VERSION}`} strategy="afterInteractive" />
    </>
  );
}
