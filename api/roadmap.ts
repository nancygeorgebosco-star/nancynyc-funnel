// Roadmap opt-in capture. Uses the same Resend environment variables as /api/lead.
function json(data: unknown, status: number) {
  return Response.json(data, {
    status,
    headers: { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  });
}

export async function POST(request: Request): Promise<Response> {
  const origin = request.headers.get("origin");
  const allowedOrigin = process.env.LEAD_ALLOWED_ORIGIN || new URL(request.url).origin;
  if (origin && origin !== allowedOrigin) return json({ error: "Origin not allowed." }, 403);
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json({ error: "Expected JSON." }, 415);
  }
  let body: { firstName?: unknown; email?: unknown; source?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid payload." }, 400);
  }
  const firstName = typeof body.firstName === "string" ? body.firstName.trim().slice(0, 100) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 320) : "";
  const source = typeof body.source === "string" ? body.source.trim().slice(0, 80) : "website";
  if (!firstName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Please enter your first name and a valid email." }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.LEAD_FROM_EMAIL;
  const to = process.env.LEAD_TO_EMAIL;
  if (!apiKey || !from || !to) {
    return json({ accepted: false, capture: "not-configured" }, 503);
  }

  try {
    const upstream = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: "NancyNYC roadmap opt-in",
        text: `First name:\n${firstName}\n\nEmail:\n${email}\n\nSource:\n${source || "website"}\n`,
      }),
      signal: AbortSignal.timeout(12_000),
    });
    if (!upstream.ok) return json({ error: "Capture delivery failed." }, 503);
    return json({ accepted: true, capture: "email-notification" }, 200);
  } catch {
    return json({ error: "Capture delivery is temporarily unavailable." }, 503);
  }
}

export function GET() {
  return json({ error: "Method not allowed." }, 405);
}
