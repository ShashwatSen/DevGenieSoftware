"use server";

export type State = { ok: boolean; message: string } | null;
const fields = ["name", "email", "mobile", "city", "position", "message"];

export async function send(_: State, data: FormData): Promise<State> {
  const fail = (message: string) => ({ ok: false, message });
  if (data.get("website")) return { ok: true, message: "Sent. Thank you." }; // spam trap

  const get = (k: string) =>
    String(data.get(k) ?? "")
      .trim()
      .slice(0, 3000);
  if (!get("name") || !/^\S+@\S+\.\S+$/.test(get("email")))
    return fail("Enter your name and a valid email address.");

  const file = data.get("resume");
  const attachments = [];
  if (file instanceof File && file.size) {
    if (file.size > 3_000_000 || !/\.(pdf|docx?)$/i.test(file.name))
      return fail("Attach a PDF or Word file under 3 MB.");
    attachments.push({
      filename: file.name,
      content: Buffer.from(await file.arrayBuffer()).toString("base64"),
    });
  }

  const {
    RESEND_API_KEY,
    MAIL_TO,
    MAIL_FROM = "onboarding@resend.dev",
  } = process.env;
  const problem = fail(
    `We couldn't send your message. Please call +91-9717778537.`,
  );
  if (!RESEND_API_KEY || !MAIL_TO) return problem;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: MAIL_FROM,
        to: MAIL_TO,
        reply_to: get("email"),
        subject: attachments.length
          ? "Dev Genie career enquiry"
          : "Dev Genie website enquiry",
        text: fields
          .filter(get)
          .map((k) => `${k}: ${get(k)}`)
          .join("\n"),
        attachments,
      }),
    });
    return res.ok
      ? { ok: true, message: "Sent. Thank you, we'll be in touch." }
      : problem;
  } catch {
    return problem;
  }
}
