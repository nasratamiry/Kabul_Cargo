import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Link } from "@/i18n/navigation";
import { SITE_URL } from "@/lib/constants";
import { getDomesticOffices } from "@/lib/domesticNetwork";
import { DomesticNetworkDirectory } from "@/components/network/DomesticNetworkDirectory";
import { NetworkTabs } from "@/components/network/NetworkTabs";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "networkDomestic" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical: `/${locale}/network/domestic`,
      languages: {
        en: `${SITE_URL}/en/network/domestic`,
        fa: `${SITE_URL}/fa/network/domestic`,
        ps: `${SITE_URL}/ps/network/domestic`,
      },
    },
  };
}

export default async function DomesticNetworkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("networkDomestic");
  const offices = getDomesticOffices(locale);

  return (
    <>
      <section
        className="relative overflow-hidden py-24 sm:py-28"
        style={{
          background:
            "linear-gradient(135deg, rgb(12, 81, 76) 0%, rgb(10, 65, 61) 50%, rgb(8, 49, 46) 100%)",
        }}
        aria-labelledby="domestic-network-hero-title"
      >
        <Container>
          <div className="text-center text-white opacity-0 animate-fade-up [animation-fill-mode:forwards]">
            <h1
              id="domestic-network-hero-title"
              className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            >
              {t("heroTitle")}
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-primary-100 sm:text-xl">
              {t("heroSubtitle")}
            </p>
          </div>
        </Container>
      </section>

      <NetworkTabs active="/network/domestic" />

      <Section variant="default">
        <div className="space-y-10">
          <h2 className="text-center text-2xl font-bold text-primary sm:text-3xl">
            {t("directoryTitle")}
          </h2>
          <DomesticNetworkDirectory offices={offices} />
        </div>
      </Section>

      <Section variant="tint">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-primary sm:text-3xl">{t("ctaTitle")}</h2>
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
