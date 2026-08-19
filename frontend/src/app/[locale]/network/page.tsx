import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Link } from "@/i18n/navigation";
import { SITE_URL } from "@/lib/constants";
import { NetworkTabs } from "@/components/network/NetworkTabs";
import type { Metadata } from "next";
import {
  Globe,
  Truck,
  Plane,
  Ship,
  Train,
  Layers,
  Check,
} from "lucide-react";


const REGIONS = [
  { key: "regionSouthAsia", descKey: "regionSouthAsiaDesc", Icon: Globe },
  { key: "regionCentralAsia", descKey: "regionCentralAsiaDesc", Icon: Globe },
  { key: "regionMiddleEast", descKey: "regionMiddleEastDesc", Icon: Globe },
  { key: "regionEurope", descKey: "regionEuropeDesc", Icon: Globe },
  { key: "regionChina", descKey: "regionChinaDesc", Icon: Globe },
  { key: "regionWorldwidePorts", descKey: "regionWorldwidePortsDesc", Icon: Globe },
] as const;

const TRANSPORTS = [
  { key: "transportRoad", descKey: "transportRoadDesc", Icon: Truck },
  { key: "transportAir", descKey: "transportAirDesc", Icon: Plane },
  { key: "transportSea", descKey: "transportSeaDesc", Icon: Ship },
  { key: "transportRail", descKey: "transportRailDesc", Icon: Train },
  { key: "transportMultimodal", descKey: "transportMultimodalDesc", Icon: Layers },
] as const;

const CUSTOMS_ITEMS = [
  "customsItem1",
  "customsItem2",
  "customsItem3",
  "customsItem4",
  "customsItem5",
  "customsItem6",
] as const;

const MEMBERSHIPS = [
  { key: "membershipFIATA", label: "FIATA" },
  { key: "membershipWTC", label: "WTC Kabul" },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("nav");
  const tNetwork = await getTranslations("network");
  const description =
    (tNetwork("heroSubtitle") as string) ||
    "Connecting Afghanistan to South Asia, Central Asia, Middle East, Europe and worldwide trade routes.";
  return {
    title: locale === "en" ? "Network & Partners | KabulCargo" : t("network"),
    description,
    alternates: {
      canonical: `/${locale}/network`,
      languages: {
        en: `${SITE_URL}/en/network`,
        fa: `${SITE_URL}/fa/network`,
        ps: `${SITE_URL}/ps/network`,
      },
    },
  };
}

export default async function NetworkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("network");

  return (
    <>
      {/* Section 1 – Hero */}
      <section
        className="relative overflow-hidden py-24 sm:py-28"
        style={{
          background: "linear-gradient(135deg, rgb(12, 81, 76) 0%, rgb(10, 65, 61) 50%, rgb(8, 49, 46) 100%)",
        }}
        aria-labelledby="network-hero-title"
      >
        <Container>
          <div className="text-center text-white opacity-0 animate-fade-up [animation-fill-mode:forwards]">
            <h1
              id="network-hero-title"
              className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            >
              {t("heroTitle")}
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg text-primary-100 leading-relaxed sm:text-xl">
              {t("heroSubtitle")}
            </p>
          </div>
        </Container>
      </section>

      <NetworkTabs active="/network" />

      {/* Section 2 – Global Coverage Regions */}
      <Section variant="default">
        <div className="space-y-16">
          <h2 className="text-2xl font-bold text-primary text-center sm:text-3xl">
            {t("globalCoverageTitle")}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REGIONS.map(({ key, descKey, Icon }, i) => (
              <div
                key={key}
                className="relative overflow-hidden rounded-2xl border border-neutral-200 border-t-4 border-t-primary bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover opacity-0 animate-fade-up [animation-fill-mode:forwards]"
                style={{ animationDelay: `${(i + 1) * 0.08}s` }}
              >
                <div className="flex h-9 w-9 items-center justify-center text-[rgb(12,81,76)]">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-primary">
                  {t(key)}
                </h3>
                <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
                  {t(descKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Section 3 – Transport Network */}
      <Section variant="muted">
        <div className="space-y-16">
          <h2 className="text-2xl font-bold text-primary text-center sm:text-3xl">
            {t("transportTitle")}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {TRANSPORTS.map(({ key, descKey, Icon }, i) => (
              <div
                key={key}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover opacity-0 animate-fade-up [animation-fill-mode:forwards]"
                style={{ animationDelay: `${(i + 1) * 0.08}s` }}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-primary">
                  {t(key)}
                </h3>
                <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
                  {t(descKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Section 4 – Customs & Trade Network */}
      <Section variant="default">
        <div className="space-y-16">
          <h2 className="text-2xl font-bold text-primary text-center sm:text-3xl">
            {t("customsTitle")}
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <ul className="space-y-4 opacity-0 animate-fade-up [animation-fill-mode:forwards]" style={{ animationDelay: "0.1s" }}>
              {CUSTOMS_ITEMS.slice(0, 3).map((itemKey) => (
                <li key={itemKey} className="flex items-start gap-3 text-neutral-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm leading-relaxed sm:text-base">{t(itemKey)}</span>
                </li>
              ))}
            </ul>
            <ul className="space-y-4 opacity-0 animate-fade-up [animation-fill-mode:forwards]" style={{ animationDelay: "0.15s" }}>
              {CUSTOMS_ITEMS.slice(3, 6).map((itemKey) => (
                <li key={itemKey} className="flex items-start gap-3 text-neutral-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm leading-relaxed sm:text-base">{t(itemKey)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Section 5 – International Membership */}
      <Section variant="tint">
        <div className="space-y-16">
          <h2 className="text-2xl font-bold text-primary text-center sm:text-3xl">
            {t("membershipTitle")}
          </h2>
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-8">
            {MEMBERSHIPS.map(({ key, label }) => (
              <div
                key={key}
                className="inline-flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-8 py-5 shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-primary/30 opacity-0 animate-fade-up [animation-fill-mode:forwards]"
                style={{ animationDelay: "0.2s" }}
              >
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                  {label}
                </span>
                <span className="text-sm font-medium text-neutral-700 sm:text-base">
                  {t(key)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Section 6 – CTA */}
      <Section variant="tint">
        <div className="mx-auto max-w-2xl text-center opacity-0 animate-fade-up [animation-fill-mode:forwards]">
          <h2 className="text-2xl font-bold text-primary sm:text-3xl">
            {t("ctaTitle")}
          </h2>
          <div className="mt-10">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center rounded-full bg-[rgb(12,81,76)] px-10 py-3.5 text-base font-semibold text-white transition-all duration-200 hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              {t("ctaButton")}
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
