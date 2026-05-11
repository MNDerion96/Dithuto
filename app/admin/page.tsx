import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { Field } from "@/components/admin/field";
import {
  deleteEventAction,
  deleteFacilityAction,
  deleteUpdateAction,
  saveEventAction,
  saveFacilityAction,
  saveUpdateAction,
  updateBookingStatusAction,
  updateEnquiryStatusAction,
  updateSettingsAction
} from "@/lib/actions";
import { isAdminAuthenticated } from "@/lib/auth";
import { formatDate, getContent } from "@/lib/content";

export const metadata = {
  title: "Admin Dashboard"
};

export default async function AdminPage() {
  if (!isAdminAuthenticated()) redirect("/admin/login");
  const content = await getContent();

  return (
    <AdminShell>
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-royal">Dashboard</p>
        <h1 className="mt-3 font-serif text-5xl text-navy-950">Manage the school website.</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <Stat label="Published updates" value={content.updates.filter((item) => item.published).length} />
        <Stat label="Calendar events" value={content.events.length} />
        <Stat label="Booking requests" value={content.bookings.length} />
        <Stat label="Enquiries" value={content.enquiries.length} />
      </div>

      <section className="mt-10 bg-white p-6 shadow-soft md:p-8">
        <h2 className="font-serif text-3xl text-navy-950">Homepage and school details</h2>
        <form action={updateSettingsAction} className="mt-6 grid gap-5 md:grid-cols-2">
          <Field label="School name" name="schoolName" defaultValue={content.settings.schoolName} required />
          <Field label="Motto" name="motto" defaultValue={content.settings.motto} required />
          <Field label="Phone" name="phone" defaultValue={content.settings.phone} required />
          <Field label="Email" name="email" defaultValue={content.settings.email} type="email" required />
          <Field label="Address" name="address" defaultValue={content.settings.address} required />
          <Field label="Hero title" name="heroTitle" defaultValue={content.settings.heroTitle} required />
          <div className="md:col-span-2"><Field label="Hero text" name="heroText" defaultValue={content.settings.heroText} textarea required /></div>
          <Field label="Welcome title" name="welcomeTitle" defaultValue={content.settings.welcomeTitle} required />
          <div><Field label="Welcome text" name="welcomeText" defaultValue={content.settings.welcomeText} textarea required /></div>
          <button className="bg-navy-950 px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white hover:bg-royal md:col-span-2">Save school details</button>
        </form>
      </section>

      <section className="mt-10 grid gap-8 lg:grid-cols-2">
        <Panel title="News and updates">
          <form action={saveUpdateAction} className="grid gap-4">
            <Field label="Title" name="title" required />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Category" name="category" defaultValue="News" required />
              <Field label="Date" name="date" type="date" required />
            </div>
            <Field label="Summary" name="summary" textarea required />
            <label className="flex items-center gap-3 text-sm font-semibold"><input type="checkbox" name="published" defaultChecked /> Published</label>
            <button className="bg-navy-950 px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white hover:bg-royal">Add update</button>
          </form>
          <List items={content.updates.map((item) => ({
            id: item.id,
            title: item.title,
            meta: `${item.category} - ${item.date}`,
            action: deleteUpdateAction
          }))} />
        </Panel>

        <Panel title="School calendar">
          <form action={saveEventAction} className="grid gap-4">
            <Field label="Event title" name="title" required />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Category" name="category" defaultValue="School Life" required />
              <Field label="Date" name="date" type="date" required />
              <Field label="Start time" name="startTime" type="time" required />
              <Field label="End time" name="endTime" type="time" required />
            </div>
            <Field label="Location" name="location" required />
            <Field label="Description" name="description" textarea required />
            <label className="flex items-center gap-3 text-sm font-semibold"><input type="checkbox" name="published" defaultChecked /> Published</label>
            <button className="bg-navy-950 px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white hover:bg-royal">Add event</button>
          </form>
          <List items={content.events.map((item) => ({
            id: item.id,
            title: item.title,
            meta: `${formatDate(item.date)} - ${item.location}`,
            action: deleteEventAction
          }))} />
        </Panel>
      </section>

      <section className="mt-10 grid gap-8 lg:grid-cols-2">
        <Panel title="Facilities for public booking">
          <form action={saveFacilityAction} className="grid gap-4">
            <Field label="Facility name" name="name" required />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Type" name="type" required />
              <Field label="Capacity" name="capacity" required />
            </div>
            <Field label="Rate/pricing note" name="rate" defaultValue="Contact office for pricing" required />
            <Field label="Description" name="description" textarea required />
            <label className="flex items-center gap-3 text-sm font-semibold"><input type="checkbox" name="available" defaultChecked /> Available for booking</label>
            <button className="bg-navy-950 px-5 py-3 text-sm font-bold uppercase tracking-[0.16em] text-white hover:bg-royal">Add facility</button>
          </form>
          <List items={content.facilities.map((item) => ({
            id: item.id,
            title: item.name,
            meta: `${item.type} - ${item.capacity}`,
            action: deleteFacilityAction
          }))} />
        </Panel>

        <Panel title="Facility booking requests">
          <div className="space-y-4">
            {content.bookings.length === 0 ? <p className="text-slate-500">No booking requests yet.</p> : null}
            {content.bookings.map((booking) => (
              <article key={booking.id} className="border border-slate-200 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-semibold text-navy-950">{booking.facilityName}</h3>
                    <p className="mt-1 text-sm text-slate-600">{booking.name} - {booking.phone} - {booking.email}</p>
                    <p className="mt-2 text-sm text-slate-600">{booking.date}, {booking.startTime} - {booking.endTime}. {booking.purpose}</p>
                  </div>
                  <span className="bg-mist px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-royal">{booking.status}</span>
                </div>
                <form action={updateBookingStatusAction} className="mt-4 flex gap-2">
                  <input type="hidden" name="id" value={booking.id} />
                  <select name="status" defaultValue={booking.status} className="border border-slate-200 px-3 py-2 text-sm">
                    <option>New</option>
                    <option>Approved</option>
                    <option>Rejected</option>
                  </select>
                  <button className="bg-navy-950 px-4 py-2 text-sm font-semibold text-white">Update</button>
                </form>
              </article>
            ))}
          </div>
        </Panel>
      </section>

      <section className="mt-10 bg-white p-6 shadow-soft md:p-8">
        <h2 className="font-serif text-3xl text-navy-950">Contact and admissions enquiries</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {content.enquiries.length === 0 ? <p className="text-slate-500">No enquiries yet.</p> : null}
          {content.enquiries.map((enquiry) => (
            <article key={enquiry.id} className="border border-slate-200 p-5">
              <div className="flex justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-navy-950">{enquiry.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{enquiry.type} - {enquiry.phone} - {enquiry.email}</p>
                </div>
                <span className="h-fit bg-mist px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-royal">{enquiry.status}</span>
              </div>
              <p className="mt-4 leading-7 text-slate-600">{enquiry.message}</p>
              <form action={updateEnquiryStatusAction} className="mt-4 flex gap-2">
                <input type="hidden" name="id" value={enquiry.id} />
                <select name="status" defaultValue={enquiry.status} className="border border-slate-200 px-3 py-2 text-sm">
                  <option>New</option>
                  <option>Contacted</option>
                  <option>Closed</option>
                </select>
                <button className="bg-navy-950 px-4 py-2 text-sm font-semibold text-white">Update</button>
              </form>
            </article>
          ))}
        </div>
      </section>
    </AdminShell>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white p-6 shadow-soft">
      <p className="font-serif text-4xl text-navy-950">{value}</p>
      <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{label}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white p-6 shadow-soft md:p-8">
      <h2 className="font-serif text-3xl text-navy-950">{title}</h2>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function List({
  items
}: {
  items: { id: string; title: string; meta: string; action: (formData: FormData) => Promise<void> }[];
}) {
  return (
    <div className="mt-8 space-y-3">
      {items.map((item) => (
        <div key={item.id} className="flex items-start justify-between gap-4 border border-slate-200 p-4">
          <div>
            <p className="font-semibold text-navy-950">{item.title}</p>
            <p className="mt-1 text-sm text-slate-500">{item.meta}</p>
          </div>
          <form action={item.action}>
            <input type="hidden" name="id" value={item.id} />
            <button className="text-sm font-bold text-red-600 hover:text-red-800">Delete</button>
          </form>
        </div>
      ))}
    </div>
  );
}
