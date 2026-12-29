import { useEffect, useState } from "react";

const deepPurple = "#1d0b33";
const lightPurple = "#e9d5ff";
const gold = "#c9a45c";
const cream = "#f7f0df";
const fitCallUrl =
  "https://app.acuityscheduling.com/schedule.php?owner=33157398&appointmentType=99028191";

async function trackerBlob() {
  const response = await fetch("/celery-juice-tracker.png.b64");
  if (!response.ok) throw new Error("Download unavailable");
  const encoded = (await response.text()).replace(/\s/g, "");
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: "image/png" });
}

export default function Trackers() {
  const [preview, setPreview] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    let url = "";
    trackerBlob()
      .then((blob) => {
        url = URL.createObjectURL(blob);
        setPreview(url);
      })
      .catch(() => setStatus("Preview unavailable. The download button will still try."));
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, []);

  async function download() {
    try {
      const url = URL.createObjectURL(await trackerBlob());
      const link = document.createElement("a");
      link.href = url;
      link.download = "NANCY-NYC-43-Days-Celery-Juice-Tracker.png";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus("Your tracker is downloading. Check your downloads folder.");
    } catch {
      setStatus("The download could not start. Please refresh and try again.");
    }
  }

  const card: React.CSSProperties = {
    background: "rgba(233,213,255,.07)",
    border: "1px solid rgba(201,164,92,.45)",
    padding: "26px",
  };

  return (
    <main style={{ background: deepPurple, color: cream, minHeight: "100vh", fontFamily: "Georgia, 'Times New Roman', serif" }}>
      <header style={{ maxWidth: 1120, margin: "0 auto", padding: "28px 24px", display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
        <a href="/" style={{ color: cream, textDecoration: "none", letterSpacing: ".22em", fontSize: 13 }}>NANCY NYC</a>
        <span style={{ color: gold, letterSpacing: ".18em", fontSize: 12 }}>TRI-PLANAR SPECIALIST</span>
      </header>

      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "48px 24px 72px" }}>
        <p style={{ color: gold, letterSpacing: ".24em", fontSize: 12 }}>FREE TRACKER LIBRARY</p>
        <h1 style={{ fontSize: "clamp(44px,7vw,82px)", lineHeight: .98, fontWeight: 400, margin: "20px 0" }}>
          43 Days. One habit. No missed days.
        </h1>
        <p style={{ fontSize: 21, lineHeight: 1.65, color: "rgba(247,240,223,.85)", maxWidth: 820 }}>
          Download Nancy NYC trackers and mark every day. Miss a day, start over — you are shifting your predominant frequency.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 40, alignItems: "start", marginTop: 48 }}>
          <div style={card}>
            {preview ? (
              <img src={preview} alt="43 Days Celery Juice tracker — Mercury Reset" style={{ width: "100%", display: "block", border: "1px solid rgba(201,164,92,.5)" }} />
            ) : (
              <p style={{ color: lightPurple }}>Loading tracker preview…</p>
            )}
          </div>

          <div>
            <p style={{ color: gold, letterSpacing: ".22em", fontSize: 12 }}>MERCURY RESET</p>
            <h2 style={{ fontSize: "clamp(36px,5vw,58px)", lineHeight: 1.02, fontWeight: 400, margin: "14px 0" }}>
              43 Days Celery Juice
            </h2>
            <p style={{ fontSize: 19, lineHeight: 1.65, color: "rgba(247,240,223,.85)" }}>
              Recipe: 1 bunch celery · 1 whole cucumber (optional) · ginger · lemon · salt.
              Print it or save it to your phone, then check off Day 01 through Day 43.
            </p>
            <button onClick={download} style={{ marginTop: 26, padding: "17px 28px", border: 0, background: gold, color: deepPurple, letterSpacing: ".14em", cursor: "pointer", fontSize: 14, fontWeight: 700 }}>
              DOWNLOAD FREE TRACKER
            </button>
            {status && <p role="status" style={{ lineHeight: 1.55, color: lightPurple }}>{status}</p>}
            <div style={{ display: "grid", gap: 14, marginTop: 34 }}>
              <a href="/roadmap" style={{ color: lightPurple, fontSize: 18 }}>Download your absolutely free 1000x Growth Roadmap →</a>
              <a href={fitCallUrl} style={{ color: lightPurple, fontSize: 18 }}>Schedule a fit call with Nancy →</a>
            </div>
            <p style={{ marginTop: 30, fontSize: 13, lineHeight: 1.55, color: "rgba(247,240,223,.62)" }}>
              No health, income, or relationship outcome is guaranteed. Your exact prescription depends on your full birth chart and current timing.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
