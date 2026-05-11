import { promises as fs } from "fs";
import path from "path";

export type SiteSettings = {
  schoolName: string;
  motto: string;
  phone: string;
  email: string;
  address: string;
  heroTitle: string;
  heroText: string;
  welcomeTitle: string;
  welcomeText: string;
};

export type UpdateItem = {
  id: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  published: boolean;
};

export type CalendarEvent = {
  id: string;
  title: string;
  category: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  description: string;
  published: boolean;
};

export type Facility = {
  id: string;
  name: string;
  type: string;
  capacity: string;
  rate: string;
  description: string;
  available: boolean;
};

export type BookingRequest = {
  id: string;
  facilityId: string;
  facilityName: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  startTime: string;
  endTime: string;
  purpose: string;
  attendees: string;
  notes: string;
  status: "New" | "Approved" | "Rejected";
  createdAt: string;
};

export type Enquiry = {
  id: string;
  type: "Admissions" | "Contact";
  name: string;
  email: string;
  phone: string;
  message: string;
  status: "New" | "Contacted" | "Closed";
  createdAt: string;
};

export type SiteContent = {
  settings: SiteSettings;
  updates: UpdateItem[];
  events: CalendarEvent[];
  facilities: Facility[];
  bookings: BookingRequest[];
  enquiries: Enquiry[];
};

const dataPath = path.join(process.cwd(), "data", "site.json");

export async function getContent(): Promise<SiteContent> {
  const raw = await fs.readFile(dataPath, "utf8");
  return JSON.parse(raw) as SiteContent;
}

export async function saveContent(content: SiteContent) {
  await fs.mkdir(path.dirname(dataPath), { recursive: true });
  await fs.writeFile(dataPath, `${JSON.stringify(content, null, 2)}\n`, "utf8");
}

export function newId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function textValue(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export function boolValue(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-BW", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(`${date}T00:00:00`));
}
