import type { Metadata } from "next";

export const SITE_URL = "https://hubinterior.com";

// Defaults for every page. Each page sets its own title and description on top of these.
export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "HUB Interior", template: "%s | HUB Interior" },
  icons: { icon: "/assets/img/favicon.png" },
  openGraph: { siteName: "HUB Interior", locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image" },
};
