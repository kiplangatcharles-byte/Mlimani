import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function icsDate(d: Date): string {
  return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

function icsEscape(s: string): string {
  return s
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const webinar = await prisma.event.findUnique({ where: { id } });
  if (!webinar) return new NextResponse("Not found", { status: 404 });

  const dtStart = webinar.date;
  const dtEnd = new Date(dtStart.getTime() + 60 * 60 * 1000); // 1-hour default duration

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mlimani//Mlimani Webinars//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${id}@joinmlimani.com`,
    `DTSTAMP:${icsDate(new Date())}`,
    `DTSTART:${icsDate(dtStart)}`,
    `DTEND:${icsDate(dtEnd)}`,
    `SUMMARY:${icsEscape(webinar.title)}`,
    `DESCRIPTION:${icsEscape(webinar.description)}`,
    ...(webinar.link ? [`URL:${webinar.link}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const filename =
    webinar.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 50) + ".ics";

  return new NextResponse(lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/calendar;charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
