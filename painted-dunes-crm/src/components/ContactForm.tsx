"use client";

import { useState } from "react";
import type { Contact, ContactType } from "@/lib/db";

const TYPES: ContactType[] = ["venue", "promoter", "press", "booking", "other"];
const TYPE_LABELS: Record<ContactType, string> = {
  venue: "Venue",
  promoter: "Promoter",
  press: "Press",
  booking: "Booking",
  other: "Other",
};

interface ContactFormProps {
  contact?: Contact;
  onSave: () => void;
  onCancel: () => void;
}

export function ContactForm({ contact, onSave, onCancel }: ContactFormProps) {
  const [name, setName] = useState(contact?.name ?? "");
  const [email, setEmail] = useState(contact?.email ?? "");
  const [phone, setPhone] = useState(contact?.phone ?? "");
  const [type, setType] = useState<ContactType>(contact?.type ?? "other");
  const [company, setCompany] = useState(contact?.company ?? "");
  const [notes, setNotes] = useState(contact?.notes ?? "");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (contact) {
        await fetch(`/api/contacts/${contact.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            phone: phone || undefined,
            type,
            company: company || undefined,
            notes: notes || undefined,
          }),
        });
      } else {
        await fetch("/api/contacts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            phone: phone || undefined,
            type,
            company: company || undefined,
            notes: notes || undefined,
          }),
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
            Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 placeholder-dune-500 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
            placeholder="Jane Smith"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-dune-400 mb-1">
            Email *
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 placeholder-dune-500 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
            placeholder="jane@venue.com"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dune-400 mb-1">
            Phone
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 placeholder-dune-500 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
            placeholder="(555) 123-4567"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-dune-400 mb-1">
            Type *
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as ContactType)}
            className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
          >
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {TYPE_LABELS[t]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-dune-400 mb-1">
          Company
        </label>
        <input
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 placeholder-dune-500 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
          placeholder="The Echo"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-dune-400 mb-1">
          Notes
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 placeholder-dune-500 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent resize-none"
          placeholder="Any notes…"
        />
      </div>
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 rounded-lg bg-dune-600 text-dune-100 font-medium hover:bg-dune-500 disabled:opacity-50 transition-colors"
        >
          {saving ? "Saving…" : contact ? "Update" : "Add contact"}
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
