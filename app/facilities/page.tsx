import { Building2, Users } from "lucide-react";
import { Footer } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";
import { submitBookingAction } from "@/lib/actions";
import { getContent } from "@/lib/content";

export const metadata = {
  title: "Facility Bookings"
};

export default async function FacilitiesPage({
  searchParams
}: {
  searchParams?: { submitted?: string };
}) {
  const content = await getContent();
  const facilities = content.facilities.filter((facility) => facility.available);

  return (
    <>
      <Navbar />
      <main className="bg-mist">
        <section className="bg-blue-radial pb-20 pt-36 text-white">
          <div className="section-shell">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-skybrand">Facility hire</p>
            <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-tight md:text-7xl">Request a school facility booking.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/74">Community members can request available school spaces. The school office reviews every request before confirmation.</p>
          </div>
        </section>
        <section className="py-16 md:py-24">
          <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-5">
              {facilities.map((facility) => (
                <article key={facility.id} className="bg-white p-7 shadow-soft">
                  <Building2 className="h-7 w-7 text-royal" />
                  <h2 className="mt-5 font-serif text-3xl text-navy-950">{facility.name}</h2>
                  <p className="mt-3 text-sm font-bold uppercase tracking-[0.16em] text-skybrand">{facility.type}</p>
                  <p className="mt-4 leading-8 text-slate-600">{facility.description}</p>
                  <div className="mt-5 flex flex-col gap-2 text-sm text-slate-600">
                    <span className="flex gap-2"><Users className="h-4 w-4 text-skybrand" />{facility.capacity}</span>
                    <span>{facility.rate}</span>
                  </div>
                </article>
              ))}
            </div>

            <form action={submitBookingAction} className="bg-white p-6 shadow-premium md:p-8">
              <h2 className="font-serif text-4xl text-navy-950">Booking request</h2>
              {searchParams?.submitted ? (
                <p className="mt-4 bg-skybrand/10 p-4 text-sm font-semibold text-navy-950">Thank you. Your request has been sent to the school office.</p>
              ) : null}
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold">Name<input required name="name" className="border border-slate-200 px-4 py-3" /></label>
                <label className="grid gap-2 text-sm font-semibold">Phone<input required name="phone" className="border border-slate-200 px-4 py-3" /></label>
                <label className="grid gap-2 text-sm font-semibold sm:col-span-2">Email<input required type="email" name="email" className="border border-slate-200 px-4 py-3" /></label>
                <label className="grid gap-2 text-sm font-semibold sm:col-span-2">Facility<select required name="facilityId" className="border border-slate-200 px-4 py-3">
                  {facilities.map((facility) => <option key={facility.id} value={facility.id}>{facility.name}</option>)}
                </select></label>
                <label className="grid gap-2 text-sm font-semibold">Date<input required type="date" name="date" className="border border-slate-200 px-4 py-3" /></label>
                <label className="grid gap-2 text-sm font-semibold">Attendees<input name="attendees" className="border border-slate-200 px-4 py-3" /></label>
                <label className="grid gap-2 text-sm font-semibold">Start time<input required type="time" name="startTime" className="border border-slate-200 px-4 py-3" /></label>
                <label className="grid gap-2 text-sm font-semibold">End time<input required type="time" name="endTime" className="border border-slate-200 px-4 py-3" /></label>
                <label className="grid gap-2 text-sm font-semibold sm:col-span-2">Purpose<input required name="purpose" className="border border-slate-200 px-4 py-3" /></label>
                <label className="grid gap-2 text-sm font-semibold sm:col-span-2">Notes<textarea name="notes" rows={5} className="border border-slate-200 px-4 py-3" /></label>
              </div>
              <button className="mt-8 w-full bg-navy-950 px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:bg-royal">Submit booking request</button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
