import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { SITE_URL } from "@/lib/constants";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("nav");
  const tContact = await getTranslations("contact");
  return {
    title: t("contact"),
    description: tContact("description"),
    alternates: {
      canonical: `/${locale}/contact`,
      languages: {
        en: `${SITE_URL}/en/contact`,
        fa: `${SITE_URL}/fa/contact`,
        ps: `${SITE_URL}/ps/contact`,
      },
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  const tContact = await getTranslations("contact");

  return (
    <Section variant="default">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          {t("contact")}
        </h1>
        <p className="mt-4 text-neutral-600">
          {tContact("description")}
        </p>
        <ContactForm />
      </div>
    </Section>
  );
}
