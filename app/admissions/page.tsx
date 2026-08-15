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
    <main className="admissions-page">
      <style jsx global>{`
        .admissions-page{min-height:100vh;background:#071a35;color:#fff;font-family:'DM Sans',sans-serif}
        .admissions-wrap{width:min(1050px,calc(100% - 32px));margin:0 auto;padding:22px 0 90px}
        .admissions-back{display:inline-flex;align-items:center;color:#f2bd3f;font-weight:800;font-size:13px;transition:transform .2s}
        .admissions-back:hover{transform:translateX(-4px)}
        .admissions-content{max-width:900px;margin:72px auto 0}
        .admissions-page h1{font:800 clamp(44px,7vw,76px)/1 Manrope,sans-serif;letter-spacing:-.055em;margin:16px 0 20px}
        .admissions-intro{color:#b9cbe0;max-width:680px;line-height:1.8;font-size:16px;margin:0 0 38px}
        .admissions-card{background:#fff;color:#102039;border-radius:26px;padding:34px;box-shadow:0 28px 70px rgba(0,0,0,.22)}
        .admission-form{display:grid;gap:22px}
        .admission-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
        .admission-field{display:grid;gap:8px}
        .admission-field span{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#52657c}
        .admission-field input,.admission-field select,.admission-field textarea{width:100%;border:1px solid #d6dee7;border-radius:13px;background:#f8fafc;color:#102039;font:500 15px 'DM Sans',sans-serif;padding:14px 15px;outline:none;transition:border-color .2s,box-shadow .2s,background .2s}
        .admission-field input,.admission-field select{height:50px}
        .admission-field textarea{min-height:125px;resize:vertical}
        .admission-field input::placeholder,.admission-field textarea::placeholder{color:#9aa7b5}
        .admission-field input:focus,.admission-field select:focus,.admission-field textarea:focus{border-color:#1672c9;box-shadow:0 0 0 4px rgba(22,114,201,.11);background:#fff}
        .admission-submit{display:flex;align-items:center;justify-content:space-between;gap:18px;margin-top:2px}
        .admission-submit button{border:0;cursor:pointer;background:#f2bd3f;color:#102039;border-radius:999px;padding:15px 23px;font:800 13px 'DM Sans',sans-serif;transition:transform .2s,box-shadow .2s}
        .admission-submit button:hover{transform:translateY(-2px);box-shadow:0 12px 24px rgba(242,189,63,.25)}
        .admission-submit button:disabled{opacity:.65;cursor:wait;transform:none}
        .form-status{padding:13px 15px;border-radius:12px;font-size:13px;line-height:1.5}
        .form-success{background:#e9f8ef;color:#17633a;border:1px solid #bce7cd}
        .form-error{background:#fff0f0;color:#9b2d2d;border:1px solid #f0c3c3}
        @media(max-width:650px){.admissions-wrap{width:min(100% - 24px,1050px);padding-bottom:55px}.admissions-content{margin-top:55px}.admissions-card{padding:22px 18px;border-radius:20px}.admission-form-grid{grid-template-columns:1fr;gap:18px}.admission-submit{align-items:stretch;flex-direction:column}.admission-submit button{width:100%;padding:16px}.admissions-intro{font-size:15px}}
      `}</style>
      <div className="admissions-wrap">
        <a href="/" className="admissions-back">← Back to Brilliant School</a>
        <div className="admissions-content">
          <p className="section-kicker">ADMISSIONS · MIRZAGUDA BRANCH</p>
          <h1>Begin the journey.</h1>
          <p className="admissions-intro">Send an enquiry and the school team can contact you about admissions, classes, requirements and the next steps.</p>
          <div className="admissions-card">
            <form className="admission-form" onSubmit={submit}>
              <div className="admission-form-grid">
                <label className="admission-field"><span>Student name</span><input required name="studentName" placeholder="Student's full name" /></label>
                <label className="admission-field"><span>Class applying for</span><select required name="classApplyingFor" defaultValue=""><option value="" disabled>Select a class</option>{["Nursery","LKG","UKG",...Array.from({ length: 10 }, (_, i) => `Class ${i + 1}`)].map((value) => <option key={value}>{value}</option>)}</select></label>
                <label className="admission-field"><span>Parent / guardian</span><input required name="parentName" placeholder="Parent or guardian" /></label>
                <label className="admission-field"><span>Phone</span><input required name="phone" type="tel" placeholder="Phone number" /></label>
                <label className="admission-field"><span>Email</span><input name="email" type="email" placeholder="Email address" /></label>
                <label className="admission-field"><span>Preferred language</span><select name="preferredLanguage" defaultValue="English"><option>Hindi</option><option>Telugu</option><option>English</option></select></label>
              </div>
              <label className="admission-field"><span>Message</span><textarea name="message" placeholder="Tell us anything the school should know…" /></label>
              {status && <div className={`form-status ${status.type === "success" ? "form-success" : "form-error"}`}>{status.message}</div>}
              <div className="admission-submit"><span style={{fontSize:12,color:'#718096'}}>Your details are sent securely to the school team.</span><button type="submit" disabled={sending}>{sending ? "Sending…" : "Send admissions enquiry ↗"}</button></div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
