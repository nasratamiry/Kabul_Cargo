"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { submitContact } from "@/lib/api";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const t = useTranslations("quote");
  const tForm = useTranslations("contactForm");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const validate = (): boolean => {
    const err: Record<string, string> = {};
    if (!name.trim()) err.name = tForm("nameRequired");
    if (!email.trim()) err.email = tForm("emailRequired");
    else if (!EMAIL_REGEX.test(email.trim())) err.email = tForm("emailInvalid");
    if (!message.trim()) err.message = tForm("messageRequired");
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setStatus("idle");

    try {
      const res = await submitContact({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        company: company.trim() || undefined,
        message: message.trim(),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        const msg = errData.detail ?? errData.message ?? Object.values(errData).flat().join(" ") ?? `Request failed: ${res.status}`;
        throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
      }
      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === "success") {
    return (
      <div className="mt-10 rounded-lg border border-green-200 bg-green-50 p-8 text-center">
        <h2 className="text-xl font-semibold text-green-800">{tForm("successTitle")}</h2>
        <p className="mt-2 text-green-700">
          {tForm("successMessage")}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 space-y-6">
      <Input
        label={t("contactPerson")}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={tForm("fullNamePlaceholder")}
        error={errors.name}
      />
      <Input
        label={t("email")}
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={tForm("emailPlaceholder")}
        error={errors.email}
      />
      <Input
        label={t("phone")}
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder={tForm("phonePlaceholder")}
      />
      <Input
        label={t("companyName")}
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        placeholder={tForm("companyPlaceholder")}
      />
      <Textarea
        label={tForm("message")}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={tForm("messagePlaceholder")}
        error={errors.message}
      />
      {status === "error" && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700 text-sm">
          {tForm("errorMessage")}
        </div>
      )}
      <Button type="submit" variant="primary" disabled={isSubmitting}>
        {isSubmitting ? tForm("sending") : tForm("sendMessage")}
      </Button>
    </form>
  );
}
