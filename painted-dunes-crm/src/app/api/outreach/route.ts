import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { OutreachStatus } from "@/lib/db";

export async function GET() {
  const data = await db.get();
  return NextResponse.json(data.outreach);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { contactId, venueId, type, subject, summary, status, date, followUpDate } = body;
  if (!contactId || !type || !status || !date) {
    return NextResponse.json(
      { error: "contactId, type, status, and date are required" },
      { status: 400 }
    );
  }
  const outreach = await db.addOutreach({
    contactId,
    venueId: venueId || undefined,
    type,
    subject: subject || undefined,
    summary: summary || undefined,
    status: status as OutreachStatus,
    date,
    followUpDate: followUpDate || undefined,
  });
  return NextResponse.json(outreach);
}
