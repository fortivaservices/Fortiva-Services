"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  FormField,
  Input,
  Select,
  Textarea,
} from "@/components/ui/form-fields";
import { FormTrustNote } from "@/components/ui/form-trust-note";
import type { ContactFormFieldErrors } from "@/lib/contact-form";
import type { ContactFormContent, Service, SupportingService } from "@/types";

interface ContactFormProps {
  services: Service[];
  supportingServices?: SupportingService[];
  form: ContactFormContent;
  privacyPolicyUrl: string;
  privacyPolicyLabel?: string;
}

export function ContactForm({
  services,
  supportingServices = [],
  form,
  privacyPolicyUrl,
  privacyPolicyLabel,
}: ContactFormProps) {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [fieldErrors, setFieldErrors] = useState<ContactFormFieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setFieldErrors({});
    setServerError(null);

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        success: boolean;
        errors?: ContactFormFieldErrors;
        message?: string;
      };

      if (!response.ok || !result.success) {
        if (result.errors) {
          setFieldErrors(result.errors);
        }
        setServerError(result.message ?? form.errorMessage);
        setStatus("error");
        return;
      }

      setStatus("success");
      formElement.reset();
    } catch {
      setServerError(form.errorMessage);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center"
        role="status"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
          <svg
            className="h-7 w-7 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="mt-4 text-lg font-medium text-green-900">
          {form.successMessage}
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          {form.sendAnotherLabel}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6"
      autoComplete="on"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          label={form.nameLabel}
          htmlFor="name"
          required
          error={fieldErrors.name}
        >
          <Input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={!!fieldErrors.name}
          />
        </FormField>

        <FormField
          label={form.emailLabel}
          htmlFor="email"
          required
          error={fieldErrors.email}
        >
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!fieldErrors.email}
          />
        </FormField>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          label={form.phoneLabel}
          htmlFor="phone"
          required
          error={fieldErrors.phone}
        >
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={!!fieldErrors.phone}
          />
        </FormField>

        <FormField
          label={form.addressLabel}
          htmlFor="address"
          required
          error={fieldErrors.address}
        >
          <Input
            id="address"
            name="address"
            type="text"
            autoComplete="street-address"
            required
            placeholder="Rue, numéro, NPA et ville"
            aria-invalid={!!fieldErrors.address}
          />
        </FormField>
      </div>

      <FormField label={form.serviceLabel} htmlFor="service">
        <Select id="service" name="service" defaultValue="">
          <option value="">{form.servicePlaceholder}</option>
          <optgroup label="Pôles d'activité">
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </optgroup>
          {supportingServices.length > 0 && (
            <optgroup label="Prestations complémentaires">
              {supportingServices.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.title}
                </option>
              ))}
            </optgroup>
          )}
        </Select>
      </FormField>

      <FormField
        label={form.messageLabel}
        htmlFor="message"
        required
        error={fieldErrors.message}
      >
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={form.messagePlaceholder}
          aria-invalid={!!fieldErrors.message}
        />
      </FormField>

      {status === "error" && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {serverError ?? form.errorMessage}
        </p>
      )}

      <div className="form-privacy-panel rounded-xl p-4">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-content">
          <input
            type="checkbox"
            name="privacyConsent"
            value="on"
            required
            aria-invalid={!!fieldErrors.privacyConsent}
            className="mt-1 h-4 w-4 shrink-0 rounded border-surface-border text-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/25"
          />
          <span>
            {form.privacyConsentLabel}
            <a
              href={privacyPolicyUrl}
              className="font-medium text-brand-blue underline-offset-2 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {form.privacyConsentLinkLabel}
            </a>
            {form.privacyConsentSuffix}
          </span>
        </label>
        {fieldErrors.privacyConsent && (
          <p className="mt-2 text-sm text-red-600" role="alert">
            {fieldErrors.privacyConsent}
          </p>
        )}
      </div>

      <div className="space-y-4">
        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          aria-busy={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? form.submittingLabel : form.submitLabel}
        </Button>
        <FormTrustNote
          trustNote={form.trustNote}
          privacyMicrocopy={form.privacyMicrocopy}
          privacyPolicyUrl={privacyPolicyUrl}
          privacyPolicyLabel={privacyPolicyLabel}
        />
      </div>
    </form>
  );
}
