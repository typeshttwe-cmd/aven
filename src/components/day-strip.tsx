"use client";

import { useState } from "react";
import type { Dictionary } from "@/content";

const OPENS = 10;
const CLOSES = 19;
const HOURS = Array.from({ length: 24 }, (_, hour) => hour);

function formatHour(hour: number) {
  return `${String(hour).padStart(2, "0")}:00`;
}

function momentAt(hour: number): keyof Dictionary["home"]["day"]["moments"] {
  if (hour < 6) return "night";
  if (hour < OPENS) return "morning";
  if (hour < CLOSES) return "open";
  return "evening";
}

export function DayStrip({ content }: { content: Dictionary["home"]["day"] }) {
  const [hour, setHour] = useState(21);
  const isOpen = hour >= OPENS && hour < CLOSES;
  const stateText = isOpen ? content.openText : content.closedText;

  return (
    <div>
      <div className="mb-8 grid gap-x-8 gap-y-2 md:grid-cols-[auto_1fr] md:items-end">
        <p className="display text-5xl tabular-nums sm:text-6xl">
          {formatHour(hour)}
        </p>
        <div className="min-h-20 md:min-h-0">
          <p className={isOpen ? "text-mist" : "text-accent"}>{stateText}</p>
          <p className="mt-1 max-w-2xl text-lg">
            {content.moments[momentAt(hour)]}
          </p>
        </div>
      </div>
      <div className="@container relative h-28 focus-within:outline-2 focus-within:outline-offset-8 focus-within:outline-accent sm:h-36">
        <div className="flex h-full items-end" aria-hidden="true">
          {HOURS.map((item) => {
            const open = item >= OPENS && item < CLOSES;
            return (
              <div
                key={item}
                className={`flex-1 px-px transition-[height] duration-200 sm:px-0.5 ${item === hour ? "h-full" : "h-3/5"}`}
              >
                <div
                  className={`day-bar h-full origin-bottom ${open ? "bg-grey" : "bg-accent"} ${item === hour ? "" : "opacity-80"}`}
                  style={{ "--hour": item } as React.CSSProperties}
                />
              </div>
            );
          })}
        </div>
        <input
          type="range"
          min={0}
          max={23}
          step={1}
          value={hour}
          onChange={(event) => setHour(Number(event.target.value))}
          aria-label={content.label}
          aria-valuetext={`${formatHour(hour)}, ${stateText}`}
          className="day-range"
        />
      </div>
      <div
        className="relative mt-3 h-12 text-sm text-mist sm:h-6"
        aria-hidden="true"
      >
        <span className="absolute left-0">00:00</span>
        <span className="absolute" style={{ left: `${(OPENS / 24) * 100}%` }}>
          <span className="block sm:inline">{content.opens} </span>10:00
        </span>
        <span className="absolute" style={{ left: `${(CLOSES / 24) * 100}%` }}>
          <span className="block sm:inline">{content.closes} </span>19:00
        </span>
      </div>
      <p className="mt-4 text-sm text-mist">{content.caption}</p>
    </div>
  );
}
