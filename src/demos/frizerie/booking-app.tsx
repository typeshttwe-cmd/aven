"use client";

import { useRef, useState } from "react";
import { useIsClient } from "@/lib/local-store";
import { BookingForm } from "./booking-form";
import { OwnerAgenda } from "./owner-agenda";
import { upcomingDays } from "./schedule";

type View = "client" | "agenda";

const views: { id: View; label: string }[] = [
  { id: "client", label: "Ca un client" },
  { id: "agenda", label: "Ca proprietar" },
];

function BookingWorkspace() {
  const [now] = useState(() => new Date());
  const [days] = useState(() => upcomingDays(now));
  const [view, setView] = useState<View>("client");
  const [agendaDate, setAgendaDate] = useState(
    () => days.find((day) => !day.closed)?.key ?? days[0].key,
  );
  const viewsRef = useRef<HTMLDivElement>(null);

  function focusView(id: View) {
    viewsRef.current
      ?.querySelector<HTMLElement>(`[data-view="${id}"]`)
      ?.focus();
  }

  return (
    <div>
      <div
        ref={viewsRef}
        role="group"
        aria-label="Alege perspectiva"
        className="mb-10 inline-flex border-2 border-[#121c33]"
      >
        {views.map((item) => (
          <button
            key={item.id}
            type="button"
            data-view={item.id}
            aria-pressed={view === item.id}
            onClick={() => setView(item.id)}
            className="min-h-12 px-5 font-semibold transition-colors aria-pressed:bg-[#121c33] aria-pressed:text-white"
          >
            {item.label}
          </button>
        ))}
      </div>
      {view === "client" ? (
        <BookingForm
          days={days}
          now={now}
          onStartOver={() => focusView("client")}
          onOpenAgenda={(date) => {
            setAgendaDate(date);
            setView("agenda");
            focusView("agenda");
          }}
        />
      ) : (
        <OwnerAgenda
          days={days}
          date={agendaDate}
          onDateChange={setAgendaDate}
        />
      )}
    </div>
  );
}

export function BookingApp() {
  const isClient = useIsClient();

  if (!isClient) {
    return (
      <p className="min-h-[60rem]">
        Se încarcă programările. Ai nevoie de JavaScript activat.
      </p>
    );
  }
  return <BookingWorkspace />;
}
