/**
 * Manual API test for the contact form route.
 * Run: node scripts/test-contact-api.mjs
 * Requires: npm run dev (or npm start) in another terminal
 */
const baseUrl = process.env.TEST_BASE_URL ?? "http://localhost:3000";

const validPayload = {
  name: "Test Client",
  email: "test@example.com",
  phone: "+41 79 000 00 00",
  company: "Test SA",
  service: "demenagement",
  message: "Message de test pour vérifier le flux du formulaire de contact.",
  privacyConsent: "on",
};

async function runCase(name, payload, expectedStatus) {
  const response = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await response.json();
  const pass = response.status === expectedStatus;
  console.log(`${pass ? "PASS" : "FAIL"} ${name} — status ${response.status}`, body);
  return pass;
}

async function main() {
  console.log(`Testing ${baseUrl}/api/contact\n`);

  const results = [
    await runCase("missing privacy consent", { ...validPayload, privacyConsent: undefined }, 422),
    await runCase("invalid email", { ...validPayload, email: "not-an-email" }, 422),
    await runCase(
      "valid submission",
      validPayload,
      process.env.RESEND_API_KEY ? 200 : 503,
    ),
  ];

  if (results.every(Boolean)) {
    console.log("\nAll contact API checks passed.");
    process.exit(0);
  }

  console.log("\nSome contact API checks failed.");
  process.exit(1);
}

main().catch((error) => {
  console.error("Could not reach API. Start the dev server first:", error.message);
  process.exit(1);
});
