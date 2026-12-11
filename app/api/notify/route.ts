import nodemailer from "nodemailer";

export async function POST(req: Request) {
  const { name, email, budget, details } = await req.json().catch(() => ({}));
  const ok = (v: unknown, max: number) =>
    typeof v === "string" && v.length > 0 && v.length <= max;
  if (
    !ok(name, 100) ||
    !ok(email, 200) ||
    !ok(budget, 20) ||
    (details && !ok(details, 4000))
  ) {
    return Response.json({ error: "Invalid inquiry" }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  await transporter.sendMail({
    from: `"Url.Krtvs - Inquiries" <${process.env.GMAIL_USER}>`,
    to: process.env.GMAIL_USER, // always you, never a visitor-supplied address
    replyTo: email,
    subject: `New inquiry from ${name} (${budget})`,
    text: `Name: ${name}\nEmail: ${email}\nBudget: ${budget}\n\n${details ?? ""}`,
  });

  return Response.json({ sent: true });
}
