const DEFAULT_TIMEZONE = "Asia/Karachi";

export const BLOG_TIMEZONES = [
  "Asia/Karachi",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "UTC",
] as const;

export const BLOG_TIMEZONE_LABELS: Record<(typeof BLOG_TIMEZONES)[number], string> = {
  "Asia/Karachi": "Pakistan (Asia/Karachi)",
  "America/New_York": "Eastern (America/New_York)",
  "America/Chicago": "Central (America/Chicago)",
  "America/Denver": "Mountain (America/Denver)",
  "America/Los_Angeles": "Pacific (America/Los_Angeles)",
  UTC: "UTC",
};

export function getDefaultTimezone(): string {
  return DEFAULT_TIMEZONE;
}

/**
 * Combine a calendar date (YYYY-MM-DD), time (HH:mm), and IANA timezone into UTC ISO.
 */
export function zonedDateTimeToUtcIso(
  date: string,
  time: string,
  timeZone: string,
): string {
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);

  if (
    !year ||
    !month ||
    !day ||
    Number.isNaN(hour) ||
    Number.isNaN(minute)
  ) {
    throw new Error("Invalid date or time");
  }

  // Iterate to find the UTC instant that formats to the desired local wall time.
  let guess = Date.UTC(year, month - 1, day, hour, minute, 0);
  for (let i = 0; i < 3; i += 1) {
    const parts = getZonedParts(new Date(guess), timeZone);
    const asUtc = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second,
    );
    const desired = Date.UTC(year, month - 1, day, hour, minute, 0);
    const diff = desired - asUtc;
    guess += diff;
    if (diff === 0) break;
  }

  return new Date(guess).toISOString();
}

export function formatDisplayDate(
  isoUtc: string,
  timeZone = DEFAULT_TIMEZONE,
): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(isoUtc));
}

/** Calendar date (YYYY-MM-DD) for an instant in the given IANA timezone. */
export function calendarDateInTimeZone(
  isoOrDate: string | Date,
  timeZone = DEFAULT_TIMEZONE,
): string {
  const date = typeof isoOrDate === "string" ? new Date(isoOrDate) : isoOrDate;
  if (Number.isNaN(date.getTime())) {
    throw new Error("Invalid datetime");
  }
  const parts = getZonedParts(date, timeZone);
  const month = String(parts.month).padStart(2, "0");
  const day = String(parts.day).padStart(2, "0");
  return `${parts.year}-${month}-${day}`;
}

/**
 * A post is due when its scheduled instant has arrived (date + time in UTC).
 * Used by daily Cron and by dashboard/schedule auto-publish of overdue posts.
 */
export function isScheduledDue(
  scheduledAt: string,
  now: Date = new Date(),
): boolean {
  const at = Date.parse(scheduledAt);
  if (Number.isNaN(at)) return false;
  return at <= now.getTime();
}

/** @deprecated Prefer isScheduledDue — kept for calendar-date comparisons in validation. */
export function isScheduledDateDue(
  scheduledAt: string,
  timeZone = DEFAULT_TIMEZONE,
  now: Date = new Date(),
): boolean {
  if (Number.isNaN(Date.parse(scheduledAt))) return false;
  const scheduledDate = calendarDateInTimeZone(scheduledAt, timeZone);
  const today = calendarDateInTimeZone(now, timeZone);
  return scheduledDate <= today;
}

function getZonedParts(date: Date, timeZone: string) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== "literal") map[part.type] = part.value;
  }
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    hour: Number(map.hour),
    minute: Number(map.minute),
    second: Number(map.second),
  };
}
