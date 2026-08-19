"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { routing } from "@/i18n/routing";
import { ChevronDown, Menu, X } from "lucide-react";

const NAV_KEYS = [
  "home",
  "about",
  "services",
  "quote",
  "network",
  "news",
  "contact",
] as const;

const NETWORK_LINKS = [
  { href: "/network", labelKey: "networkInternational" },
  { href: "/network/domestic", labelKey: "networkDomestic" },
] as const;

const LOCALE_LABELS: Record<string, string> = {
  en: "English",
  fa: "دری",
  ps: "پشتو",
};

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [networkMenuOpen, setNetworkMenuOpen] = useState(false);
  const languageMenuRef = useRef<HTMLDivElement | null>(null);
  const networkMenuRef = useRef<HTMLLIElement | null>(null);
  const isRtl = locale === "fa" || locale === "ps";

  const navHrefs: Record<(typeof NAV_KEYS)[number], string> = {
    home: "/",
    about: "/about",
    services: "/services",
    quote: "/quote",
    network: "/network",
    news: "/news",
    contact: "/contact",
  };

  useEffect(() => {
    setMobileMenuOpen(false);
    setLanguageMenuOpen(false);
    setNetworkMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        languageMenuRef.current &&
        !languageMenuRef.current.contains(event.target as Node)
      ) {
        setLanguageMenuOpen(false);
      }
      if (
        networkMenuRef.current &&
        !networkMenuRef.current.contains(event.target as Node)
      ) {
        setNetworkMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-card">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/images/logo/logo.svg"
              alt="Kabul Cargo Logistics Company"
              width={478}
              height={655}
              sizes="(max-width: 768px) 80px, 100px"
              className="h-9 sm:h-10 md:h-11 w-auto object-contain"
            />
          </Link>
          <div className="flex items-center gap-6">
            <ul className="hidden lg:flex items-center gap-8">
              {NAV_KEYS.map((key) => {
                const href = navHrefs[key];
                const isActive =
                  key === "home"
                    ? pathname === "/"
                    : pathname.startsWith(href);
                if (key === "network") {
                  return (
                    <li key={key} ref={networkMenuRef} className="relative">
                      <button
                        type="button"
                        onClick={() => setNetworkMenuOpen((prev) => !prev)}
                        aria-haspopup="menu"
                        aria-expanded={networkMenuOpen}
                        className={`relative flex items-center gap-1 text-sm font-medium transition-colors duration-200 ${
                          isActive
                            ? "text-[rgb(12,81,76)]"
                            : "text-neutral-600 hover:text-accent"
                        }`}
                      >
                        {t(key)}
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            networkMenuOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div
                        className={`absolute start-0 top-full z-50 mt-3 min-w-[13rem] overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-card transition-opacity duration-150 ${
                          networkMenuOpen
                            ? "opacity-100"
                            : "pointer-events-none opacity-0"
                        }`}
                        role="menu"
                      >
                        {NETWORK_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            role="menuitem"
                            onClick={() => setNetworkMenuOpen(false)}
                            className={`block px-4 py-2.5 text-sm transition-colors ${
                              pathname === item.href
                                ? "bg-primary text-white"
                                : "text-neutral-700 hover:bg-accent-50 hover:text-accent"
                            }`}
                          >
                            {t(item.labelKey)}
                          </Link>
                        ))}
                      </div>
                    </li>
                  );
                }
                return (
                  <li key={key}>
                    <Link
                      href={href}
                      className={`relative text-sm font-medium transition-colors duration-200 after:absolute after:bottom-[-2px] after:start-0 after:h-0.5 after:w-full after:transition-transform after:duration-200 ${
                        isActive
                          ? "text-[rgb(12,81,76)] after:scale-x-100 after:bg-[rgb(12,81,76)]"
                          : "text-neutral-600 hover:text-accent after:origin-end after:scale-x-0 after:bg-accent hover:after:origin-start hover:after:scale-x-100"
                      }`}
                    >
                      {t(key)}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div ref={languageMenuRef} className="hidden lg:block relative">
              <button
                type="button"
                onClick={() => setLanguageMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-lg border border-neutral-200 px-3 py-1.5 text-sm font-medium text-neutral-700 hover:text-accent hover:bg-neutral-50 transition-colors"
                aria-haspopup="menu"
                aria-expanded={languageMenuOpen}
                aria-label={t("language")}
              >
                <span>{LOCALE_LABELS[locale] ?? locale.toUpperCase()}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    languageMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`absolute end-0 top-full mt-2 min-w-[10rem] overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-card transition-opacity duration-150 ${
                  languageMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
                role="menu"
              >
                {routing.locales.map((loc) => (
                  <Link
                    key={loc}
                    href={pathname}
                    locale={loc}
                    onClick={() => setLanguageMenuOpen(false)}
                    className={`block px-3 py-2 text-sm transition-colors ${
                      locale === loc
                        ? "bg-primary text-white"
                        : "text-neutral-700 hover:bg-accent-50 hover:text-accent"
                    }`}
                    role="menuitem"
                    title={LOCALE_LABELS[loc] ?? loc}
                  >
                    {LOCALE_LABELS[loc] ?? loc.toUpperCase()}
                  </Link>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg text-neutral-600 hover:text-accent hover:bg-neutral-100 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </Container>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/20"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden
        />
        <div
          className={`absolute top-0 h-full w-full max-w-sm bg-white shadow-xl flex flex-col transition-transform duration-300 ease-out ${
            isRtl ? "start-0" : "end-0"
          } ${mobileMenuOpen ? "translate-x-0" : isRtl ? "-translate-x-full" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between p-4 border-b border-neutral-200">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center shrink-0">
              <Image
                src="/images/logo/logo.svg"
                alt="Kabul Cargo Logistics Company"
                width={478}
                height={655}
                sizes="80px"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg text-neutral-600 hover:text-accent hover:bg-neutral-100 transition-colors"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto py-6 px-4">
            <ul className="space-y-1">
              {NAV_KEYS.map((key) => {
                const href = navHrefs[key];
                const isActive =
                  key === "home"
                    ? pathname === "/"
                    : pathname.startsWith(href);
                if (key === "network") {
                  return (
                    <li key={key}>
                      <p className="py-3 px-4 text-base font-medium text-neutral-700">
                        {t(key)}
                      </p>
                      <ul className="space-y-1 ps-4">
                        {NETWORK_LINKS.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block py-3 px-4 rounded-lg text-base font-medium transition-colors ${
                                pathname === item.href
                                  ? "text-[rgb(12,81,76)] bg-accent-50/50"
                                  : "text-neutral-700 hover:text-accent hover:bg-accent-50"
                              }`}
                            >
                              {t(item.labelKey)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                }
                return (
                  <li key={key}>
                    <Link
                      href={href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block py-3 px-4 rounded-lg text-base font-medium transition-colors ${
                        isActive
                          ? "text-[rgb(12,81,76)] bg-accent-50/50"
                          : "text-neutral-700 hover:text-accent hover:bg-accent-50"
                      }`}
                    >
                      {t(key)}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 pt-6 border-t border-neutral-200">
              <p className="px-4 mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {t("language")}
              </p>
              <div className="flex flex-wrap gap-2">
                {routing.locales.map((loc) => (
                  <Link
                    key={loc}
                    href={pathname}
                    locale={loc}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      locale === loc
                        ? "bg-primary text-white"
                        : "text-neutral-600 bg-neutral-100 hover:bg-accent-50 hover:text-accent"
                    }`}
                  >
                    {LOCALE_LABELS[loc] ?? loc.toUpperCase()}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
