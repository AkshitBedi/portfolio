import { cacheLife } from "next/cache";
import { portfolioData } from "@/data/portfolio";

interface LeetCodeCalendarResponse {
  data?: {
    matchedUser?: {
      userCalendar?: {
        streak: number;
        totalActiveDays: number;
        submissionCalendar: string;
      } | null;
    } | null;
  };
}

interface CalendarData {
  totalSubmissions: number;
  totalActiveDays: number;
  streak: number;
  weeks: WeekColumn[];
  isFallback: boolean;
}

const FALLBACK_STATS = {
  totalSubmissions: 49,
  totalActiveDays: 30,
  streak: 9,
};

const QUERY = `
  query userProfileCalendar($username: String!) {
    matchedUser(username: $username) {
      userCalendar {
        streak
        totalActiveDays
        submissionCalendar
      }
    }
  }
`;

async function getCachedAnchorMs(): Promise<number> {
  "use cache";
  cacheLife("hours");
  return Date.now();
}

async function fetchLeetCodeCalendar(username: string): Promise<CalendarData> {
  const anchorMs = await getCachedAnchorMs();
  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "akshit-bedi-portfolio",
      },
      body: JSON.stringify({
        query: QUERY,
        variables: { username },
      }),
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return {
        ...FALLBACK_STATS,
        weeks: buildRollingYearGrid({}, anchorMs),
        isFallback: true,
      };
    }

    const json = (await response.json()) as LeetCodeCalendarResponse;
    const calendar = json.data?.matchedUser?.userCalendar;

    if (!calendar || !calendar.submissionCalendar) {
      return {
        ...FALLBACK_STATS,
        weeks: buildRollingYearGrid({}, anchorMs),
        isFallback: true,
      };
    }

    const rawMap = JSON.parse(calendar.submissionCalendar) as Record<
      string,
      number
    >;

    const countsByDate: Record<string, number> = {};
    let totalSubmissions = 0;

    for (const [epochSecStr, count] of Object.entries(rawMap)) {
      const epochSec = Number(epochSecStr);
      if (!Number.isFinite(epochSec) || typeof count !== "number") continue;
      const isoDate = new Date(epochSec * 1000).toISOString().slice(0, 10);
      countsByDate[isoDate] = (countsByDate[isoDate] ?? 0) + count;
      totalSubmissions += count;
    }

    return {
      totalSubmissions,
      totalActiveDays: calendar.totalActiveDays,
      streak: calendar.streak,
      weeks: buildRollingYearGrid(countsByDate, anchorMs),
      isFallback: false,
    };
  } catch {
    return {
      ...FALLBACK_STATS,
      weeks: buildRollingYearGrid({}, anchorMs),
      isFallback: true,
    };
  }
}

interface DayCell {
  iso: string;
  label: string;
  count: number;
  inWindow: boolean;
}

interface WeekColumn {
  days: DayCell[];
  monthLabel?: string;
}

function getCellColor(count: number, inWindow: boolean): string {
  if (!inWindow) return "transparent";
  if (count <= 0) return "#F3F4F6";
  if (count === 1) return "#BBF7D0";
  if (count <= 3) return "#4ADE80";
  if (count <= 6) return "#16A34A";
  return "#15803D";
}

function buildRollingYearGrid(
  countsByDate: Record<string, number>,
  anchorMs: number
): WeekColumn[] {
  const endUtc = new Date(anchorMs);
  endUtc.setUTCHours(0, 0, 0, 0);

  // Rolling 365-day window ending today (UTC)
  const windowStart = new Date(endUtc);
  windowStart.setUTCDate(windowStart.getUTCDate() - 364);

  // Align grid start back to Sunday for clean 7-row columns
  const gridStart = new Date(windowStart);
  gridStart.setUTCDate(gridStart.getUTCDate() - gridStart.getUTCDay());

  const monthFormatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    timeZone: "UTC",
  });
  const dateFormatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  const weeks: WeekColumn[] = [];
  const cursor = new Date(gridStart);
  let prevMonthKey = "";

  while (cursor <= endUtc) {
    const days: DayCell[] = [];
    let monthLabel: string | undefined;

    for (let dayIdx = 0; dayIdx < 7; dayIdx++) {
      const inWindow = cursor >= windowStart && cursor <= endUtc;
      const iso = cursor.toISOString().slice(0, 10);
      const count = inWindow ? (countsByDate[iso] ?? 0) : 0;

      if (inWindow) {
        const monthKey = iso.slice(0, 7);
        if (monthKey !== prevMonthKey && (cursor.getUTCDate() <= 7 || weeks.length === 0)) {
          monthLabel = monthFormatter.format(cursor);
          prevMonthKey = monthKey;
        }
      }

      days.push({
        iso,
        label: dateFormatter.format(cursor),
        count,
        inWindow,
      });

      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }

    weeks.push({ days, monthLabel });
  }

  return weeks;
}

export function LeetCodeHeatmapSkeleton() {
  return (
    <div className="mt-6 rounded-lg border border-border bg-background p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
        <div className="h-4 w-56 rounded bg-border/70" />
        <div className="h-3.5 w-64 rounded bg-border/50" />
      </div>
      <div className="h-24 w-full rounded bg-surface" />
    </div>
  );
}

export async function LeetCodeHeatmap() {
  const handle = portfolioData.dsa.handle;
  const data = await fetchLeetCodeCalendar(handle);
  const { weeks } = data;

  return (
    <div className="mt-6 rounded-lg border border-border bg-background p-5">
      <div className="flex flex-col justify-between gap-2 border-b border-border pb-3.5 sm:flex-row sm:items-center">
        <p className="text-sm font-medium text-foreground">
          <span className="font-mono font-semibold">
            {data.totalSubmissions}
          </span>{" "}
          submissions in the past one year
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
          <span>
            Total active days:{" "}
            <strong className="font-semibold text-foreground">
              {data.totalActiveDays}
            </strong>
          </span>
          <span>
            All-time max streak:{" "}
            <strong className="font-semibold text-foreground">
              {data.streak}
            </strong>
          </span>
        </div>
      </div>

      {/* 12-month horizontal heatmap grid */}
      <div className="mt-4 overflow-x-auto pb-1">
        <div className="inline-flex min-w-max flex-col gap-1.5">
          <div className="flex gap-[3px]">
            {weeks.map((week, weekIdx) => (
              <div
                key={`w-${weekIdx}`}
                className="flex flex-col gap-[3px]"
              >
                {week.days.map((day) => (
                  <div
                    key={day.iso}
                    title={
                      day.inWindow
                        ? `${day.label}: ${day.count} ${
                            day.count === 1 ? "submission" : "submissions"
                          }`
                        : undefined
                    }
                    aria-label={
                      day.inWindow
                        ? `${day.label}: ${day.count} submissions`
                        : undefined
                    }
                    className="h-[11px] w-[11px] rounded-[2px]"
                    style={{
                      backgroundColor: getCellColor(day.count, day.inWindow),
                    }}
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Month labels row */}
          <div className="flex gap-[3px]">
            {weeks.map((week, weekIdx) => (
              <div
                key={`m-${weekIdx}`}
                className="w-[11px] overflow-visible font-mono text-[10px] leading-none text-subtle"
              >
                {week.monthLabel ?? ""}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend & fallback status */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-[11px] text-subtle">
        <span>
          {data.isFallback
            ? "Verified snapshot metrics (live LeetCode calendar unavailable)"
            : `Live activity · leetcode.com/u/${handle}`}
        </span>

        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {["#F3F4F6", "#BBF7D0", "#4ADE80", "#16A34A", "#15803D"].map(
            (color) => (
              <span
                key={color}
                className="inline-block h-[10px] w-[10px] rounded-[2px] border border-black/5"
                style={{ backgroundColor: color }}
                aria-hidden="true"
              />
            )
          )}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
