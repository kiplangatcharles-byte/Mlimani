import { NextResponse } from "next/server";

/*
 * Email lead-capture endpoint — stub.
 * Used by both the Home page and Events page capture forms.
 *
 * ─── Integration point ──────────────────────────────────────────────────────
 * No delivery destination has been confirmed — see DEV-BRIEF.md Section 15.
 * When confirmed, replace the console.log below with the appropriate call:
 *
 *   await addToMailchimp(body.email)
 *   await sendToHubSpotList(body.email)
 *   await appendToGoogleSheet(body.email, body.source)
 *
 * `source` identifies which form submitted ("home" | "events"), useful for
 * segmenting the list if both feeds go to the same destination.
 * ────────────────────────────────────────────────────────────────────────────
 */

export interface LeadCapturePayload {
  email: string;
  source: "home" | "events";
}

export async function POST(request: Request) {
  let body: LeadCapturePayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body" }, { status: 400 });
  }

  if (!body.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    return NextResponse.json({ success: false, error: "Invalid email" }, { status: 422 });
  }

  // Stub: log until a real integration is confirmed
  console.log("[Lead capture]", body);

  return NextResponse.json({ success: true });
}
