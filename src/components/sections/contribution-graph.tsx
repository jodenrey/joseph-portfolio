"use client";

import {
  memo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CalendarDay } from "@/lib/github-calendar";
import styles from "./github-activity.module.css";

const dateLabel = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});
const monthLabel = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});
const weekdays = ["", "Mon", "", "Wed", "", "Fri", ""];

function describe(day: CalendarDay) {
  const count = day.count.toLocaleString("en-US");
  return `${count} contribution${day.count === 1 ? "" : "s"} on ${dateLabel.format(new Date(day.date))}`;
}

type CalendarProps = { days: CalendarDay[] };

// The readout changes on every hover. Keep the calendar itself stable.
const Calendar = memo(function Calendar({
  days,
  select,
}: CalendarProps & { select: (day: CalendarDay | null) => void }) {
  const weeks = Math.ceil(days.length / 7);
  const viewport = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState(days.length - 1);
  const offsets: Record<string, number> = {
    ArrowLeft: -7,
    ArrowRight: 7,
    ArrowUp: -1,
    ArrowDown: 1,
  };

  function scrollByPage(direction: number) {
    const element = viewport.current;
    if (element)
      element.scrollBy({ left: direction * (element.clientWidth - 65) });
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const last = days.length - 1;
    const target =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? last
          : cursor + offsets[event.key];
    if (!Number.isInteger(target)) return;
    event.preventDefault();
    if (target < 0 || target > last) return;
    if (
      (event.key === "ArrowUp" && cursor % 7 === 0) ||
      (event.key === "ArrowDown" && cursor % 7 === 6)
    )
      return;
    event.currentTarget
      .querySelector<HTMLElement>(`[data-index="${target}"]`)
      ?.focus();
  }

  return (
    <>
      <div className={styles.scroll} ref={viewport}>
        <div
          className={styles.calendar}
          style={{ "--weeks": weeks } as CSSProperties}
        >
          <div className={styles.months} aria-hidden="true">
            {days.map(({ date }, i) => {
              if (i % 7 !== 0) return null;
              const sunday = new Date(date);
              // Start each label on the first Sunday, leaving space at the edges.
              if (i !== 0 && sunday.getUTCDate() > 7) return null;
              if ((i === 0 && sunday.getUTCDate() > 17) || i / 7 === weeks - 1)
                return null;
              return (
                <span key={date} style={{ gridColumn: i / 7 + 2 }}>
                  {monthLabel.format(sunday)}
                </span>
              );
            })}
          </div>
          <div
            role="grid"
            aria-label="Daily GitHub contributions"
            aria-readonly="true"
            onKeyDown={navigate}
            onPointerLeave={() => select(null)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget))
                select(null);
            }}
          >
            {weekdays.map((weekday, row) => (
              <div className={styles.week} role="row" key={row}>
                <span className={styles.label} aria-hidden="true">
                  {weekday}
                </span>
                {Array.from({ length: weeks }, (_, column) => {
                  const index = column * 7 + row;
                  const day = days[index];
                  if (!day) return null;
                  return (
                    <div
                      role="gridcell"
                      key={day.date}
                      tabIndex={cursor === index ? 0 : -1}
                      data-index={index}
                      data-level={day.level}
                      className={styles.cell}
                      aria-label={describe(day)}
                      onPointerEnter={() => select(day)}
                      onClick={(event) => {
                        event.currentTarget.focus();
                        select(day);
                      }}
                      onFocus={() => {
                        setCursor(index);
                        select(day);
                      }}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label="Show earlier contributions"
          onClick={() => scrollByPage(-1)}
        >
          <ChevronLeft size={16} />
        </button>
        <button
          type="button"
          aria-label="Show later contributions"
          onClick={() => scrollByPage(1)}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </>
  );
});

export function ContributionGraph({ days }: CalendarProps) {
  const [selected, select] = useState<CalendarDay | null>(null);
  const total = days
    .reduce((sum, day) => sum + day.count, 0)
    .toLocaleString("en-US");
  const start = dateLabel.format(new Date(days[0].date));
  const end = dateLabel.format(new Date(days[days.length - 1].date));
  return (
    <>
      <Calendar days={days} select={select} />
      <div className={styles.readout}>
        {selected ? (
          describe(selected)
        ) : (
          <>
            <strong>{total} contributions</strong>{" "}
            <span>
              {start} – {end}
            </span>
          </>
        )}
      </div>
      <div className={styles.legend} aria-hidden="true">
        Less
        {[0, 1, 2, 3, 4].map((level) => (
          <i key={level} data-level={level} />
        ))}
        More
      </div>
    </>
  );
}
