import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { portfolioData } from "@/data/portfolio";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(140, "Subject must be under 140 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(3000, "Message must be under 3000 characters."),
});

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Please check all form fields.",
      },
      { status: 400 }
    );
  }

  const { name, email, subject, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Contact delivery is not configured yet (missing RESEND_API_KEY). Please use the Copy Email button instead.",
      },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    "Portfolio Contact <onboarding@resend.dev>";
  const toEmail =
    process.env.CONTACT_TO_EMAIL || portfolioData.profile.email;

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
    });

    if (error) {
      return NextResponse.json(
        { error: "Failed to deliver email via Resend. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { message: "Message sent. Thanks for reaching out!" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unexpected error while sending message." },
      { status: 500 }
    );
  }
}
