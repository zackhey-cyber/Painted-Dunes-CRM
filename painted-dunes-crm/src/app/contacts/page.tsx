"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Mail, Phone } from "lucide-react";
import type { Contact, ContactType } from "@/lib/db";
import { ContactForm } from "@/components/ContactForm";

const TYPE_LABELS: Record<ContactType, string> = {
  venue: "Venue",
  promoter: "Promoter",
  press: "Press",
  booking: "Booking",
  other: "Other",
};

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Contact | null>(null);

  const fetchContacts = async () => {
    const res = await fetch("/api/contacts");
    const data = await res.json();
    setContacts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this contact?")) return;
    await fetch(`/api/contacts/${id}`, { method: "DELETE" });
    fetchContacts();
  };

  const handleSaved = () => {
    setShowForm(false);
    setEditing(null);
    fetchContacts();
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-dune-100">
            Contacts
          </h1>
          <p className="text-dune-500 mt-1">
            Venue staff, promoters, press, and booking contacts.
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
          Add contact
        </button>
      </div>

      {showForm && (
        <div className="mb-8 p-6 bg-dune-900/60 border border-dune-800 rounded-xl">
          <h2 className="font-display font-semibold text-dune-100 mb-4">
            {editing ? "Edit contact" : "New contact"}
          </h2>
          <ContactForm
            contact={editing ?? undefined}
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
      ) : contacts.length === 0 ? (
        <div className="text-center py-16 border border-dune-800 rounded-xl bg-dune-900/40">
          <p className="text-dune-500 mb-4">No contacts yet.</p>
          <button
            onClick={() => setShowForm(true)}
            className="text-dune-400 hover:text-dune-300 font-medium"
          >
            Add your first contact
          </button>
        </div>
      ) : (
        <div className="border border-dune-800 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-dune-900/80 text-left text-dune-500 text-sm">
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Company</th>
                <th className="px-4 py-3 w-24"></th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((c) => (
                <tr
                  key={c.id}
                  className="border-t border-dune-800 hover:bg-dune-900/40"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-dune-100">{c.name}</p>
                    {c.phone && (
                      <p className="text-dune-500 text-sm flex items-center gap-1 mt-0.5">
                        <Phone className="w-3.5 h-3.5" />
                        {c.phone}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex px-2 py-0.5 rounded text-xs font-medium bg-dune-800 text-dune-300">
                      {TYPE_LABELS[c.type]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <a
                      href={`mailto:${c.email}`}
                      className="text-dune-400 hover:text-dune-300 flex items-center gap-1"
                    >
                      <Mail className="w-4 h-4" />
                      {c.email}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-dune-400">{c.company ?? "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditing(c);
                          setShowForm(true);
                        }}
                        className="p-1.5 rounded text-dune-500 hover:text-dune-300 hover:bg-dune-800"
                        aria-label="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(c.id)}
                        className="p-1.5 rounded text-dune-500 hover:text-red-400 hover:bg-dune-800"
                        aria-label="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
