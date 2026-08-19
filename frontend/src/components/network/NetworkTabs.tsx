import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const TABS = [
  { href: "/network", labelKey: "networkInternational" as const },
  { href: "/network/domestic", labelKey: "networkDomestic" as const },
] as const;

export async function NetworkTabs({ active }: { active: "/network" | "/network/domestic" }) {
  const t = await getTranslations("nav");

  return (
    <nav
      aria-label={t("network")}
      className="flex justify-center gap-2 border-b border-neutral-200 bg-white py-4"
    >
      {TABS.map(({ href, labelKey }) => (
        <Link
          key={href}
          href={href}
          aria-current={active === href ? "page" : undefined}
          className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
            active === href
              ? "bg-[rgb(12,81,76)] text-white"
              : "text-neutral-600 hover:bg-accent-50 hover:text-accent"
          }`}
        >
          {t(labelKey)}
        </Link>
      ))}
    </nav>
  );
}
