import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { getServices } from "@/lib/api";
import { Section } from "@/components/ui/Section";
import { Link as IntlLink } from "@/i18n/navigation";
import { STATIC_SERVICES, SLUG_TO_ICON } from "@/lib/servicesConfig";
import { SITE_URL } from "@/lib/constants";
import type { Service } from "@/types/service";
import type { Metadata } from "next";

const TRUNCATE_LENGTH = 120;

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "…";
}

const CARD_BASE = "block rounded-2xl p-6 shadow-md transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:border-primary border border-transparent group hover:bg-primary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("services");
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}/services`,
      languages: {
        en: `${SITE_URL}/en/services`,
        fa: `${SITE_URL}/fa/services`,
        ps: `${SITE_URL}/ps/services`,
      },
    },
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("services");
  const tHome = await getTranslations("home");

  let services: Service[] = [];
  try {
    services = await getServices(locale);
  } catch {
    /* fallback to static */
  }

  if (services.length === 0) {
    services = STATIC_SERVICES.map((s, i) => ({
      id: i + 1,
      name: tHome(s.nameKey),
      description: tHome(s.descKey),
      icon: null,
      slug: s.slug,
    }));
  }

  return (
    <Section variant="muted">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-6 text-lg text-neutral-600 max-w-2xl">{t("description")}</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const slug = (service.slug ?? String(service.id)) as string;
            const IconComponent = SLUG_TO_ICON[slug] ?? null;
            return (
              <IntlLink
                key={service.id}
                href={`/services/${slug}`}
                className={`bg-white ${CARD_BASE}`}
              >
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300">
                  {IconComponent ? (
                    <IconComponent className="h-6 w-6 text-primary-600 group-hover:text-white transition-colors duration-300" strokeWidth={2} />
                  ) : (
                    <span className="text-primary-600 group-hover:text-white text-sm font-bold transition-colors duration-300">
                      {service.name.slice(0, 2)}
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-semibold text-primary group-hover:text-white transition-colors duration-300">
                  {service.name}
                </h2>
                <p className="mt-3 text-neutral-600 group-hover:text-primary-100 text-sm leading-relaxed line-clamp-2 transition-colors duration-300">
                  {truncate(service.description, TRUNCATE_LENGTH)}
                </p>
              </IntlLink>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
