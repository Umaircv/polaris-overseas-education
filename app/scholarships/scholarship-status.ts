import type { Scholarship, ScholarshipStatus } from "./scholarship-data";

const DAY = 86_400_000;
const CLOSING_SOON_DAYS = 30;

/** Today's date in Pakistan as YYYY-MM-DD. */
export function pakistanToday(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

export function daysUntil(iso: string, today: string) {
  return Math.round((Date.parse(iso) - Date.parse(today)) / DAY);
}

/** Status for a given day. Dated records update themselves; undated ones keep the status written in the data. */
export function statusOn(item: Scholarship, today: string): ScholarshipStatus {
  if (item.status === "Closed" || !item.deadlineISO) return item.status;
  if (item.deadlineISO < today) return "Closed";
  if (item.opensISO && item.opensISO > today) return "Coming soon";
  return daysUntil(item.deadlineISO, today) <= CLOSING_SOON_DAYS ? "Closing soon" : "Open";
}

/** Next dated deadlines that Pakistani students can apply for. */
export function upcomingDeadlines(items: Scholarship[], today: string, limit: number) {
  return items
    .filter((item) => item.deadlineISO && !item.notOpenToPakistan && statusOn(item, today) !== "Closed")
    .sort((a, b) => a.deadlineISO!.localeCompare(b.deadlineISO!))
    .slice(0, limit);
}
