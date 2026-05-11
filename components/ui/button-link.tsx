import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "light" | "outline";
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", className }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-3 rounded-sm px-6 text-sm font-bold uppercase tracking-[0.18em] transition duration-300 focus:outline-none focus:ring-2 focus:ring-skybrand focus:ring-offset-2",
        variant === "primary" && "bg-navy-950 text-white hover:bg-royal",
        variant === "light" && "bg-white text-navy-950 hover:bg-skybrand hover:text-white",
        variant === "outline" &&
          "border border-white/40 bg-white/5 text-white backdrop-blur hover:border-skybrand hover:bg-skybrand",
        className
      )}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}
