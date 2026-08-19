"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { submitQuote } from "@/lib/api";
import { Input } from "@/components/ui/Input";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { StepIndicator } from "./StepIndicator";

const SERVICE_OPTION_KEYS = [
  "courierServices",
  "roadFreight",
  "airFreight",
  "seaFreight",
  "railFreight",
  "customsClearance",
] as const;

const SERVICE_VALUES = [
  "courier",
  "road_freight",
  "air_freight",
  "sea_freight",
  "rail_freight",
  "customs_clearance",
] as const;

interface FormData {
  serviceType: string;
  originCountry: string;
  destinationCountry: string;
  cargoDescription: string;
  weight: string;
  volume: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
}

const INITIAL_DATA: FormData = {
  serviceType: "",
  originCountry: "",
  destinationCountry: "",
  cargoDescription: "",
  weight: "",
  volume: "",
  companyName: "",
  contactPerson: "",
  email: "",
  phone: "",
  address: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

function isValidPositiveNumber(value: string): boolean {
  const num = parseFloat(value);
  return !isNaN(num) && num > 0;
}

type ErrorKeys = keyof FormData;

export function QuoteForm() {
  const t = useTranslations("quote");
  const te = useTranslations("quoteErrors");
  const tHome = useTranslations("home");

  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<Partial<Record<ErrorKeys, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const serviceOptions = SERVICE_OPTION_KEYS.map((key, i) => ({
    value: SERVICE_VALUES[i],
    label: tHome(key),
  }));

  const stepLabels = [t("step1"), t("step2"), t("step3")];

  const getStep1Errors = (): Partial<Record<ErrorKeys, string>> => {
    const err: Partial<Record<ErrorKeys, string>> = {};
    if (!data.serviceType.trim()) err.serviceType = te("serviceTypeRequired");
    if (!data.originCountry.trim()) err.originCountry = te("originRequired");
    if (!data.destinationCountry.trim()) err.destinationCountry = te("destinationRequired");
    if (!data.cargoDescription.trim()) err.cargoDescription = te("cargoRequired");
    if (!data.weight.trim()) err.weight = te("weightRequired");
    else if (!isValidPositiveNumber(data.weight)) err.weight = te("weightInvalid");
    if (!data.volume.trim()) err.volume = te("volumeRequired");
    else if (!isValidPositiveNumber(data.volume)) err.volume = te("volumeInvalid");
    return err;
  };

  const getStep2Errors = (): Partial<Record<ErrorKeys, string>> => {
    const err: Partial<Record<ErrorKeys, string>> = {};
    if (!data.companyName.trim()) err.companyName = te("companyRequired");
    if (!data.contactPerson.trim()) err.contactPerson = te("contactRequired");
    if (!data.email.trim()) err.email = te("emailRequired");
    else if (!isValidEmail(data.email)) err.email = te("emailInvalid");
    if (!data.phone.trim()) err.phone = te("phoneRequired");
    if (!data.address.trim()) err.address = te("addressRequired");
    return err;
  };

  const update = (key: ErrorKeys, value: string) => {
    setData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const step1Valid = () => Object.keys(getStep1Errors()).length === 0;
  const step2Valid = () => Object.keys(getStep2Errors()).length === 0;

  const handleNext = () => {
    if (step === 1) {
      const e = getStep1Errors();
      setErrors(e);
      if (Object.keys(e).length > 0) return;
    } else if (step === 2) {
      const e = getStep2Errors();
      setErrors(e);
      if (Object.keys(e).length > 0) return;
    }
    setStep((s) => s + 1);
  };

  const handleBack = () => setStep((s) => s - 1);

  const formatMessage = (): string => {
    const idx = SERVICE_VALUES.indexOf(data.serviceType as (typeof SERVICE_VALUES)[number]);
    const serviceLabel = idx >= 0 ? tHome(SERVICE_OPTION_KEYS[idx]) : data.serviceType;
    return [
      "--- FREIGHT QUOTE REQUEST ---",
      "",
      "Shipment Details:",
      `Service Type: ${serviceLabel}`,
      `Origin: ${data.originCountry}`,
      `Destination: ${data.destinationCountry}`,
      `Cargo Description: ${data.cargoDescription}`,
      `Weight: ${data.weight}`,
      `Volume: ${data.volume}`,
      "",
      "Company Information:",
      `Company: ${data.companyName}`,
      `Contact Person: ${data.contactPerson}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Address: ${data.address}`,
    ].join("\n");
  };

  const mapServiceTypeToBackend = (value: string): string => {
    const map: Record<string, string> = {
      road_freight: "land_freight",
      rail_freight: "land_freight",
      courier: "express",
      air_freight: "air_freight",
      sea_freight: "sea_freight",
      customs_clearance: "customs_clearance",
    };
    return map[value] ?? value;
  };

  const handleSubmit = async () => {
    setSubmitStatus("idle");
    setIsSubmitting(true);
    setErrors({});

    const payload = {
      service_type: mapServiceTypeToBackend(data.serviceType),
      origin: data.originCountry.trim(),
      destination: data.destinationCountry.trim(),
      cargo_description: data.cargoDescription.trim(),
      weight: parseFloat(data.weight) || 0,
      volume: data.volume.trim() ? parseFloat(data.volume) : null,
      company_name: data.companyName.trim(),
      contact_person: data.contactPerson.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
    };

    try {
      const res = await submitQuote(payload);

      const responseData = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (res.status === 400 && typeof responseData === "object") {
          const fieldMap: Partial<Record<string, ErrorKeys>> = {
            service_type: "serviceType",
            origin: "originCountry",
            destination: "destinationCountry",
            cargo_description: "cargoDescription",
            weight: "weight",
            volume: "volume",
            company_name: "companyName",
            contact_person: "contactPerson",
            email: "email",
            phone: "phone",
          };
          const fieldErrors: Partial<Record<ErrorKeys, string>> = {};
          for (const [key, messages] of Object.entries(responseData)) {
            const field = fieldMap[key];
            if (field && Array.isArray(messages) && messages.length > 0) {
              fieldErrors[field] = String(messages[0]);
            }
          }
          if (Object.keys(fieldErrors).length > 0) {
            setErrors(fieldErrors);
          }
        }
        const msg = responseData.detail ?? responseData.message ?? (typeof responseData === "object" ? Object.values(responseData).flat().filter(Boolean).join(" ") : null) ?? `Request failed: ${res.status}`;
        throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
      }
      setSubmitStatus("success");
    } catch (err) {
      setSubmitStatus("error");
      if (process.env.NODE_ENV === "development" && err instanceof Error) {
        console.error("[QuoteForm] Submit error:", err.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === "success") {
    return (
      <div className="mt-10 rounded-lg border border-green-200 bg-green-50 p-8 text-center">
        <h2 className="text-xl font-semibold text-green-800">{t("successTitle")}</h2>
        <p className="mt-2 text-green-700">{t("successMessage")}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (step === 3) handleSubmit();
        else handleNext();
      }}
      className="mt-10"
    >
      <StepIndicator currentStep={step} totalSteps={3} labels={stepLabels} />

      {step === 1 && (
        <div className="space-y-6">
          <CustomSelect
            label={t("serviceType")}
            placeholder={t("selectOption")}
            options={serviceOptions}
            value={data.serviceType}
            onChange={(val) => update("serviceType", val)}
            error={errors.serviceType}
          />
          <Input
            label={t("originCountry")}
            value={data.originCountry}
            onChange={(e) => update("originCountry", e.target.value)}
            placeholder={t("placeholders.origin")}
            error={errors.originCountry}
          />
          <Input
            label={t("destinationCountry")}
            value={data.destinationCountry}
            onChange={(e) => update("destinationCountry", e.target.value)}
            placeholder={t("placeholders.destination")}
            error={errors.destinationCountry}
          />
          <Textarea
            label={t("cargoDescription")}
            value={data.cargoDescription}
            onChange={(e) => update("cargoDescription", e.target.value)}
            placeholder={t("placeholders.cargo")}
            error={errors.cargoDescription}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Input
              label={t("weight")}
              type="number"
              min="0"
              step="0.01"
              value={data.weight}
              onChange={(e) => update("weight", e.target.value)}
              placeholder={t("placeholders.weight")}
              error={errors.weight}
            />
            <Input
              label={t("volume")}
              type="number"
              min="0"
              step="0.01"
              value={data.volume}
              onChange={(e) => update("volume", e.target.value)}
              placeholder={t("placeholders.volume")}
              error={errors.volume}
            />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <Input
            label={t("companyName")}
            value={data.companyName}
            onChange={(e) => update("companyName", e.target.value)}
            placeholder={t("placeholders.company")}
            error={errors.companyName}
          />
          <Input
            label={t("contactPerson")}
            value={data.contactPerson}
            onChange={(e) => update("contactPerson", e.target.value)}
            placeholder={t("placeholders.contactPerson")}
            error={errors.contactPerson}
          />
          <Input
            label={t("email")}
            type="email"
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder={t("placeholders.email")}
            error={errors.email}
          />
          <Input
            label={t("phone")}
            type="tel"
            value={data.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder={t("placeholders.phone")}
            error={errors.phone}
          />
          <Textarea
            label={t("address")}
            value={data.address}
            onChange={(e) => update("address", e.target.value)}
            placeholder={t("placeholders.address")}
            error={errors.address}
          />
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-md">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-4">
              {t("step1")}
            </h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-500">{t("serviceType")}</dt>
                <dd className="font-medium text-neutral-900">
                  {serviceOptions.find((o) => o.value === data.serviceType)?.label ?? data.serviceType}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-500">{t("originCountry")} / {t("destinationCountry")}</dt>
                <dd className="font-medium text-neutral-900">
                  {data.originCountry} → {data.destinationCountry}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-500">{t("cargoDescription")}</dt>
                <dd className="font-medium text-neutral-900">{data.cargoDescription}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-500">{t("weight")} / {t("volume")}</dt>
                <dd className="font-medium text-neutral-900">
                  {data.weight} kg / {data.volume} m³
                </dd>
              </div>
            </dl>
          </div>
          <div className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-md">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 mb-4">
              {t("step2")}
            </h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-500">{t("companyName")}</dt>
                <dd className="font-medium text-neutral-900">{data.companyName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-500">{t("contactPerson")}</dt>
                <dd className="font-medium text-neutral-900">{data.contactPerson}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-500">{t("email")}</dt>
                <dd className="font-medium text-neutral-900">{data.email}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-500">{t("phone")}</dt>
                <dd className="font-medium text-neutral-900">{data.phone}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-500">{t("address")}</dt>
                <dd className="font-medium text-neutral-900">{data.address}</dd>
              </div>
            </dl>
          </div>
          {submitStatus === "error" && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 text-sm">
              {Object.values(errors).filter(Boolean)[0] ?? t("errorMessage")}
            </div>
          )}
        </div>
      )}

      <div className="mt-10 flex flex-wrap gap-4">
        {step > 1 && (
          <Button type="button" variant="secondary" onClick={handleBack} disabled={isSubmitting}>
            {t("back")}
          </Button>
        )}
        {step < 3 ? (
          <Button
            type="submit"
            variant="primary"
            disabled={(step === 1 && !step1Valid()) || (step === 2 && !step2Valid())}
          >
            {t("next")}
          </Button>
        ) : (
          <Button type="submit" variant="cta" disabled={isSubmitting}>
            {isSubmitting ? t("submitting") : t("submit")}
          </Button>
        )}
      </div>
    </form>
  );
}
