import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { OutreachStatus } from "@/lib/db";

export async function PATCH(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await _request.json();
  const outreach = await db.updateOutreach(id, body as Partial<{ contactId: string; venueId?: string; type: string; subject?: string; summary?: string; status: OutreachStatus; date: string; followUpDate?: string }>);
  if (!outreach) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(outreach);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const ok = await db.deleteOutreach(id);
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
