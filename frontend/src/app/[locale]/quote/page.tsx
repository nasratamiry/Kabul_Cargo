import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { SITE_URL } from "@/lib/constants";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("quote");
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}/quote`,
      languages: {
        en: `${SITE_URL}/en/quote`,
        fa: `${SITE_URL}/fa/quote`,
        ps: `${SITE_URL}/ps/quote`,
      },
    },
  };
}

export default async function QuotePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("quote");

  return (
    <Section variant="muted">
      <div className="mx-auto max-w-[800px]">
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-6 text-lg text-neutral-600">{t("description")}</p>
        <QuoteForm />
      </div>
    </Section>
  );
}
