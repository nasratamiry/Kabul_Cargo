import { getTranslations } from "next-intl/server";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default async function ServiceNotFound() {
  const t = await getTranslations("services");
  return (
    <Section variant="default">
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-primary">{t("notFound")}</h2>
        <p className="mt-2 text-neutral-600">
          {t("notFoundDesc")}
        </p>
        <div className="mt-8">
          <Button href="/services">{t("viewAllServices")}</Button>
        </div>
      </div>
    </Section>
  );
}
