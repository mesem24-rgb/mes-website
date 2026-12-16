import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function GET() {
  return NextResponse.json({ status: "MES inquiry API is working!" });
}

const projectTypeLabels: Record<string, string> = {
  direction: "Business & technology consulting",
  "project-management": "Technical project management",
  workflow: "Systems & workflow improvement",
  implementation: "Software implementation",
  "new-product": "Custom software development",
  "improve-existing": "Improve an existing system",
  website: "Website development or optimization",
  partnership: "Ongoing technology partnership",
  other: "Not sure yet / something else",
};

const budgetLabels: Record<string, string> = {
  "under-2500": "Under $2,500",
  "2500-5000": "$2,500–$5,000",
  "5000-10000": "$5,000–$10,000",
  "10000-25000": "$10,000–$25,000",
  "25000-plus": "$25,000+",
};

function readField(body: Record<string, unknown>, key: string, maxLength: number) {
  const value = body[key];
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  try {
    const input: unknown = await request.json();
    if (!input || typeof input !== "object" || Array.isArray(input)) {
      return NextResponse.json({ message: "Invalid inquiry." }, { status: 400 });
    }
    const body = input as Record<string, unknown>;
    const name = readField(body, "name", 120);
    const email = readField(body, "email", 254);
    const message = readField(body, "message", 6000);
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ message: "Please enter your name, a valid email address, and a message." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.INQUIRY_TO_EMAIL;
    const fromEmail = process.env.INQUIRY_FROM_EMAIL;
    if (!apiKey || !toEmail || !fromEmail) {
      console.error("Missing inquiry environment variables.");
      return NextResponse.json({ message: "The inquiry service is not configured. Please email michael@mes-solutions.dev directly." }, { status: 500 });
    }

    const company = readField(body, "company", 160);
    const phone = readField(body, "phone", 50);
    const projectType = readField(body, "projectType", 80);
    const budget = readField(body, "budget", 60);
    const journeyPath = readField(body, "journeyPath", 160);
    const journeyFocus = readField(body, "journeyFocus", 160);
    const projectTypeLabel = Object.hasOwn(projectTypeLabels, projectType) ? projectTypeLabels[projectType] : "Not specified";
    const budgetLabel = Object.hasOwn(budgetLabels, budget) ? budgetLabels[budget] : "Not sure yet";

    // Plain text keeps user-provided content from becoming active HTML in the message.
    const text = [
      "New MES Inquiry",
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || "Not provided"}`,
      `Phone: ${phone || "Not provided"}`,
      `Interest: ${projectTypeLabel}`,
      `Project range: ${budgetLabel}`,
      ...(journeyPath ? [`Starting point: ${journeyPath}`, `Focus: ${journeyFocus || "Not specified"}`] : []),
      "",
      "Business need:",
      message,
    ].join("\n");

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `New MES Inquiry from ${name.replace(/[\r\n]/g, " ")}`,
      text,
    });
    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ message: "Unable to send your inquiry. Please email michael@mes-solutions.dev directly." }, { status: 500 });
    }
    return NextResponse.json({ message: "Inquiry sent successfully." });
  } catch (error) {
    console.error("Inquiry route error:", error);
    return NextResponse.json({ message: "Unable to submit your inquiry. Please try again or email michael@mes-solutions.dev." }, { status: 500 });
  }
}
