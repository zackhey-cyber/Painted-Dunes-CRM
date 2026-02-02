import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const data = await db.get();
  return NextResponse.json(data.venues);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, city, state, capacity, contactId, website, notes } = body;
  if (!name || !city) {
    return NextResponse.json(
      { error: "name and city are required" },
      { status: 400 }
    );
  }
  const venue = await db.addVenue({
    name,
    city,
    state: state || undefined,
    capacity: capacity ? Number(capacity) : undefined,
    contactId: contactId || undefined,
    website: website || undefined,
    notes: notes || undefined,
  });
  return NextResponse.json(venue);
}
