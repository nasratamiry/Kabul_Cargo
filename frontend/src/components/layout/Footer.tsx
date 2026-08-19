import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Phone, Mail, Globe, MapPin } from "lucide-react";
import { SITE_URL } from "@/lib/constants";

const COMPANY_LINKS = [
  { href: "/about", labelKey: "aboutUs" as const },
  { href: "/news", labelKey: "news" as const },
] as const;

const SERVICE_LINKS = [
  { href: "/services", labelKey: "ourServices" as const },
  { href: "/quote", labelKey: "requestQuote" as const },
  { href: "/network", labelKey: "globalNetwork" as const },
  { href: "/network/domestic", labelKey: "domesticNetwork" as const },
] as const;

const ADDRESS_GOOGLE_MAPS =
  "https://www.google.com/maps/search/?api=1&query=Qalla-e-Fatullah,+Kabul,+Afghanistan";

export async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const tNav = await getTranslations({ locale, namespace: "nav" });

  return (
    <footer className="bg-primary text-neutral-200">
      <Container>
        <div
          className="flex justify-start pt-12 pb-8"
          dir={locale === "fa" || locale === "ps" ? "rtl" : "ltr"}
        >
          <Link href="/" className="inline-block shrink-0 rounded-lg bg-white/95 px-2 py-1.5 shadow-sm">
            <Image
              src="/images/logo/logo.svg"
              alt={t("logoAlt")}
              width={478}
              height={655}
              sizes="(max-width: 768px) 80px, 100px"
              className="h-9 md:h-10 w-auto object-contain"
            />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-16">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {t("company")}
            </h3>
            <ul className="space-y-3">
              {COMPANY_LINKS.map(({ href, labelKey }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm transition-colors hover:text-accent-300"
                  >
                    {labelKey === "aboutUs" ? t("aboutUs") : tNav(labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {t("services")}
            </h3>
            <ul className="space-y-3">
              {SERVICE_LINKS.map(({ href, labelKey }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm transition-colors hover:text-accent-300"
                  >
                    {t(labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {t("contactInfo")}
            </h3>
            <ul className="space-y-2" role="list">
              <li className="flex flex-row rtl:flex-row-reverse items-start gap-3">
                <Phone className="w-5 h-5 shrink-0 mt-0.5" aria-hidden />
                <a
                  href="tel:+93794450486"
                  className="text-sm transition-colors hover:text-accent-300"
                  aria-label={t("phone")}
                >
                  <span dir="ltr" className="inline-block">
                    {t("phoneValue")}
                  </span>
                </a>
              </li>
              <li className="flex flex-row rtl:flex-row-reverse items-start gap-3">
                <Mail className="w-5 h-5 shrink-0 mt-0.5" aria-hidden />
                <a
                  href={`mailto:${t("emailValue")}`}
                  className="text-sm transition-colors hover:text-accent-300"
                  aria-label={t("email")}
                >
                  <span dir="ltr" className="inline-block">
                    {t("emailValue")}
                  </span>
                </a>
              </li>
              <li className="flex flex-row rtl:flex-row-reverse items-start gap-3">
                <Globe className="w-5 h-5 shrink-0 mt-0.5" aria-hidden />
                <a
                  href={SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:text-accent-300"
                  aria-label={t("website")}
                >
                  <span dir="ltr" className="inline-block">
                    {SITE_URL.replace(/^https?:\/\//, "")}
                  </span>
                </a>
              </li>
              <li className="flex flex-row rtl:flex-row-reverse items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" aria-hidden />
                <a
                  href={ADDRESS_GOOGLE_MAPS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:text-accent-300"
                  aria-label={t("address")}
                >
                  <span dir="ltr" className="inline-block">{t("addressValue")}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-400 py-6 space-y-1">
          <p className="text-sm text-neutral-400">
            {t("copyright", { year: new Date().getFullYear() })}
          </p>
          <p className="text-xs text-neutral-500">
            {t("developedBy")}
            <a
              href="https://amu.one"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-accent-300 transition-colors"
            >
              Etihad Amu
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
