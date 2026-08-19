import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { routing } from "@/i18n/routing";
import { getNews, getServices } from "@/lib/api";
import { STATIC_SERVICES } from "@/lib/servicesConfig";

const STATIC_PATHS = ["", "/about", "/services", "/quote", "/network", "/news", "/contact"] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locales = routing.locales;
  const entries: MetadataRoute.Sitemap = [];

  // Static pages for each locale (next-intl localePrefix: always => /en, /fa, /ps)
  for (const locale of locales) {
    for (const path of STATIC_PATHS) {
      const segment = path ? `/${locale}${path}` : `/${locale}`;
      entries.push({
        url: `${SITE_URL}${segment}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.8,
        alternates: {
          languages: {
            en: path === "" ? `${SITE_URL}/en` : `${SITE_URL}/en${path}`,
            fa: path === "" ? `${SITE_URL}/fa` : `${SITE_URL}/fa${path}`,
            ps: path === "" ? `${SITE_URL}/ps` : `${SITE_URL}/ps${path}`,
          },
        },
      });
    }
  }

  // Service pages (static slugs + API)
  const serviceSlugs = new Set<string>(STATIC_SERVICES.map((s) => s.slug));
  try {
    const apiServices = await getServices();
    apiServices.forEach((s) => s.slug && serviceSlugs.add(s.slug));
  } catch {
    // API unavailable at build
  }
  for (const locale of locales) {
    for (const slug of Array.from(serviceSlugs)) {
      const path = `/${locale}/services/${slug}`;
      entries.push({
        url: `${SITE_URL}${path}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: {
            en: `${SITE_URL}/en/services/${slug}`,
            fa: `${SITE_URL}/fa/services/${slug}`,
            ps: `${SITE_URL}/ps/services/${slug}`,
          },
        },
      });
    }
  }

  // News articles
  try {
    const articles = await getNews();
    for (const locale of locales) {
      for (const a of articles) {
        entries.push({
          url: `${SITE_URL}/${locale}/news/${a.slug}`,
          lastModified: a.created_at ? new Date(a.created_at) : new Date(),
          changeFrequency: "weekly",
          priority: 0.6,
          alternates: {
            languages: {
              en: `${SITE_URL}/en/news/${a.slug}`,
              fa: `${SITE_URL}/fa/news/${a.slug}`,
              ps: `${SITE_URL}/ps/news/${a.slug}`,
            },
          },
        });
      }
    }
  } catch {
    // API unavailable
  }

  return entries;
}
