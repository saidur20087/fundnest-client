export const formatDate = (v) =>
  v ? new Date(v).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) : "";

export const formatDateTime = (v) =>
  v ? new Date(v).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "";

export const initials = (name = "") =>
  name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("") || "U";

export const percent = (raised = 0, goal = 1) => Math.min(100, Math.round((raised / (goal || 1)) * 100));

export function daysLeft(deadline) {
  const ms = new Date(deadline).getTime() - Date.now();
  return Math.max(0, Math.ceil(ms / 86400000));
}

export const safePath = (p, fallback = "/dashboard") =>
  typeof p === "string" && p.startsWith("/") && !p.startsWith("//") ? p : fallback;

export const loginUrl = (to) => `/auth/login?redirect=${encodeURIComponent(to)}`;

export function hueFrom(str = "") {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 360;
  return h;
}
