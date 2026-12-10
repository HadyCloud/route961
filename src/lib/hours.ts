/**
 * Opening hours of Route 961 (Google Business profile, read 2026-12-10).
 * Minutes from midnight, Europe/Paris time. Index 0 = Sunday … 6 = Saturday.
 */
export const HOURS: [number, number][][] = [
  [[12 * 60, 15 * 60], [19 * 60, 22 * 60 + 30]], // dim
  [[19 * 60, 22 * 60 + 30]], // lun
  [[12 * 60, 15 * 60], [19 * 60, 23 * 60]], // mar
  [[12 * 60, 15 * 60], [19 * 60, 23 * 60]], // mer
  [[12 * 60, 15 * 60], [19 * 60, 23 * 60]], // jeu
  [[12 * 60, 15 * 60], [19 * 60, 23 * 60]], // ven
  [[12 * 60, 15 * 60], [19 * 60, 23 * 60]], // sam
];

/** Display order of the week, Monday first. */
export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];

export function fmtTime(min: number, lang: string): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (lang === "fr") return m ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
  return `${h}:${String(m).padStart(2, "0")}`;
}

export function fmtDay(day: number, lang: string): string {
  return HOURS[day].map(([a, b]) => `${fmtTime(a, lang)}–${fmtTime(b, lang)}`).join(" · ");
}

/** Consecutive days (Monday first) that share the same hours, e.g. Mar–Sam. */
export function hourGroups(): { days: number[]; hours: [number, number][] }[] {
  const groups: { days: number[]; hours: [number, number][] }[] = [];
  for (const d of WEEK_ORDER) {
    const last = groups[groups.length - 1];
    if (last && JSON.stringify(HOURS[last.days[0]]) === JSON.stringify(HOURS[d])) last.days.push(d);
    else groups.push({ days: [d], hours: HOURS[d] });
  }
  return groups;
}

/** Current day (0–6) and minute in Paris, whatever the visitor's own time zone. */
export function parisNow(date = new Date()): { day: number; min: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, min: Number(get("hour")) * 60 + Number(get("minute")) };
}

export type OpenState =
  | { open: true; until: number }
  | { open: false; nextDay: number; nextAt: number; daysAhead: number };

export function openState(now = parisNow()): OpenState {
  const today = HOURS[now.day];
  for (const [a, b] of today) {
    if (now.min >= a && now.min < b) return { open: true, until: b };
  }
  for (const [a] of today) {
    if (now.min < a) return { open: false, nextDay: now.day, nextAt: a, daysAhead: 0 };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (now.day + i) % 7;
    if (HOURS[d].length) return { open: false, nextDay: d, nextAt: HOURS[d][0][0], daysAhead: i };
  }
  return { open: false, nextDay: now.day, nextAt: 0, daysAhead: 7 };
}
