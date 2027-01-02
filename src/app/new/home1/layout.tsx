import Script from "next/script";

const ASSET_VERSION = "33";

export default function NewHomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Script src={`/assets/js/home.js?v=${ASSET_VERSION}`} strategy="afterInteractive" />
      <Script src={`/assets/js/calculator.js?v=${ASSET_VERSION}`} strategy="afterInteractive" />
    </>
  );
}
