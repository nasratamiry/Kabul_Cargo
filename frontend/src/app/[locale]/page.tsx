import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { SITE_URL } from "@/lib/constants";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("home");
  return {
    title: t("heroHeadlineLine1"),
    description: t("heroParagraph"),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: `${SITE_URL}/en`,
        fa: `${SITE_URL}/fa`,
        ps: `${SITE_URL}/ps`,
      },
    },
  };
}
import { Button } from "@/components/ui/Button";
import {
  Package,
  Zap,
  ShieldCheck,
  BadgeDollarSign,
  Award,
  Globe,
  Network,
  Layers,
  Home,
} from "lucide-react";
import NetworkSection from "@/components/home/NetworkSection";

const WHAT_WE_DO_KEYS = [
  { key: "whatWeDoNational", descKey: "whatWeDoNationalDesc", Icon: Globe },
  { key: "whatWeDoMultimodal", descKey: "whatWeDoMultimodalDesc", Icon: Layers },
  { key: "whatWeDoExport", descKey: "whatWeDoExportDesc", Icon: Package },
  { key: "whatWeDoDoorToDoor", descKey: "whatWeDoDoorToDoorDesc", Icon: Home },
  { key: "whatWeDoNetwork", descKey: "whatWeDoNetworkDesc", Icon: Network },
] as const;

const WHY_CHOOSE_KEYS = [
  { key: "fast", descKey: "fastDesc", Icon: Zap },
  { key: "secure", descKey: "secureDesc", Icon: ShieldCheck },
  { key: "affordable", descKey: "affordableDesc", Icon: BadgeDollarSign },
] as const;

const MEMBERSHIPS = [
  { name: "FIATA", subtitleKey: "authorizedMember", Icon: Award },
  {
    name: "WTC Kabul",
    subtitleKey: "wtcKabulDescription",
    Icon: Globe,
  },
] as const;

const CARD_BASE =
  "rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border-t-4 border-t-accent hover:bg-primary hover:border-primary";
const ICON_WRAPPER =
  "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 p-3 text-primary transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  return (
    <>
      <Section variant="default" className="!bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <div className="text-white">
            <h1 className="text-4xl font-semibold leading-relaxed tracking-tight sm:text-5xl lg:max-w-xl">
              <span className="block">{t("heroHeadlineLine1")}</span>
              <span className="mt-2 block leading-relaxed">
                {t("heroHeadlineLine2Before")}
                <span className="font-semibold text-accent-300">{t("heroHeadlineAccent")}</span>
                {t("heroHeadlineLine2After")}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-primary-100 leading-relaxed">
              {t("heroParagraph")}
            </p>
            <p className="mt-4 text-sm text-primary-200">
              {t("heroCredibility")}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/quote" variant="primary">
                {t("requestQuote")}
              </Button>
              <Button href="/services" variant="light">
                {t("exploreServices")}
              </Button>
            </div>
          </div>
          <div className="relative w-full max-w-xl mx-auto mt-10 lg:mt-0 opacity-0 animate-fade-in">
            <Image
              src="/images/hero/hero-illustration.svg"
              alt="Kabul Cargo Logistics Illustration"
              width={600}
              height={600}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </Section>

      <Section variant="tint" className="py-20">
        <h2 className="text-3xl font-bold text-primary mb-12 text-center">
          {t("whyChooseTitle")}
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {WHY_CHOOSE_KEYS.map(({ key, descKey, Icon }) => (
            <div key={key} className={`group text-center ${CARD_BASE}`}>
              <div className={`mx-auto mb-6 ${ICON_WRAPPER}`}>
                <Icon className="h-6 w-6" strokeWidth={2} />
              </div>
              <h3 className="text-xl font-semibold text-primary group-hover:text-white transition-colors duration-300">{t(key)}</h3>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 group-hover:text-primary-100 transition-colors duration-300">
                {t(descKey)}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section variant="default" className="py-20">
        <h2 className="text-3xl font-bold text-primary mb-4 text-center">
          {t("whatWeDoTitle")}
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-neutral-600 leading-relaxed">
          {t("servicesOverviewIntro")}
        </p>
        <div className="mb-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {WHAT_WE_DO_KEYS.map(({ key, descKey, Icon }) => (
            <div key={key} className={`group ${CARD_BASE}`}>
              <div className={`mb-6 ${ICON_WRAPPER}`}>
                <Icon className="h-6 w-6" strokeWidth={2} />
              </div>
              <h3 className="text-lg font-semibold text-primary group-hover:text-white transition-colors duration-300">{t(key)}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 group-hover:text-primary-100 transition-colors duration-300">
                {t(descKey)}
              </p>
            </div>
          ))}
        </div>
        <h2 className="text-3xl font-bold text-primary mb-6 text-center">
          {t("ourCustomersTitle")}
        </h2>
        <p className="mx-auto max-w-3xl text-center leading-relaxed text-neutral-600">
          {t("ourCustomersDesc")}
        </p>
      </Section>

      <NetworkSection />

      <Section variant="primary">
        <div className="mx-auto max-w-2xl py-4 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            {t("ctaHeadline")}
          </h2>
          <p className="mt-6 text-lg text-primary-100">{t("ctaParagraph")}</p>
          <div className="mt-10">
            <Button href="/quote" variant="cta">
              {t("ctaButton")}
            </Button>
          </div>
        </div>
      </Section>

      <Section variant="muted" className="py-20">
        <h2 className="text-3xl font-bold text-primary mb-4 text-center">
          {t("membershipsTitle")}
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-neutral-600 leading-relaxed">
          {t("heroCredibility")}
        </p>
        <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:gap-12">
          {MEMBERSHIPS.map(({ name, Icon, ...item }) => (
            <div
              key={name}
              className="group w-full max-w-[320px] rounded-xl border border-primary/20 bg-primary/5 p-6 text-center transition-all duration-300 hover:border-primary hover:bg-primary"
            >
              <div className={`mx-auto mb-4 ${ICON_WRAPPER}`}>
                <Icon className="h-6 w-6" strokeWidth={2} />
              </div>
              <h3 className="text-lg font-semibold text-primary group-hover:text-white transition-colors duration-300">{name}</h3>
              <p className="mt-3 text-sm text-neutral-600 group-hover:text-primary-100 transition-colors duration-300">
                {t(item.subtitleKey)}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
