"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, MapPin, Users } from "lucide-react";
import type { Venue } from "@/lib/db";
import { VenueForm } from "@/components/VenueForm";

export default function VenuesPage() {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [contacts, setContacts] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Venue | null>(null);

  const fetchData = async () => {
    const [vRes, cRes] = await Promise.all([
      fetch("/api/venues"),
      fetch("/api/contacts"),
    ]);
    const vData = await vRes.json();
    const cData = await cRes.json();
    setVenues(vData);
    setContacts(cData.map((c: { id: string; name: string }) => ({ id: c.id, name: c.name })));
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getContactName = (contactId?: string) => {
    if (!contactId) return "—";
    return contacts.find((c) => c.id === contactId)?.name ?? "—";
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this venue?")) return;
    await fetch(`/api/venues/${id}`, { method: "DELETE" });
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
            Venues
          </h1>
          <p className="text-dune-500 mt-1">
            Venues you want to play or have played.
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
          Add venue
        </button>
      </div>

      {showForm && (
        <div className="mb-8 p-6 bg-dune-900/60 border border-dune-800 rounded-xl">
          <h2 className="font-display font-semibold text-dune-100 mb-4">
            {editing ? "Edit venue" : "New venue"}
          </h2>
          <VenueForm
            venue={editing ?? undefined}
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
      ) : venues.length === 0 ? (
        <div className="text-center py-16 border border-dune-800 rounded-xl bg-dune-900/40">
          <p className="text-dune-500 mb-4">No venues yet.</p>
          <button
            onClick={() => setShowForm(true)}
            className="text-dune-400 hover:text-dune-300 font-medium"
          >
            Add your first venue
          </button>
        </div>
      ) : (
        <div className="border border-dune-800 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-dune-900/80 text-left text-dune-500 text-sm">
                <th className="px-4 py-3 font-medium">Venue</th>
                <th className="px-4 py-3 font-medium">Location</th>
                <th className="px-4 py-3 font-medium">Capacity</th>
                <th className="px-4 py-3 font-medium">Contact</th>
                <th className="px-4 py-3 w-24"></th>
              </tr>
            </thead>
            <tbody>
              {venues.map((v) => (
                <tr
                  key={v.id}
                  className="border-t border-dune-800 hover:bg-dune-900/40"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-dune-100">{v.name}</p>
                    {v.website && (
                      <a
                        href={v.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-dune-500 text-sm hover:text-dune-400"
                      >
                        {v.website.replace(/^https?:\/\//, "").slice(0, 30)}…
                      </a>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 text-dune-400">
                      <MapPin className="w-4 h-4 shrink-0" />
                      {v.city}
                      {v.state ? `, ${v.state}` : ""}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {v.capacity ? (
                      <span className="flex items-center gap-1 text-dune-400">
                        <Users className="w-4 h-4 shrink-0" />
                        {v.capacity}
                      </span>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="px-4 py-3 text-dune-400">
                    {getContactName(v.contactId)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditing(v);
                          setShowForm(true);
                        }}
                        className="p-1.5 rounded text-dune-500 hover:text-dune-300 hover:bg-dune-800"
                        aria-label="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(v.id)}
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
