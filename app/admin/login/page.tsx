import Image from "next/image";
import { redirect } from "next/navigation";
import { loginAction } from "@/lib/actions";
import { isAdminAuthenticated } from "@/lib/auth";

export const metadata = {
  title: "Admin Login"
};

export default function AdminLoginPage({
  searchParams
}: {
  searchParams?: { error?: string };
}) {
  if (isAdminAuthenticated()) redirect("/admin");

  return (
    <main className="grid min-h-screen place-items-center bg-blue-radial px-5 py-12">
      <form action={loginAction} className="w-full max-w-md bg-white p-8 shadow-premium">
        <div className="flex items-center gap-4">
          <span className="relative h-16 w-16 overflow-hidden rounded-full bg-white">
            <Image src="/brand/dithuto-logo.jpg" alt="Dithuto crest" fill sizes="64px" className="object-contain" />
          </span>
          <div>
            <h1 className="font-serif text-3xl text-navy-950">Admin login</h1>
            <p className="text-sm text-slate-500">Dithuto website management</p>
          </div>
        </div>
        {searchParams?.error ? (
          <p className="mt-6 bg-red-50 p-4 text-sm font-semibold text-red-700">Incorrect password. Please try again.</p>
        ) : null}
        <label className="mt-8 grid gap-2 text-sm font-semibold text-navy-950">
          Password
          <input name="password" type="password" required className="border border-slate-200 px-4 py-3 outline-none focus:border-skybrand" />
        </label>
        <button className="mt-6 w-full bg-navy-950 px-5 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white hover:bg-royal">Enter dashboard</button>
        <p className="mt-5 text-xs leading-6 text-slate-500">Default password for local setup: DithutoAdmin2026! Set ADMIN_PASSWORD in production.</p>
      </form>
    </main>
  );
}
