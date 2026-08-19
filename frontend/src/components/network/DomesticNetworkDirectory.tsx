"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown, MapPin, Phone, Search, User } from "lucide-react";
import {
  groupOfficesByProvince,
  toTelHref,
  type LocalizedOffice,
} from "@/lib/domesticNetwork";

function PhoneLinks({ phones, label }: { phones: string[]; label: string }) {
  return (
    <ul className="space-y-1">
      {phones.map((phone) => (
        <li key={phone}>
          <a
            href={toTelHref(phone)}
            aria-label={`${label}: +93 ${phone}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-600"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden />
            <span dir="ltr">+93 {phone}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function OfficeCard({ office, phoneLabel, managerLabel }: {
  office: LocalizedOffice;
  phoneLabel: string;
  managerLabel: string;
}) {
  return (
    <article className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-card">
      <h4 className="text-base font-semibold text-primary">
        {office.province} — {office.branch}
      </h4>
      <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-neutral-600">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
        <span>{office.address}</span>
      </p>
      <div className="mt-3 flex items-start gap-2 text-sm text-neutral-700">
        <User className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
        <div>
          <span className="text-neutral-500">{managerLabel}</span>
          <ul>
            {office.managers.map((manager) => (
              <li key={manager}>{manager}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-3">
        <PhoneLinks phones={office.phones} label={phoneLabel} />
      </div>
    </article>
  );
}

export function DomesticNetworkDirectory({ offices }: { offices: LocalizedOffice[] }) {
  const t = useTranslations("networkDomestic");
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState<string[]>([]);

  const groups = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = normalized
      ? offices.filter(
          (office) =>
            office.province.toLowerCase().includes(normalized) ||
            office.branch.toLowerCase().includes(normalized)
        )
      : offices;
    return groupOfficesByProvince(filtered);
  }, [offices, query]);

  const toggle = (province: string) =>
    setCollapsed((prev) =>
      prev.includes(province)
        ? prev.filter((item) => item !== province)
        : [...prev, province]
    );

  return (
    <div className="space-y-8">
      <div className="mx-auto max-w-md">
        <label htmlFor="province-filter" className="sr-only">
          {t("filterLabel")}
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute inset-y-0 start-4 my-auto h-4 w-4 text-neutral-400"
            aria-hidden
          />
          <input
            id="province-filter"
            type="search"
            dir="auto"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("filterPlaceholder")}
            aria-label={t("filterLabel")}
            className="block w-full rounded-full border border-neutral-300 py-3 pe-4 ps-11 text-base text-neutral-900 placeholder-neutral-400 transition-colors focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      {groups.length === 0 ? (
        <p className="text-center text-neutral-600">{t("noResults")}</p>
      ) : (
        <div className="space-y-6">
          {groups.map((group) => {
            const isOpen = !collapsed.includes(group.province);
            const panelId = `province-panel-${group.province}`;
            return (
              <section
                key={group.province}
                className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-card"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggle(group.province)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 bg-primary/5 px-5 py-4 text-start transition-colors hover:bg-primary/10"
                  >
                    <span className="flex items-center gap-3 text-base font-semibold text-primary sm:text-lg">
                      <MapPin className="h-5 w-5" aria-hidden />
                      {group.province}
                      <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-white">
                        {t("branchCount", { count: group.offices.length })}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden
                    />
                  </button>
                </h3>
                <div id={panelId} hidden={!isOpen}>
                  <div className="hidden overflow-x-auto md:block">
                    <table className="w-full text-start text-sm">
                      <thead className="bg-section-gray text-primary">
                        <tr>
                          <th scope="col" className="px-5 py-3 text-start font-semibold">
                            {t("columnBranch")}
                          </th>
                          <th scope="col" className="px-5 py-3 text-start font-semibold">
                            {t("columnAddress")}
                          </th>
                          <th scope="col" className="px-5 py-3 text-start font-semibold">
                            {t("columnManagers")}
                          </th>
                          <th scope="col" className="px-5 py-3 text-start font-semibold">
                            {t("columnPhones")}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-200">
                        {group.offices.map((office) => (
                          <tr key={office.no} className="align-top transition-colors hover:bg-neutral-50">
                            <td className="px-5 py-4 font-medium text-primary">
                              {office.branch}
                            </td>
                            <td className="px-5 py-4 leading-relaxed text-neutral-600">
                              {office.address}
                            </td>
                            <td className="px-5 py-4 text-neutral-700">
                              <ul className="space-y-1">
                                {office.managers.map((manager) => (
                                  <li key={manager}>{manager}</li>
                                ))}
                              </ul>
                            </td>
                            <td className="px-5 py-4">
                              <PhoneLinks phones={office.phones} label={t("columnPhones")} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="space-y-4 p-4 md:hidden">
                    {group.offices.map((office) => (
                      <OfficeCard
                        key={office.no}
                        office={office}
                        phoneLabel={t("columnPhones")}
                        managerLabel={t("columnManagers")}
                      />
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
