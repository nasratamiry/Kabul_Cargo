import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getNews } from "@/lib/api";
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
  const tNews = await getTranslations("news");
  const path = `/${locale}/news`;
  return {
    title: t("news"),
    description: tNews("description"),
    alternates: {
      canonical: path,
      languages: {
        en: `${SITE_URL}/en/news`,
        fa: `${SITE_URL}/fa/news`,
        ps: `${SITE_URL}/ps/news`,
      },
    },
  };
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nav");
  const tNews = await getTranslations("news");

  let articles: Awaited<ReturnType<typeof getNews>> = [];
  try {
    articles = await getNews(locale);
  } catch {
    // Handle API errors gracefully
  }

  return (
    <Section variant="default">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          {t("news")}
        </h1>
        <p className="mt-4 text-neutral-600 max-w-2xl">
          {tNews("description")}
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Link key={article.id} href={`/news/${article.slug}`}>
              <article className="bg-white border border-neutral-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow h-full flex flex-col">
                {article.featured_image ? (
                  <div className="aspect-video relative bg-neutral-100 shrink-0">
                    <Image
                      src={article.featured_image}
                      alt={article.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-neutral-100 shrink-0" />
                )}
                <div className="p-6 flex-1 flex flex-col">
                  <time className="text-xs text-neutral-500" dateTime={article.published_date}>
                    {new Date(article.published_date).toLocaleDateString(locale)}
                  </time>
                  <h2 className="mt-2 text-lg font-semibold text-primary">
                    {article.title}
                  </h2>
                  <p className="mt-2 text-neutral-600 text-sm line-clamp-3">
                    {article.excerpt}
                  </p>
                  {article.author_name && (
                    <p className="mt-2 text-sm text-neutral-500">
                      {article.author_name}
                    </p>
                  )}
                </div>
              </article>
            </Link>
          ))}
        </div>

        {articles.length === 0 && (
          <div className="mt-12 text-center py-16 border border-neutral-200 rounded-lg">
            <p className="text-neutral-500">{tNews("noArticles")}</p>
          </div>
        )}
      </div>
    </Section>
  );
}
