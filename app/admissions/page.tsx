"use client";

import { FormEvent, useState } from "react";

export default function AdmissionsPage() {
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [sending, setSending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setStatus(null);
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/admissions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Something went wrong.");
      form.reset();
      setStatus({ type: "success", message: "Your enquiry has been sent. The school team can now follow up with you." });
    } catch (error) {
      setStatus({ type: "error", message: error instanceof Error ? error.message : "Unable to send the enquiry right now." });
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="admin-shell" style={{ background: "#071a35", color: "#fff" }}>
      <div className="admin-wrap">
        <a href="/" style={{ color: "#f2bd3f", fontWeight: 800, fontSize: 13 }}>← Back to Brilliant School</a>
        <div style={{ maxWidth: 850, margin: "55px auto" }}>
          <p className="section-kicker">ADMISSIONS · MIRZAGUDA BRANCH</p>
          <h1 style={{ font: "800 clamp(42px,7vw,76px)/1 Manrope", letterSpacing: "-.055em", margin: "15px 0 20px" }}>Begin the journey.</h1>
          <p style={{ color: "#b9cbe0", maxWidth: 650, lineHeight: 1.8, marginBottom: 35 }}>Send an enquiry and the school team can contact you about admissions, classes, requirements and the next steps.</p>
          <div className="admin-card" style={{ color: "#102039" }}>
            <form className="admission-form" onSubmit={submit}>
              <div className="admission-form-grid">
                <label>Student name<input required name="studentName" placeholder="Student's full name" /></label>
                <label>Class applying for<select required name="classApplyingFor" defaultValue=""><option value="" disabled>Select a class</option>{["Nursery","LKG","UKG",...Array.from({ length: 10 }, (_, i) => `Class ${i + 1}`)].map((value) => <option key={value}>{value}</option>)}</select></label>
                <label>Parent / guardian name<input required name="parentName" placeholder="Parent or guardian" /></label>
                <label>Phone<input required name="phone" type="tel" placeholder="Phone number" /></label>
                <label>Email<input name="email" type="email" placeholder="Email address" /></label>
                <label>Preferred language<select name="preferredLanguage" defaultValue="English"><option>Hindi</option><option>Telugu</option><option>English</option></select></label>
              </div>
              <label>Message<textarea name="message" placeholder="Tell us anything the school should know…" /></label>
              {status && <div className={`form-status ${status.type === "success" ? "form-success" : "form-error"}`}>{status.message}</div>}
              <button className="button button-gold" type="submit" disabled={sending}>{sending ? "Sending…" : "Send admissions enquiry ↗"}</button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
