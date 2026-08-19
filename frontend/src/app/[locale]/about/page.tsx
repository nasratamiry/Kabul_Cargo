import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { SITE_URL } from "@/lib/constants";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("nav");
  const tAbout = await getTranslations("about");
  return {
    title: t("about"),
    description: tAbout("description"),
    alternates: {
      canonical: `/${locale}/about`,
      languages: {
        en: `${SITE_URL}/en/about`,
        fa: `${SITE_URL}/fa/about`,
        ps: `${SITE_URL}/ps/about`,
      },
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  const tAbout = await getTranslations("about");

  return (
    <Section variant="default">
      <div className="max-w-3xl space-y-10">
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          {t("about")}
        </h1>
        <p className="text-neutral-600 leading-relaxed">
          {tAbout("description")}
        </p>
        <p className="text-neutral-600 leading-relaxed">
          {tAbout("background")}
        </p>
        <p className="text-neutral-600 leading-relaxed">
          {tAbout("scope")}
        </p>
        <div className="pt-6 border-t border-neutral-200 space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-primary mb-2">
              {tAbout("visionTitle")}
            </h2>
            <p className="text-neutral-600 leading-relaxed">
              {tAbout("vision")}
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-primary mb-2">
              {tAbout("missionTitle")}
            </h2>
            <p className="text-neutral-600 leading-relaxed">
              {tAbout("mission")}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
