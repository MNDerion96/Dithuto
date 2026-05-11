import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const image = (id: string, params = "auto=format&fit=crop&w=1600&q=85") =>
  `https://images.unsplash.com/${id}?${params}`;
