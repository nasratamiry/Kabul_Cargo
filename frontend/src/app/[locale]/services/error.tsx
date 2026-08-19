"use client";

import { useTranslations } from "next-intl";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export default function ServicesError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("services");
  return (
    <Section variant="default">
      <div className="text-center py-16">
        <h2 className="text-xl font-semibold text-primary">{t("loadError")}</h2>
        <p className="mt-2 text-neutral-600 max-w-md mx-auto">{t("loadErrorDesc")}</p>
        <div className="mt-8">
          <Button onClick={reset}>{t("tryAgain")}</Button>
        </div>
      </div>
    </Section>
  );
}
