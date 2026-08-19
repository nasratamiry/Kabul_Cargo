import data from "@/data/domesticNetwork.json";

export interface DomesticOfficeContent {
  province: string;
  branch: string;
  address: string;
  managers: string[];
}

export interface DomesticOffice {
  no: number;
  phones: string[];
  en: DomesticOfficeContent;
  fa: DomesticOfficeContent;
  ps: DomesticOfficeContent;
}

export interface LocalizedOffice extends DomesticOfficeContent {
  no: number;
  phones: string[];
}

export interface ProvinceGroup {
  province: string;
  offices: LocalizedOffice[];
}

const OFFICES = data as DomesticOffice[];

function contentFor(office: DomesticOffice, locale: string): DomesticOfficeContent {
  if (locale === "fa") return office.fa;
  if (locale === "ps") return office.ps;
  return office.en;
}

export function getDomesticOffices(locale: string): LocalizedOffice[] {
  return OFFICES.map((office) => ({
    no: office.no,
    phones: office.phones,
    ...contentFor(office, locale),
  }));
}

export function groupOfficesByProvince(offices: LocalizedOffice[]): ProvinceGroup[] {
  const groups: ProvinceGroup[] = [];
  for (const office of offices) {
    const existing = groups.find((group) => group.province === office.province);
    if (existing) {
      existing.offices.push(office);
    } else {
      groups.push({ province: office.province, offices: [office] });
    }
  }
  return groups;
}

export function toTelHref(phone: string): string {
  return `tel:+93${phone.replace(/\D/g, "").replace(/^0+/, "")}`;
}
