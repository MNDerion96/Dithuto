import Image from "next/image";
import Link from "next/link";
import { logoutAction } from "@/lib/actions";

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-mist">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/92 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/admin" className="flex items-center gap-3">
            <span className="relative h-11 w-11 overflow-hidden rounded-full bg-white">
              <Image src="/brand/dithuto-logo.jpg" alt="Dithuto crest" fill sizes="44px" className="object-contain" />
            </span>
            <span>
              <span className="block text-sm font-bold uppercase tracking-[0.16em] text-navy-950">Dithuto Admin</span>
              <span className="block text-xs text-slate-500">Website management</span>
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="hidden text-sm font-semibold text-royal hover:text-navy-950 sm:inline">View site</Link>
            <form action={logoutAction}>
              <button className="rounded-sm bg-navy-950 px-4 py-2 text-sm font-bold text-white hover:bg-royal">Logout</button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-8 md:py-12">{children}</main>
    </div>
  );
}
