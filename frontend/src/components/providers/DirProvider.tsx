"use client";

import { useLocale } from "next-intl";
import { useEffect } from "react";

export function DirProvider({ children }: { children: React.ReactNode }) {
  const locale = useLocale();

  useEffect(() => {
    const dir = locale === "fa" || locale === "ps" ? "rtl" : "ltr";
    const lang = locale === "en" ? "en" : locale === "fa" ? "fa" : "ps";
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [locale]);

  return <>{children}</>;
}
