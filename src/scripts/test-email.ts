
import { sendVerificationEmail } from "../shared/services/email.service.js";

async function main() {
  const recipient = process.env.TEST_EMAIL_TO;

  if (!recipient) {
    throw new Error("TEST_EMAIL_TO is required");
  }

  // Token dummy hanya untuk menguji format link email.
  // Token ini tidak bisa digunakan untuk verifikasi akun.
  const dummyToken = "a".repeat(64);

  await sendVerificationEmail(
    recipient,
    "SESAJI Test User",
    dummyToken,
  );

  console.log("Verification email sent successfully!");
}

main().catch((error) => {
  console.error("Email sending failed:", error);
  process.exit(1);
});
