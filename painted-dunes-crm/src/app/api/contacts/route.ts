import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { ContactType } from "@/lib/db";

export async function GET() {
  const data = await db.get();
  return NextResponse.json(data.contacts);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, phone, type, company, notes } = body;
  if (!name || !email || !type) {
    return NextResponse.json(
      { error: "name, email, and type are required" },
      { status: 400 }
    );
  }
  const contact = await db.addContact({
    name,
    email,
    phone: phone || undefined,
    type: type as ContactType,
    company: company || undefined,
    notes: notes || undefined,
  });
  return NextResponse.json(contact);
}
