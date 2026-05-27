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

  try {
    await sendContactEmail(validation.data);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erreur d'envoi inconnue";

    if (message === "MISSING_RESEND_API_KEY") {
      console.error(
        "[Contact Form] RESEND_API_KEY is not configured. Set it in your environment variables.",
      );
      return NextResponse.json(
        {
          success: false,
          message:
            "Le service d'envoi n'est pas configuré. Veuillez nous écrire directement à info@fortivaservices.com.",
        },
        { status: 503 },
      );
    }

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
