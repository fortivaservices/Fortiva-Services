import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(100, "Le nom ne doit pas dépasser 100 caractères"),
  email: z.string().email("Veuillez saisir une adresse e-mail valide"),
  phone: z
    .string()
    .min(6, "Veuillez saisir un numéro de téléphone valide")
    .max(30, "Le numéro de téléphone est trop long"),
  address: z
    .string()
    .min(5, "Veuillez saisir une adresse complète")
    .max(200, "L'adresse ne doit pas dépasser 200 caractères"),
  service: z.string().optional().or(z.literal("")),
  message: z
    .string()
    .min(10, "La description doit contenir au moins 10 caractères")
    .max(5000, "La description ne doit pas dépasser 5000 caractères"),
  privacyConsent: z.literal("on", {
    errorMap: () => ({
      message:
        "Veuillez accepter la politique de confidentialité pour envoyer votre message.",
    }),
  }),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export type ContactFormFieldErrors = Partial<
  Record<keyof ContactFormInput, string>
>;

export function validateContactForm(
  data: unknown,
):
  | { success: true; data: ContactFormInput }
  | { success: false; errors: ContactFormFieldErrors } {
  const result = contactFormSchema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data };
  }

  const errors: ContactFormFieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof ContactFormInput;
    if (!errors[field]) {
      errors[field] = issue.message;
    }
  }

  return { success: false, errors };
}
