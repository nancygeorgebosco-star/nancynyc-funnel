import { useState } from "react";
const navy = "#07111f";
const gold = "#c9a45c";
const cream = "#f7f0df";
const fitCallUrl = "https://app.acuityscheduling.com/schedule.php?owner=33157398&appointmentType=99028191";
const stripeUrl = "https://buy.stripe.com/dRm28k6v7bhF0B2cbDfbq00";
async function downloadRoadmap() {
  const response = await fetch("/1000x-growth-roadmap.pdf.b64");
  if (!response.ok) throw new Error("Download unavailable");
  const encoded = (await response.text()).replace(/\s/g, "");
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "NancyNYC-1000x-Growth-Roadmap.pdf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export default function Roadmap() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const params = new URLSearchParams(window.location.search);
    const source = params.get("ref") || params.get("utm_source") || "website";
    let captured = false;
    try {
      const response = await fetch("/api/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName: firstName.trim(), email: email.trim(), source }),
      });
      captured = response.ok;
    } catch { captured = false; }
    try {
      await downloadRoadmap();
      setStatus("done");
      setMessage(captured ? "Your roadmap is downloading. Check your downloads folder." : "Your roadmap is downloading. Email delivery is not connected yet, so please save the PDF now.");
    } catch {
      setStatus("error");
      setMessage("The download could not start. Please refresh and try again.");
    }
  }
  const card: React.CSSProperties = { background: "rgba(247,240,223,.06)", border: "1px solid rgba(201,164,92,.35)", padding: "24px" };
  return (
    <main style={{ background: navy, color: cream, minHeight: "100vh", fontFamily: "Georgia, 'Times New Roman', serif" }}>
      <header style={{ maxWidth: 1120, margin: "0 auto", padding: "28px 24px", display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
        <a href="/" style={{ color: cream, textDecoration: "none", letterSpacing: ".22em", fontSize: 13 }}>NANCY NYC</a>
        <span style={{ color: gold, letterSpacing: ".18em", fontSize: 12 }}>TRI-PLANAR SPECIALIST</span>
      </header>
      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "56px 24px 72px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 48, alignItems: "start" }}>
        <div>
          <p style={{ color: gold, letterSpacing: ".24em", fontSize: 12 }}>FREE 35-PAGE ROADMAP</p>
          <h1 style={{ fontSize: "clamp(44px,7vw,82px)", lineHeight: .98, fontWeight: 400, margin: "20px 0" }}>Don’t walk it alone in 2027.</h1>
          <p style={{ fontSize: 21, lineHeight: 1.65, color: "rgba(247,240,223,.82)" }}>
            The free <strong>1000x Growth Roadmap</strong> shows the full Tri-Planar alignment map across your 3D life, Mental plane, and 5D spiritual alignment — with a real starter gift inside.
          </p>
          <div style={{ display: "grid", gap: 14, marginTop: 34 }}>
            {[
              ["Free Venus gift", "One exact 43-day Venus habit for each house, explained step by step."],
              ["43-day tracker", "Choose your house, write your habit, track every day. Miss a day, start over."],
              ["Identity Ceiling Analysis", "Name the person you put above you, borrow their expectation, and recalibrate as yourself."],
              ["The full map", "Bottleneck diagnostic, 12-house audit, chart timing, Mental and 5D work, and the private full-year plan."],
            ].map(([title, text]) => (
              <div key={title} style={card}>
                <h2 style={{ color: gold, fontSize: 20, margin: "0 0 8px", fontWeight: 400 }}>{title}</h2>
                <p style={{ margin: 0, lineHeight: 1.6, color: "rgba(247,240,223,.78)" }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
        <form onSubmit={submit} style={{ ...card, background: cream, color: navy, position: "sticky", top: 24 }}>
          <p style={{ color: "#8a6a2f", letterSpacing: ".2em", fontSize: 12, marginTop: 0 }}>START TODAY</p>
          <h2 style={{ fontSize: 34, lineHeight: 1.1, fontWeight: 400 }}>Get the roadmap</h2>
          <p style={{ lineHeight: 1.6 }}>Enter your first name and email. Your PDF download starts immediately on this page.</p>
          <label style={{ display: "block", marginTop: 22, fontSize: 14 }}>
            First name
            <input required autoComplete="given-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: 8, padding: "14px", border: "1px solid #b9a77f", background: "#fffdf7", fontSize: 16 }} />
          </label>
          <label style={{ display: "block", marginTop: 18, fontSize: 14 }}>
            Email
            <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ display: "block", width: "100%", boxSizing: "border-box", marginTop: 8, padding: "14px", border: "1px solid #b9a77f", background: "#fffdf7", fontSize: 16 }} />
          </label>
          <button disabled={status === "sending"} type="submit" style={{ width: "100%", marginTop: 24, padding: "16px", border: 0, background: navy, color: cream, letterSpacing: ".14em", cursor: "pointer", fontSize: 14 }}>
            {status === "sending" ? "PREPARING YOUR PDF…" : "DOWNLOAD THE FREE ROADMAP"}
          </button>
          {message && <p role="status" style={{ lineHeight: 1.55, color: status === "error" ? "#8b1e1e" : "#315c35" }}>{message}</p>}
          <p style={{ fontSize: 13, lineHeight: 1.55, color: "#5d5545" }}>No income, health, or relationship outcome is guaranteed. Your exact prescription depends on your full birth chart and current timing.</p>
          <p style={{ lineHeight: 1.7 }}>
            <a href={fitCallUrl} style={{ color: navy, fontWeight: 700 }}>Ready for private work? Book a fit call →</a>
            <br />
            <a href={stripeUrl} style={{ color: navy, fontWeight: 700 }}>Already decided? Begin the Private 3-Week Tri-Planar Intensive ($15,000) →</a>
          </p>
          <p style={{ fontSize: 13, lineHeight: 1.55, color: "#5d5545" }}>Before paying, call your bank to approve $15,000 if it is above your daily card limit.</p>
        </form>
      </section>
      <section style={{ borderTop: "1px solid rgba(201,164,92,.3)" }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "56px 24px" }}>
          <p style={{ color: gold, letterSpacing: ".22em", fontSize: 12 }}>REPEAT CLIENTS</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20 }}>
            <blockquote style={card}>
              <p style={{ color: gold, letterSpacing: ".2em" }}>★★★★★</p>
              <p style={{ fontSize: 20, lineHeight: 1.6 }}>“The breakthroughs I have seen by working with Nancy have been unparalleled.”</p>
              <footer>Rosi · Chicago · Repeat client<br /><span style={{ color: "rgba(247,240,223,.65)" }}>Has attended Tony Robbins and Dr. Joe Dispenza events.</span></footer>
            </blockquote>
            <blockquote style={card}>
              <p style={{ color: gold, letterSpacing: ".2em" }}>★★★★★</p>
              <p style={{ fontSize: 20, lineHeight: 1.6 }}>“I had severe limiting beliefs on how much I can earn, and how much work I had to do to earn $50,000 a month. Those ceilings were removed through the Tri-Planar work.”</p>
              <footer>Jose · Tampa · Repeat client<br /><span style={{ color: "rgba(247,240,223,.65)" }}>Sessions at least twice a year; comes to Nancy first for blockages, especially through eclipse seasons.</span></footer>
            </blockquote>
          </div>
          <p style={{ color: "rgba(247,240,223,.58)", fontSize: 13 }}>Privacy is maintained for all clients. No photos are shown; first name and location only.</p>
        </div>
      </section>
    </main>
  );
}
