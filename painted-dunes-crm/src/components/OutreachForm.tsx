"use client";

import { useState, useEffect } from "react";
import type { Outreach, OutreachStatus } from "@/lib/db";
import type { Contact, Venue } from "@/lib/db";

const TYPES = ["email", "call", "dm", "other"] as const;
const STATUSES: OutreachStatus[] = [
  "pending",
  "sent",
  "replied",
  "booked",
  "declined",
  "no_response",
];
const STATUS_LABELS: Record<OutreachStatus, string> = {
  pending: "Pending",
  sent: "Sent",
  replied: "Replied",
  booked: "Booked",
  declined: "Declined",
  no_response: "No response",
};

interface OutreachFormProps {
  outreach?: Outreach;
  onSave: () => void;
  onCancel: () => void;
}

export function OutreachForm({ outreach, onSave, onCancel }: OutreachFormProps) {
  const [contactId, setContactId] = useState(outreach?.contactId ?? "");
  const [venueId, setVenueId] = useState(outreach?.venueId ?? "");
  const [type, setType] = useState(outreach?.type ?? "email");
  const [subject, setSubject] = useState(outreach?.subject ?? "");
  const [summary, setSummary] = useState(outreach?.summary ?? "");
  const [status, setStatus] = useState<OutreachStatus>(outreach?.status ?? "sent");
  const [date, setDate] = useState(
    outreach?.date ? outreach.date.slice(0, 10) : new Date().toISOString().slice(0, 10)
  );
  const [followUpDate, setFollowUpDate] = useState(
    outreach?.followUpDate ? outreach.followUpDate.slice(0, 10) : ""
  );
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([fetch("/api/contacts").then((r) => r.json()), fetch("/api/venues").then((r) => r.json())]).then(
      ([c, v]) => {
        setContacts(c);
        setVenues(v);
      }
    );
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        contactId,
        venueId: venueId || undefined,
        type,
        subject: subject || undefined,
        summary: summary || undefined,
        status,
        date: new Date(date).toISOString(),
        followUpDate: followUpDate ? new Date(followUpDate).toISOString() : undefined,
      };
      if (outreach) {
        await fetch(`/api/outreach/${outreach.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch("/api/outreach", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }
      onSave();
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dune-400 mb-1">
            Contact *
          </label>
          <select
            value={contactId}
            onChange={(e) => setContactId(e.target.value)}
            required
            className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
          >
            <option value="">— Select —</option>
            {contacts.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.email})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-dune-400 mb-1">
            Venue (optional)
          </label>
          <select
            value={venueId}
            onChange={(e) => setVenueId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
          >
            <option value="">— None —</option>
            {venues.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}, {v.city}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dune-400 mb-1">
            Type *
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
          >
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-dune-400 mb-1">
            Status *
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as OutreachStatus)}
            className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dune-400 mb-1">
            Date *
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-dune-400 mb-1">
            Follow-up date
          </label>
          <input
            type="date"
            value={followUpDate}
            onChange={(e) => setFollowUpDate(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-dune-400 mb-1">
          Subject / Topic
        </label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 placeholder-dune-500 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
          placeholder="Booking inquiry for March"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-dune-400 mb-1">
          Summary / Notes
        </label>
        <textarea
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 placeholder-dune-500 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent resize-none"
          placeholder="What was discussed or sent…"
        />
      </div>
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 rounded-lg bg-dune-600 text-dune-100 font-medium hover:bg-dune-500 disabled:opacity-50 transition-colors"
        >
          {saving ? "Saving…" : outreach ? "Update" : "Log outreach"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg border border-dune-700 text-dune-400 hover:bg-dune-800 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
