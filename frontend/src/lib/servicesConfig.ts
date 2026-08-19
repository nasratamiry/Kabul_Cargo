import { Truck, Plane, Ship, Train, FileCheck, Package } from "lucide-react";

/**
 * Static services config for fallback when API returns no services.
 * Translation keys reference: home.{nameKey}, home.{descKey}
 * Detail page: servicesDetail.{detailKey} when detailKey is set
 */
export const STATIC_SERVICES = [
  { slug: "road-freight", nameKey: "roadFreight", descKey: "roadFreightDesc", detailKey: "roadFreight", Icon: Truck },
  { slug: "air-freight", nameKey: "airFreight", descKey: "airFreightDesc", detailKey: "airFreight", Icon: Plane },
  { slug: "sea-freight", nameKey: "seaFreight", descKey: "seaFreightDesc", detailKey: "seaFreight", Icon: Ship },
  { slug: "rail-freight", nameKey: "railFreight", descKey: "railFreightDesc", detailKey: "railFreight", Icon: Train },
  { slug: "customs-clearance", nameKey: "customsClearance", descKey: "customsClearanceDesc", detailKey: "customsClearance", Icon: FileCheck },
  { slug: "courier-services", nameKey: "courierServices", descKey: "courierServicesDesc", detailKey: "courierServices", Icon: Package },
] as const;

export const STATIC_SERVICE_SLUGS = new Set(STATIC_SERVICES.map((s) => s.slug));

export const SLUG_TO_ICON = Object.fromEntries(
  STATIC_SERVICES.map((s) => [s.slug, s.Icon])
) as Record<string, (typeof STATIC_SERVICES)[number]["Icon"]>;

export type StaticServiceSlug = (typeof STATIC_SERVICES)[number]["slug"];
