import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { SITE_URL } from "@/lib/constants";
import type { Metadata } from "next";

interface ProjectSlugPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: ProjectSlugPageProps): Promise<Metadata> {
  await params;
  return {
    title: "Project | Kabul Cargo",
    alternates: {
      canonical: "/",
      languages: {
        en: `${SITE_URL}/en`,
        fa: `${SITE_URL}/fa`,
        ps: `${SITE_URL}/ps`,
      },
    },
  };
}

export default async function ProjectSlugPage({ params }: ProjectSlugPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  notFound();
}
