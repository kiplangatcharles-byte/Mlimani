import { NextResponse } from "next/server";

/*
 * Enroll form submission endpoint.
 *
 * Primary action: POST payload to Google Sheets via a Apps Script webhook.
 * Set GOOGLE_SHEETS_WEBHOOK_URL in .env.local (see .env.local.example).
 *
 * Failure policy: webhook errors are logged server-side but do not surface
 * to the applicant — the success response is returned regardless so the UX
 * is never broken by a transient webhook failure.
 *
 * ─── Additional integration points ─────────────────────────────────────────
 * An autoresponder/confirmation email to the applicant is likely expected
 * (not yet specified — see PRE-LAUNCH.md). Add it here alongside the webhook.
 * ────────────────────────────────────────────────────────────────────────────
 */

export interface EnrollPayload {
  pathway: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  qualificationLevel: string;
}

export async function POST(request: Request) {
  let body: EnrollPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body" }, { status: 400 });
  }

  // Trace log — always runs so submissions appear in server logs regardless of webhook status
  console.log("[Enroll submission]", body);

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        console.error(
          `[Enroll webhook] Received ${res.status} from Google Sheets webhook`
        );
      }
    } catch (err) {
      // Network failure — log and continue so the applicant still sees success
      console.error("[Enroll webhook] Failed to reach Google Sheets webhook:", err);
    }
  } else {
    console.warn(
      "[Enroll webhook] GOOGLE_SHEETS_WEBHOOK_URL is not set — submission logged only"
    );
  }

  return NextResponse.json({ success: true });
}
