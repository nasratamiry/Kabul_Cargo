import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { getServiceBySlug } from "@/lib/api";
import { Section } from "@/components/ui/Section";
import { STATIC_SERVICE_SLUGS, type StaticServiceSlug } from "@/lib/servicesConfig";
import { SITE_URL } from "@/lib/constants";
import type { Metadata } from "next";

interface ServiceDetailProps {
  params: Promise<{ locale: string; slug: string }>;
}

const SLUG_TO_DETAIL_KEY: Record<string, string> = {
  "road-freight": "roadFreight",
  "air-freight": "airFreight",
  "sea-freight": "seaFreight",
  "rail-freight": "railFreight",
  "customs-clearance": "customsClearance",
  "courier-services": "courierServices",
};

const SLUG_TO_HOME_KEY: Record<string, string> = {
  "road-freight": "roadFreight",
  "air-freight": "airFreight",
  "sea-freight": "seaFreight",
  "rail-freight": "railFreight",
  "customs-clearance": "customsClearance",
  "courier-services": "courierServices",
};

const DESCRIPTION_MAX_LENGTH = 150;

function truncateForMeta(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "…";
}

export async function generateMetadata({
  params,
}: ServiceDetailProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const detailKey = SLUG_TO_DETAIL_KEY[slug];
  const canonical = `/${locale}/services/${slug}`;

  try {
    const service = await getServiceBySlug(slug, locale);
    let description = service.description;
    if (detailKey) {
      try {
        const t = await getTranslations("servicesDetail");
        description = t(`${detailKey}.intro`);
      } catch {
        /* use API description */
      }
    }
    return {
      title: `${service.name} | Kabul Cargo`,
      description: truncateForMeta(description, DESCRIPTION_MAX_LENGTH),
      alternates: {
        canonical,
        languages: {
          en: `${SITE_URL}/en/services/${slug}`,
          fa: `${SITE_URL}/fa/services/${slug}`,
          ps: `${SITE_URL}/ps/services/${slug}`,
        },
      },
    };
  } catch {
    if (STATIC_SERVICE_SLUGS.has(slug as StaticServiceSlug) && detailKey) {
      try {
        const t = await getTranslations("servicesDetail");
        const tHome = await getTranslations("home");
        return {
          title: `${tHome(SLUG_TO_HOME_KEY[slug])} | Kabul Cargo`,
          description: truncateForMeta(t(`${detailKey}.intro`), DESCRIPTION_MAX_LENGTH),
          alternates: {
            canonical,
            languages: {
              en: `${SITE_URL}/en/services/${slug}`,
              fa: `${SITE_URL}/fa/services/${slug}`,
              ps: `${SITE_URL}/ps/services/${slug}`,
            },
          },
        };
      } catch {
        /* fall through */
      }
    }
    return {
      title: "Service | Kabul Cargo",
    };
  }
}

const serviceJsonLd = (name: string, description: string, slug: string, locale: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description: description || undefined,
  provider: { "@type": "Organization", name: "Kabul Cargo", url: SITE_URL },
  url: `${SITE_URL}/${locale}/services/${slug}`,
});

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  let service: { name: string; description: string } | null = null;
  try {
    service = await getServiceBySlug(slug, locale);
  } catch {
    if (STATIC_SERVICE_SLUGS.has(slug as StaticServiceSlug)) {
      const tHome = await getTranslations("home");
      const homeKey = SLUG_TO_HOME_KEY[slug];
      service = {
        name: tHome(homeKey),
        description: "",
      };
    } else {
      notFound();
    }
  }

  const detailKey = SLUG_TO_DETAIL_KEY[slug];
  const t = await getTranslations("servicesDetail");

  const hasStructuredContent = Boolean(detailKey);

  if (hasStructuredContent && service) {
    const intro = t(`${detailKey}.intro`);
    const capabilities = [1, 2, 3, 4, 5]
      .map((i) => t(`${detailKey}.capability${i}`))
      .filter(Boolean);
    const geographicCoverage = t(`${detailKey}.geographicCoverage`);
    const trustStatement = t(`${detailKey}.trustStatement`);
    const capabilitiesTitle = t("capabilitiesTitle");
    const geographicCoverageTitle = t("geographicCoverageTitle");

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceJsonLd(service.name, intro, slug, locale)),
          }}
        />
        <Section variant="tint">
          <article>
            <div className="max-w-3xl">
              <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">
                {service.name}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-neutral-600">
                {intro}
              </p>

            <h2 className="mt-10 text-xl font-semibold text-primary">
              {capabilitiesTitle}
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-neutral-600">
              {capabilities.map((cap) => (
                <li key={cap} className="leading-relaxed">
                  {cap}
                </li>
              ))}
            </ul>

            {geographicCoverage && (
              <>
                <h2 className="mt-10 text-xl font-semibold text-primary">
                  {geographicCoverageTitle}
                </h2>
                <p className="mt-4 leading-relaxed text-neutral-600">
                  {geographicCoverage}
                </p>
              </>
            )}

            <p className="mt-10 rounded-lg border-l-4 border-primary-500 bg-primary-50/50 px-5 py-4 text-base font-medium text-primary-800 dark:border-primary-600 dark:bg-primary-900/30 dark:text-primary-200">
              {trustStatement}
            </p>
          </div>
        </article>
      </Section>
      </>
    );
  }

  return service ? (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd(service.name, service.description, slug, locale)),
        }}
      />
      <Section variant="tint">
      <article>
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">
            {service.name}
          </h1>
          <div className="mt-10">
            <p className="text-neutral-600 leading-relaxed whitespace-pre-line text-lg">
              {service.description}
            </p>
          </div>
        </div>
      </article>
    </Section>
    </>
  ) : null;
}
