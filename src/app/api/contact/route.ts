import { NextResponse } from "next/server";
import { validateContactForm } from "@/lib/contact-form";
import { sendContactEmail } from "@/lib/send-contact-email";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Requête invalide." },
      { status: 400 },
    );
  }

  const validation = validateContactForm(body);

  if (!validation.success) {
    return NextResponse.json(
      { success: false, errors: validation.errors },
      { status: 422 },
    );
  }

  const data = validation.data;

  if (!process.env.RESEND_API_KEY) {
    console.info("[Contact Form — DEMO MODE]", {
      ...data,
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Message reçu (mode démo — voir console serveur)",
    });
  }

  try {
    await sendContactEmail(data);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erreur d'envoi inconnue";

    console.error("[Contact Form] Email delivery failed:", message);
    return NextResponse.json(
      {
        success: false,
        message:
          "Impossible d'envoyer votre message pour le moment. Veuillez réessayer ou nous écrire à info@fortivaservices.com.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "Message envoyé",
  });
}
