export async function sendSmsOtp(to: string, body: string) {
  console.info("SMS queued", { to, body });
}

