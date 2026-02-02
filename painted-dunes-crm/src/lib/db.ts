import { promises as fs } from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "crm.json");

export type ContactType = "venue" | "promoter" | "press" | "booking" | "other";

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  type: ContactType;
  company?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Venue {
  id: string;
  name: string;
  city: string;
  state?: string;
  capacity?: number;
  contactId?: string;
  website?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type OutreachStatus = "pending" | "sent" | "replied" | "booked" | "declined" | "no_response";

export interface Outreach {
  id: string;
  contactId: string;
  venueId?: string;
  type: "email" | "call" | "dm" | "other";
  subject?: string;
  summary?: string;
  status: OutreachStatus;
  date: string;
  followUpDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Db {
  contacts: Contact[];
  venues: Venue[];
  outreach: Outreach[];
}

const defaultDb: Db = {
  contacts: [],
  venues: [],
  outreach: [],
};

async function ensureDataDir() {
  const dir = path.dirname(DATA_FILE);
  await fs.mkdir(dir, { recursive: true });
}

async function readDb(): Promise<Db> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Db;
  } catch {
    return { ...defaultDb };
  }
}

async function writeDb(db: Db): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(DATA_FILE, JSON.stringify(db, null, 2), "utf-8");
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export const db = {
  async get(): Promise<Db> {
    return readDb();
  },

  async addContact(data: Omit<Contact, "id" | "createdAt" | "updatedAt">): Promise<Contact> {
    const db = await readDb();
    const now = new Date().toISOString();
    const contact: Contact = {
      ...data,
      id: uid(),
      createdAt: now,
      updatedAt: now,
    };
    db.contacts.push(contact);
    await writeDb(db);
    return contact;
  },

  async updateContact(id: string, data: Partial<Contact>): Promise<Contact | null> {
    const db = await readDb();
    const i = db.contacts.findIndex((c) => c.id === id);
    if (i === -1) return null;
    db.contacts[i] = { ...db.contacts[i], ...data, id, updatedAt: new Date().toISOString() };
    await writeDb(db);
    return db.contacts[i];
  },

  async deleteContact(id: string): Promise<boolean> {
    const db = await readDb();
    const before = db.contacts.length;
    db.contacts = db.contacts.filter((c) => c.id !== id);
    db.outreach = db.outreach.filter((o) => o.contactId !== id);
    if (db.contacts.length === before) return false;
    await writeDb(db);
    return true;
  },

  async addVenue(data: Omit<Venue, "id" | "createdAt" | "updatedAt">): Promise<Venue> {
    const db = await readDb();
    const now = new Date().toISOString();
    const venue: Venue = {
      ...data,
      id: uid(),
      createdAt: now,
      updatedAt: now,
    };
    db.venues.push(venue);
    await writeDb(db);
    return venue;
  },

  async updateVenue(id: string, data: Partial<Venue>): Promise<Venue | null> {
    const db = await readDb();
    const i = db.venues.findIndex((v) => v.id === id);
    if (i === -1) return null;
    db.venues[i] = { ...db.venues[i], ...data, id, updatedAt: new Date().toISOString() };
    await writeDb(db);
    return db.venues[i];
  },

  async deleteVenue(id: string): Promise<boolean> {
    const db = await readDb();
    const before = db.venues.length;
    db.venues = db.venues.filter((v) => v.id !== id);
    db.outreach = db.outreach.filter((o) => o.venueId !== id);
    if (db.venues.length === before) return false;
    await writeDb(db);
    return true;
  },

  async addOutreach(data: Omit<Outreach, "id" | "createdAt" | "updatedAt">): Promise<Outreach> {
    const db = await readDb();
    const now = new Date().toISOString();
    const outreach: Outreach = {
      ...data,
      id: uid(),
      createdAt: now,
      updatedAt: now,
    };
    db.outreach.push(outreach);
    await writeDb(db);
    return outreach;
  },

  async updateOutreach(id: string, data: Partial<Outreach>): Promise<Outreach | null> {
    const db = await readDb();
    const i = db.outreach.findIndex((o) => o.id === id);
    if (i === -1) return null;
    db.outreach[i] = { ...db.outreach[i], ...data, id, updatedAt: new Date().toISOString() };
    await writeDb(db);
    return db.outreach[i];
  },

  async deleteOutreach(id: string): Promise<boolean> {
    const db = await readDb();
    const before = db.outreach.length;
    db.outreach = db.outreach.filter((o) => o.id !== id);
    if (db.outreach.length === before) return false;
    await writeDb(db);
    return true;
  },
};
