import { cookies } from "next/headers";

const cookieName = "dithuto_admin";
const sessionValue = "authenticated";

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "DithutoAdmin2026!";
}

export function isAdminAuthenticated() {
  return cookies().get(cookieName)?.value === sessionValue;
}

export function setAdminSession() {
  cookies().set(cookieName, sessionValue, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 8,
    path: "/"
  });
}

export function clearAdminSession() {
  cookies().delete(cookieName);
}
