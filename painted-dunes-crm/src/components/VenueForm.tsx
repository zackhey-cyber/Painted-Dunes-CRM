"use client";

import { useState, useEffect } from "react";
import type { Venue } from "@/lib/db";
import type { Contact } from "@/lib/db";

interface VenueFormProps {
  venue?: Venue;
  onSave: () => void;
  onCancel: () => void;
}

export function VenueForm({ venue, onSave, onCancel }: VenueFormProps) {
  const [name, setName] = useState(venue?.name ?? "");
  const [city, setCity] = useState(venue?.city ?? "");
  const [state, setState] = useState(venue?.state ?? "");
  const [capacity, setCapacity] = useState(venue?.capacity?.toString() ?? "");
  const [contactId, setContactId] = useState(venue?.contactId ?? "");
  const [website, setWebsite] = useState(venue?.website ?? "");
  const [notes, setNotes] = useState(venue?.notes ?? "");
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/contacts")
      .then((r) => r.json())
      .then(setContacts);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name,
        city,
        state: state || undefined,
        capacity: capacity ? Number(capacity) : undefined,
        contactId: contactId || undefined,
        website: website || undefined,
        notes: notes || undefined,
      };
      if (venue) {
        await fetch(`/api/venues/${venue.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch("/api/venues", {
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
      <div>
        <label className="block text-sm font-medium text-dune-400 mb-1">
          Venue name *
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 placeholder-dune-500 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
          placeholder="The Echo"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dune-400 mb-1">
            City *
          </label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
            className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 placeholder-dune-500 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
            placeholder="Los Angeles"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-dune-400 mb-1">
            State / Region
          </label>
          <input
            type="text"
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 placeholder-dune-500 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
            placeholder="CA"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dune-400 mb-1">
            Capacity
          </label>
          <input
            type="number"
            min={0}
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 placeholder-dune-500 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
            placeholder="350"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-dune-400 mb-1">
            Primary contact
          </label>
          <select
            value={contactId}
            onChange={(e) => setContactId(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
          >
            <option value="">— None —</option>
            {contacts.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.email})
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-dune-400 mb-1">
          Website
        </label>
        <input
          type="url"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-dune-950 border border-dune-700 text-dune-100 placeholder-dune-500 focus:outline-none focus:ring-2 focus:ring-dune-500 focus:border-transparent"
          placeholder="https://theecho.com"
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
          placeholder="Booking preferences, tech specs…"
        />
      </div>
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 rounded-lg bg-dune-600 text-dune-100 font-medium hover:bg-dune-500 disabled:opacity-50 transition-colors"
        >
          {saving ? "Saving…" : venue ? "Update" : "Add venue"}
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
