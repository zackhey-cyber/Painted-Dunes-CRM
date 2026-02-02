"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Mail, Phone, MessageCircle } from "lucide-react";
import type { Outreach, OutreachStatus } from "@/lib/db";
import type { Contact } from "@/lib/db";
import type { Venue } from "@/lib/db";
import { OutreachForm } from "@/components/OutreachForm";

const STATUS_LABELS: Record<OutreachStatus, string> = {
  pending: "Pending",
  sent: "Sent",
  replied: "Replied",
  booked: "Booked",
  declined: "Declined",
  no_response: "No response",
};

const TYPE_ICONS = {
  email: Mail,
  call: Phone,
  dm: MessageCircle,
  other: MessageCircle,
};

export default function OutreachPage() {
  const [outreach, setOutreach] = useState<Outreach[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Outreach | null>(null);

  const fetchData = async () => {
    const [oRes, cRes, vRes] = await Promise.all([
      fetch("/api/outreach"),
      fetch("/api/contacts"),
      fetch("/api/venues"),
    ]);
    const oData = await oRes.json();
    const cData = await cRes.json();
    const vData = await vRes.json();
    setOutreach(oData.sort((a: Outreach, b: Outreach) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    setContacts(cData);
    setVenues(vData);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getContact = (id: string) => contacts.find((c) => c.id === id);
  const getVenue = (id?: string) => (id ? venues.find((v) => v.id === id) : null);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this outreach record?")) return;
    await fetch(`/api/outreach/${id}`, { method: "DELETE" });
    fetchData();
  };

  const handleSaved = () => {
    setShowForm(false);
    setEditing(null);
    fetchData();
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-dune-100">
            Outreach
          </h1>
          <p className="text-dune-500 mt-1">
            Log emails, calls, DMs, and follow-ups.
          </p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-dune-600 text-dune-100 font-medium hover:bg-dune-500 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Log outreach
        </button>
      </div>

      {showForm && (
        <div className="mb-8 p-6 bg-dune-900/60 border border-dune-800 rounded-xl">
          <h2 className="font-display font-semibold text-dune-100 mb-4">
            {editing ? "Edit outreach" : "New outreach"}
          </h2>
          <OutreachForm
            outreach={editing ?? undefined}
            onSave={handleSaved}
            onCancel={() => {
              setShowForm(false);
              setEditing(null);
            }}
          />
        </div>
      )}

      {loading ? (
        <p className="text-dune-500">Loading…</p>
      ) : outreach.length === 0 ? (
        <div className="text-center py-16 border border-dune-800 rounded-xl bg-dune-900/40">
          <p className="text-dune-500 mb-4">No outreach logged yet.</p>
          <button
            onClick={() => setShowForm(true)}
            className="text-dune-400 hover:text-dune-300 font-medium"
          >
            Log your first outreach
          </button>
        </div>
      ) : (
        <ul className="space-y-4">
          {outreach.map((o) => {
            const contact = getContact(o.contactId);
            const venue = getVenue(o.venueId);
            const Icon = TYPE_ICONS[o.type] ?? MessageCircle;
            return (
              <li
                key={o.id}
                className="bg-dune-900/60 border border-dune-800 rounded-xl p-4 hover:border-dune-700 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="flex items-center gap-1.5 text-dune-100 font-medium">
                        <Icon className="w-4 h-4 text-dune-500 shrink-0" />
                        {contact?.name ?? "Unknown contact"}
                      </span>
                      {venue && (
                        <span className="text-dune-500 text-sm">
                          @ {venue.name}
                        </span>
                      )}
                    </div>
                    {o.subject && (
                      <p className="text-dune-400 text-sm mt-1">{o.subject}</p>
                    )}
                    {o.summary && (
                      <p className="text-dune-500 text-sm mt-1 line-clamp-2">
                        {o.summary}
                      </p>
                    )}
                    <div className="flex items-center gap-3 mt-2 text-xs text-dune-500">
                      <span>{new Date(o.date).toLocaleDateString()}</span>
                      <span
                        className={`px-2 py-0.5 rounded font-medium ${
                          o.status === "booked"
                            ? "bg-green-900/40 text-green-400"
                            : o.status === "replied"
                            ? "bg-dune-700 text-dune-300"
                            : o.status === "declined" || o.status === "no_response"
                            ? "bg-dune-800 text-dune-500"
                            : "bg-dune-800 text-dune-400"
                        }`}
                      >
                        {STATUS_LABELS[o.status]}
                      </span>
                      {o.followUpDate && (
                        <span className="text-dune-500">
                          Follow-up: {new Date(o.followUpDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => {
                        setEditing(o);
                        setShowForm(true);
                      }}
                      className="p-1.5 rounded text-dune-500 hover:text-dune-300 hover:bg-dune-800"
                      aria-label="Edit"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(o.id)}
                      className="p-1.5 rounded text-dune-500 hover:text-red-400 hover:bg-dune-800"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
