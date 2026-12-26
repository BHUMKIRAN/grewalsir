import nodemailer from "nodemailer";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
};

function isText(value: unknown, maxLength: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (
    !isText(body.name, 100) ||
    !validEmail || email.length > 254 ||
    !isText(body.subject, 150) ||
    !isText(body.message, 5000)
  ) {
    return Response.json({ error: "Please provide a valid name, email, subject, and message." }, { status: 400 });
  }

  const user = process.env.GMAIL_USER;
  const appPassword = process.env.GMAIL_APP_PASSWORD;
  const recipient = process.env.CONTACT_TO;
  if (!user || !appPassword || !recipient) {
    return Response.json({ error: "Contact email delivery is not configured yet." }, { status: 503 });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass: appPassword },
    });
    await transporter.sendMail({
      from: `Harry Grewal website <${user}>`,
      to: recipient,
      replyTo: { name: body.name.trim(), address: email },
      subject: `Website contact: ${body.subject.trim()}`,
      text: `Name: ${body.name.trim()}\nEmail: ${email}\n\n${body.message.trim()}`,
    });
    await transporter.sendMail({
      from: `Harry Grewal <${user}>`,
      to: { name: body.name.trim(), address: email },
      subject: "Thank you for your message and support",
      text: `Hello ${body.name.trim()},

Thank you for taking the time to get in touch. I truly appreciate you sharing your thoughts and supporting my work in our community. Your message has been received, and I’ll read it carefully and get back to you as soon as I can.

Thank you again for reaching out and for your continued support.

Warm regards,
Harry Singh Grewal`,
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Message could not be delivered. Please try again later." }, { status: 502 });
  }
}
