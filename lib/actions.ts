"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  boolValue,
  getContent,
  newId,
  saveContent,
  textValue
} from "@/lib/content";
import { clearAdminSession, getAdminPassword, setAdminSession } from "@/lib/auth";

function revalidateCore() {
  revalidatePath("/");
  revalidatePath("/calendar");
  revalidatePath("/facilities");
  revalidatePath("/admin");
}

export async function loginAction(formData: FormData) {
  if (textValue(formData, "password") !== getAdminPassword()) {
    redirect("/admin/login?error=1");
  }
  setAdminSession();
  redirect("/admin");
}

export async function logoutAction() {
  clearAdminSession();
  redirect("/admin/login");
}

export async function updateSettingsAction(formData: FormData) {
  const content = await getContent();
  content.settings = {
    schoolName: textValue(formData, "schoolName"),
    motto: textValue(formData, "motto"),
    phone: textValue(formData, "phone"),
    email: textValue(formData, "email"),
    address: textValue(formData, "address"),
    heroTitle: textValue(formData, "heroTitle"),
    heroText: textValue(formData, "heroText"),
    welcomeTitle: textValue(formData, "welcomeTitle"),
    welcomeText: textValue(formData, "welcomeText")
  };
  await saveContent(content);
  revalidateCore();
}

export async function saveUpdateAction(formData: FormData) {
  const content = await getContent();
  const id = textValue(formData, "id") || newId("upd");
  const item = {
    id,
    title: textValue(formData, "title"),
    category: textValue(formData, "category"),
    date: textValue(formData, "date"),
    summary: textValue(formData, "summary"),
    published: boolValue(formData, "published")
  };
  content.updates = [item, ...content.updates.filter((update) => update.id !== id)];
  await saveContent(content);
  revalidateCore();
}

export async function deleteUpdateAction(formData: FormData) {
  const content = await getContent();
  const id = textValue(formData, "id");
  content.updates = content.updates.filter((item) => item.id !== id);
  await saveContent(content);
  revalidateCore();
}

export async function saveEventAction(formData: FormData) {
  const content = await getContent();
  const id = textValue(formData, "id") || newId("evt");
  const event = {
    id,
    title: textValue(formData, "title"),
    category: textValue(formData, "category"),
    date: textValue(formData, "date"),
    startTime: textValue(formData, "startTime"),
    endTime: textValue(formData, "endTime"),
    location: textValue(formData, "location"),
    description: textValue(formData, "description"),
    published: boolValue(formData, "published")
  };
  content.events = [event, ...content.events.filter((item) => item.id !== id)];
  await saveContent(content);
  revalidateCore();
}

export async function deleteEventAction(formData: FormData) {
  const content = await getContent();
  const id = textValue(formData, "id");
  content.events = content.events.filter((item) => item.id !== id);
  await saveContent(content);
  revalidateCore();
}

export async function saveFacilityAction(formData: FormData) {
  const content = await getContent();
  const id = textValue(formData, "id") || newId("fac");
  const facility = {
    id,
    name: textValue(formData, "name"),
    type: textValue(formData, "type"),
    capacity: textValue(formData, "capacity"),
    rate: textValue(formData, "rate"),
    description: textValue(formData, "description"),
    available: boolValue(formData, "available")
  };
  content.facilities = [facility, ...content.facilities.filter((item) => item.id !== id)];
  await saveContent(content);
  revalidateCore();
}

export async function deleteFacilityAction(formData: FormData) {
  const content = await getContent();
  const id = textValue(formData, "id");
  content.facilities = content.facilities.filter((item) => item.id !== id);
  await saveContent(content);
  revalidateCore();
}

export async function submitBookingAction(formData: FormData) {
  const content = await getContent();
  const facilityId = textValue(formData, "facilityId");
  const facility = content.facilities.find((item) => item.id === facilityId);
  content.bookings.unshift({
    id: newId("book"),
    facilityId,
    facilityName: facility?.name || textValue(formData, "facilityName"),
    name: textValue(formData, "name"),
    email: textValue(formData, "email"),
    phone: textValue(formData, "phone"),
    date: textValue(formData, "date"),
    startTime: textValue(formData, "startTime"),
    endTime: textValue(formData, "endTime"),
    purpose: textValue(formData, "purpose"),
    attendees: textValue(formData, "attendees"),
    notes: textValue(formData, "notes"),
    status: "New",
    createdAt: new Date().toISOString()
  });
  await saveContent(content);
  revalidateCore();
  redirect("/facilities?submitted=1");
}

export async function updateBookingStatusAction(formData: FormData) {
  const content = await getContent();
  const id = textValue(formData, "id");
  const status = textValue(formData, "status") as "New" | "Approved" | "Rejected";
  content.bookings = content.bookings.map((booking) =>
    booking.id === id ? { ...booking, status } : booking
  );
  await saveContent(content);
  revalidateCore();
}

export async function submitEnquiryAction(formData: FormData) {
  const content = await getContent();
  content.enquiries.unshift({
    id: newId("enq"),
    type: (textValue(formData, "type") || "Contact") as "Admissions" | "Contact",
    name: textValue(formData, "name"),
    email: textValue(formData, "email"),
    phone: textValue(formData, "phone"),
    message: textValue(formData, "message"),
    status: "New",
    createdAt: new Date().toISOString()
  });
  await saveContent(content);
  revalidateCore();
  redirect("/?enquiry=sent#contact");
}

export async function updateEnquiryStatusAction(formData: FormData) {
  const content = await getContent();
  const id = textValue(formData, "id");
  const status = textValue(formData, "status") as "New" | "Contacted" | "Closed";
  content.enquiries = content.enquiries.map((enquiry) =>
    enquiry.id === id ? { ...enquiry, status } : enquiry
  );
  await saveContent(content);
  revalidateCore();
}
