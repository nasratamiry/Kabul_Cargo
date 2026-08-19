import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { getNewsBySlug } from "@/lib/api";
import { Section } from "@/components/ui/Section";
import { SITE_URL } from "@/lib/constants";
import type { Metadata } from "next";

const DESCRIPTION_MAX_LENGTH = 160;

function truncateForMeta(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "…";
}

interface NewsSlugPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: NewsSlugPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  let article: Awaited<ReturnType<typeof getNewsBySlug>> = null;
  try {
    article = await getNewsBySlug(slug, locale);
  } catch {
    return { title: "News | Kabul Cargo" };
  }
  if (!article) {
    return { title: "News | Kabul Cargo" };
  }
  const title = article.meta_title || article.title;
  const description = article.meta_description
    ? truncateForMeta(article.meta_description, DESCRIPTION_MAX_LENGTH)
    : truncateForMeta(article.excerpt, DESCRIPTION_MAX_LENGTH);
  const canonical = `/${locale}/news/${slug}`;
  const url = `${SITE_URL}/${locale}/news/${slug}`;
  const image = article.featured_image || `${SITE_URL}/images/logo/logo.svg`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: `${SITE_URL}/en/news/${slug}`,
        fa: `${SITE_URL}/fa/news/${slug}`,
        ps: `${SITE_URL}/ps/news/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      type: "article",
      url,
      publishedTime: article.published_date,
      authors: article.author_name ? [article.author_name] : undefined,
      images: [{ url: image, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function NewsSlugPage({ params }: NewsSlugPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  let article: Awaited<ReturnType<typeof getNewsBySlug>> = null;
  try {
    article = await getNewsBySlug(slug, locale);
  } catch {
    notFound();
  }
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.featured_image || undefined,
    datePublished: article.published_date,
    author: article.author_name
      ? { "@type": "Person", name: article.author_name }
      : undefined,
    publisher: {
      "@type": "Organization",
      name: "Kabul Cargo",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo/logo.svg` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/${locale}/news/${slug}` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Section variant="default">
        <article className="max-w-3xl mx-auto">
          <header>
            <time
              className="text-sm text-neutral-500"
              dateTime={article.published_date}
            >
              {new Date(article.published_date).toLocaleDateString(locale)}
            </time>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              {article.title}
            </h1>
            {article.author_name && (
              <p className="mt-2 text-neutral-600">{article.author_name}</p>
            )}
          </header>
          {article.featured_image && (
            <div className="mt-6 aspect-video relative rounded-lg overflow-hidden bg-neutral-100">
              <Image
                src={article.featured_image}
                alt={article.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </div>
          )}
          <div className="mt-8 prose prose-neutral max-w-none">
            {!article.content ? (
              <p className="text-neutral-600 leading-relaxed">
                {article.excerpt}
              </p>
            ) : typeof article.content === "string" &&
              (article.content.startsWith("<") || article.content.includes("<p>")) ? (
              <div
                className="text-neutral-600 leading-relaxed [&_p]:mb-4"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            ) : (
              <p className="text-neutral-600 leading-relaxed whitespace-pre-line">
                {String(article.content)}
              </p>
            )}
          </div>
        </article>
      </Section>
    </>
  );
}
