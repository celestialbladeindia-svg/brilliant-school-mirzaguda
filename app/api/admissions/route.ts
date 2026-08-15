import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const required = ["studentName", "classApplyingFor", "parentName", "phone"];
    const missing = required.filter((field) => !String(body[field] ?? "").trim());
    if (missing.length) return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });

    const apiKey = process.env.RESEND_API_KEY;
    const recipients = (process.env.ADMISSIONS_TO || "").split(",").map((value) => value.trim()).filter(Boolean);
    const from = process.env.EMAIL_FROM;

    if (!apiKey || !recipients.length || !from) {
      return NextResponse.json({ error: "Admissions email is not configured yet. Please contact the school directly." }, { status: 503 });
    }

    const subject = `New admission enquiry — ${body.studentName} — ${body.classApplyingFor}`;
    const text = [
      "BRILLIANT SCHOOL — MIRZAGUDA BRANCH",
      "New admissions enquiry",
      "",
      `Student: ${body.studentName}`,
      `Class: ${body.classApplyingFor}`,
      `Parent/Guardian: ${body.parentName}`,
      `Phone: ${body.phone}`,
      `Email: ${body.email || "Not provided"}`,
      `Preferred language: ${body.preferredLanguage || "Not provided"}`,
      `Message: ${body.message || "No message"}`,
    ].join("\n");

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: recipients, subject, text, reply_to: body.email || undefined }),
    });

    if (!response.ok) return NextResponse.json({ error: "The enquiry could not be delivered. Please try again later." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid enquiry submission." }, { status: 400 });
  }
}
