import { Resend } from "resend";
import { NextResponse } from "next/server";
import { render } from "@react-email/components";
import ContactEmail from "@/emails/ContactEmail";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const emailHtml = await render(ContactEmail({ name, email, message }));

    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: ["jadfanitypro@gmail.com"],
      replyTo: email,
      subject: `New message from ${name}`,
      html: emailHtml,
    });

    if (error) {
      // Keep provider details in the server logs, they can expose private data
      console.error("Contact form: Resend rejected the email", error);
      return NextResponse.json(
        { error: "Failed to send message" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form: unexpected error", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
