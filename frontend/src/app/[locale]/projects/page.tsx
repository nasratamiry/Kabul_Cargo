import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { SITE_URL } from "@/lib/constants";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("nav");
  const tProjects = await getTranslations("projects");
  return {
    title: t("projects"),
    description: tProjects("description"),
    alternates: {
      canonical: `/${locale}/projects`,
      languages: {
        en: `${SITE_URL}/en/projects`,
        fa: `${SITE_URL}/fa/projects`,
        ps: `${SITE_URL}/ps/projects`,
      },
    },
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  notFound();
}
