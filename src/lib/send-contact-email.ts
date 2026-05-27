import {
  getAllServices,
  getAllSupportingServices,
} from "@/lib/content";
import type { ContactFormInput } from "@/lib/contact-form";

function resolveServiceLabel(serviceSlug?: string): string {
  if (!serviceSlug?.trim()) {
    return "Non spécifié";
  }

  const pillar = getAllServices().find((service) => service.slug === serviceSlug);
  if (pillar) {
    return pillar.title;
  }

  const supporting = getAllSupportingServices().find(
    (service) => service.slug === serviceSlug,
  );
  return supporting?.title ?? serviceSlug;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function buildEmailContent(data: ContactFormInput) {
  const serviceLabel = resolveServiceLabel(data.service);
  const submittedAt = new Date().toLocaleString("fr-CH", {
    timeZone: "Europe/Zurich",
  });

  const lines = [
    ["Nom", data.name],
    ["E-mail", data.email],
    ["Téléphone", data.phone?.trim() || "Non renseigné"],
    ["Entreprise", data.company?.trim() || "Non renseignée"],
    ["Service", serviceLabel],
    ["Consentement confidentialité", "Accepté"],
    ["Date", submittedAt],
  ];

  const text = [
    "Nouvelle demande via le site Fortiva Services",
    "",
    ...lines.map(([label, value]) => `${label} : ${value}`),
    "",
    "Message :",
    data.message,
  ].join("\n");

  const htmlRows = lines
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#0a1e3d;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#475569;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  const html = `
    <div style="font-family:Arial,sans-serif;color:#071428;max-width:640px;">
      <h1 style="font-size:20px;margin:0 0 16px;color:#0a1e3d;">Nouvelle demande de contact</h1>
      <p style="margin:0 0 20px;color:#475569;">Reçue via le formulaire du site Fortiva Services.</p>
      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">${htmlRows}</table>
      <h2 style="font-size:16px;margin:0 0 8px;color:#0a1e3d;">Message</h2>
      <p style="white-space:pre-wrap;line-height:1.6;color:#475569;">${escapeHtml(data.message)}</p>
    </div>
  `;

  return { text, html, serviceLabel };
}

export async function sendContactEmail(data: ContactFormInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("MISSING_RESEND_API_KEY");
  }

  const to = process.env.CONTACT_FORM_TO ?? "info@fortivaservices.com";
  const from =
    process.env.CONTACT_FORM_FROM ??
    "Fortiva Services <onboarding@resend.dev>";

  const { text, html, serviceLabel } = buildEmailContent(data);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject: `[Fortiva Services] Nouvelle demande — ${serviceLabel} — ${data.name}`,
      html,
      text,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(errorBody || `Resend API error (${response.status})`);
  }
}
