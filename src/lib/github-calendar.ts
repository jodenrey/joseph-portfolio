import snapshot from "@/config/github-calendar.json";

export type CalendarDay = {
  date: string;
  count: number;
  level: number;
};

const dayMs = 86400000;

// GitHub returns rows by weekday. Match the tooltip to its cell before sorting
// into calendar order. Never put upstream markup into the portfolio.
export function parseCalendar(html: string): CalendarDay[] | null {
  const counts = new Map<string, number>();
  for (const [, attrs, amount] of html.matchAll(
    /<tool-tip\b([^>]*)>\s*(No|[\d,]+) contributions?\b/gi,
  )) {
    const id = attrs.match(/\bfor="([^"]+)"/)?.[1];
    if (id)
      counts.set(id, amount === "No" ? 0 : Number(amount.replaceAll(",", "")));
  }

  const days: CalendarDay[] = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const date = cell.match(/\bdata-date="(\d{4}-\d\d-\d\d)"/)?.[1];
    const level = cell.match(/\bdata-level="([0-4])"/)?.[1];
    const id = cell.match(/\bid="([^"]+)"/)?.[1];
    const count = id && counts.get(id);
    if (
      !date ||
      !level ||
      typeof count !== "number" ||
      !Number.isSafeInteger(count)
    )
      return null;
    days.push({ date, count, level: Number(level) });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 364 || days.length > 372) return null;
  const first = Date.parse(days[0].date);
  if (
    new Date(first).getUTCDay() !== 0 ||
    days.some((day, i) => Date.parse(day.date) !== first + dayMs * i)
  )
    return null;

  const total = html.match(
    /id="js-contribution-activity-description"[^>]*>\s*([\d,]+)/,
  )?.[1];
  if (
    total &&
    Number(total.replaceAll(",", "")) !==
      days.reduce((sum, d) => sum + d.count, 0)
  )
    return null;
  return days;
}

export async function getGitHubCalendar(
  handle: string,
): Promise<CalendarDay[]> {
  try {
    const response = await fetch(
      `https://github.com/users/${encodeURIComponent(handle)}/contributions`,
      {
        headers: { "Accept-Language": "en-US" },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3500),
      },
    );
    if (response.ok) {
      const days = parseCalendar(await response.text());
      if (days) return days;
    }
  } catch {
    // Keep the last verified, dated calendar visible during a network outage.
  }

  if (snapshot.handle !== handle) return [];
  return snapshot.counts.map((count, index) => ({
    date: new Date(Date.parse(snapshot.start) + index * dayMs)
      .toISOString()
      .slice(0, 10),
    count,
    level: Number(snapshot.levels[index]),
  }));
}
