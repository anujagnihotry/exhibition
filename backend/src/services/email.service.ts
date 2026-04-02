export async function sendEmail(to: string, subject: string, html: string) {
  console.info("Email queued", { to, subject, html });
}

