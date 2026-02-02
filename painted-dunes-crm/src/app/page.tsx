import Link from "next/link";
import { Users, Building2, Send, ArrowRight } from "lucide-react";
import { db } from "@/lib/db";

export default async function DashboardPage() {
  const data = await db.get();
  const { contacts, venues, outreach } = data;
  const pendingFollowUps = outreach.filter(
    (o) => o.followUpDate && new Date(o.followUpDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  );
  const recentOutreach = outreach
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="font-display text-3xl font-bold text-dune-100 mb-2">
        Dashboard
      </h1>
      <p className="text-dune-500 mb-8">
        Overview of your Painted Dunes outreach.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <Link
          href="/contacts"
          className="bg-dune-900/60 border border-dune-800 rounded-xl p-6 hover:border-dune-600 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dune-500 text-sm font-medium">Contacts</p>
              <p className="text-3xl font-display font-bold text-dune-100 mt-1">
                {contacts.length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-dune-800 flex items-center justify-center group-hover:bg-dune-700 transition-colors">
              <Users className="w-6 h-6 text-dune-400" />
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-sm text-dune-500 mt-4 group-hover:text-dune-400">
            View all <ArrowRight className="w-4 h-4" />
          </span>
        </Link>

        <Link
          href="/venues"
          className="bg-dune-900/60 border border-dune-800 rounded-xl p-6 hover:border-dune-600 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dune-500 text-sm font-medium">Venues</p>
              <p className="text-3xl font-display font-bold text-dune-100 mt-1">
                {venues.length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-dune-800 flex items-center justify-center group-hover:bg-dune-700 transition-colors">
              <Building2 className="w-6 h-6 text-dune-400" />
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-sm text-dune-500 mt-4 group-hover:text-dune-400">
            View all <ArrowRight className="w-4 h-4" />
          </span>
        </Link>

        <Link
          href="/outreach"
          className="bg-dune-900/60 border border-dune-800 rounded-xl p-6 hover:border-dune-600 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dune-500 text-sm font-medium">Outreach</p>
              <p className="text-3xl font-display font-bold text-dune-100 mt-1">
                {outreach.length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-dune-800 flex items-center justify-center group-hover:bg-dune-700 transition-colors">
              <Send className="w-6 h-6 text-dune-400" />
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-sm text-dune-500 mt-4 group-hover:text-dune-400">
            View all <ArrowRight className="w-4 h-4" />
          </span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-dune-900/60 border border-dune-800 rounded-xl p-6">
          <h2 className="font-display font-semibold text-dune-100 mb-4">
            Follow-ups due soon
          </h2>
          {pendingFollowUps.length === 0 ? (
            <p className="text-dune-500 text-sm">No follow-ups in the next 7 days.</p>
          ) : (
            <ul className="space-y-3">
              {pendingFollowUps.slice(0, 5).map((o) => {
                const contact = contacts.find((c) => c.id === o.contactId);
                return (
                  <li
                    key={o.id}
                    className="flex items-center justify-between py-2 border-b border-dune-800 last:border-0"
                  >
                    <div>
                      <p className="text-dune-200 font-medium">
                        {contact?.name ?? "Unknown"}
                      </p>
                      <p className="text-dune-500 text-sm">
                        {o.type} · {new Date(o.followUpDate!).toLocaleDateString()}
                      </p>
                    </div>
                    <Link
                      href="/outreach"
                      className="text-sm text-dune-500 hover:text-dune-400"
                    >
                      View
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="bg-dune-900/60 border border-dune-800 rounded-xl p-6">
          <h2 className="font-display font-semibold text-dune-100 mb-4">
            Recent outreach
          </h2>
          {recentOutreach.length === 0 ? (
            <p className="text-dune-500 text-sm">No outreach yet.</p>
          ) : (
            <ul className="space-y-3">
              {recentOutreach.map((o) => {
                const contact = contacts.find((c) => c.id === o.contactId);
                const venue = o.venueId
                  ? venues.find((v) => v.id === o.venueId)
                  : null;
                return (
                  <li
                    key={o.id}
                    className="flex items-center justify-between py-2 border-b border-dune-800 last:border-0"
                  >
                    <div>
                      <p className="text-dune-200 font-medium">
                        {contact?.name ?? "Unknown"}
                        {venue && (
                          <span className="text-dune-500 font-normal">
                            {" "}
                            @ {venue.name}
                          </span>
                        )}
                      </p>
                      <p className="text-dune-500 text-sm">
                        {o.type} · {o.status} · {new Date(o.date).toLocaleDateString()}
                      </p>
                    </div>
                    <Link
                      href="/outreach"
                      className="text-sm text-dune-500 hover:text-dune-400"
                    >
                      View
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
