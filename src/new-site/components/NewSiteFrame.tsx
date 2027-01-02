"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";

export default function NewSiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/new/home1" || pathname === "/new/home1/";

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    html.lang = "en-IN";
    html.dataset.root = "/";
    body.classList.add("hub-new-site");
    body.classList.toggle("page", !isHome);
    return () => {
      body.classList.remove("hub-new-site", "page", "menu-open", "has-cursor");
    };
  }, [isHome]);

  return (
    <div className={isHome ? undefined : "page"}>
      <Header />
      {children}
      <Footer />
    </div>
  );
}
