"use client";

import { useRef, useState } from "react";
import { countLabel } from "@/lib/plural";
import { bookingStore } from "./booking-store";
import { DayPicker } from "./day-picker";
import {
  barbers,
  bookingsFor,
  CLOSES,
  findService,
  formatLongDate,
  formatTime,
  OPENS,
  STEP,
  type Booking,
  type Day,
} from "./schedule";

type OwnerAgendaProps = {
  days: Day[];
  date: string;
  onDateChange: (date: string) => void;
};

const SLOT_REM = 3.75;
const hours = Array.from(
  { length: (CLOSES - OPENS) / 60 },
  (_, index) => OPENS + index * 60,
);

function offset(minutes: number) {
  return `${(minutes / STEP) * SLOT_REM}rem`;
}

export function OwnerAgenda({ days, date, onDateChange }: OwnerAgendaProps) {
  const saved = bookingStore.useStore();
  const [message, setMessage] = useState("");
  const messageRef = useRef<HTMLParagraphElement>(null);
  const columns = barbers.map((barber) => ({
    barber,
    bookings: bookingsFor(date, barber.id, saved),
  }));
  const total = columns.reduce((sum, item) => sum + item.bookings.length, 0);

  function cancel(booking: Booking) {
    bookingStore.write(
      bookingStore.read().filter((item) => item.id !== booking.id),
    );
    setMessage(
      `Programarea pentru ${booking.name} de la ${formatTime(booking.start)} a fost anulată. Ora este din nou liberă.`,
    );
    messageRef.current?.focus();
  }

  return (
    <div>
      <p className="mb-8 max-w-2xl">
        Așa vede proprietarul ziua. Programările cu fundal alb sunt date de
        exemplu, cele roșii sunt făcute de tine. Într-un proiect real, pagina
        este protejată cu parolă.
      </p>
      <DayPicker
        name="agenda-date"
        legend="Agenda pentru"
        days={days}
        value={date}
        onChange={(key) => {
          setMessage("");
          onDateChange(key);
        }}
      />
      <p className="mt-6 text-lg font-semibold">
        {formatLongDate(date)}: {countLabel(total, "programare", "programări")}
      </p>
      <p
        ref={messageRef}
        role="status"
        tabIndex={-1}
        className="min-h-7 outline-none"
      >
        {message}
      </p>
      <div
        role="region"
        aria-label="Agenda zilei pe frizeri"
        tabIndex={0}
        className="mt-3 overflow-x-auto"
      >
        <div className="grid min-w-[44rem] grid-cols-[3.5rem_repeat(3,minmax(0,1fr))] gap-x-2 p-1">
          <div aria-hidden="true" className="pt-12">
            {hours.map((hour) => (
              <div
                key={hour}
                className="text-sm tabular-nums"
                style={{ height: offset(60) }}
              >
                {formatTime(hour)}
              </div>
            ))}
          </div>
          {columns.map(({ barber, bookings }) => (
            <section key={barber.id} aria-label={barber.name}>
              <h3 className="barber-title h-12 text-2xl">{barber.name}</h3>
              <ul
                className="relative bg-[#c9d3da]"
                style={{
                  height: offset(CLOSES - OPENS),
                  backgroundImage:
                    "linear-gradient(#dce3e8 2px, transparent 2px)",
                  backgroundSize: `100% ${offset(60)}`,
                }}
              >
                {bookings.map((booking) => {
                  const service = findService(booking.serviceId);
                  return (
                    <li
                      key={booking.id}
                      className={`absolute inset-x-1 overflow-hidden px-3 py-1.5 text-sm leading-snug ${booking.sample ? "bg-white" : "bg-[#b3221a] text-white"}`}
                      style={{
                        top: `calc(${offset(booking.start - OPENS)} + 2px)`,
                        height: `calc(${offset(service?.minutes ?? STEP)} - 3px)`,
                      }}
                    >
                      <p className="truncate font-semibold">
                        {formatTime(booking.start)} {booking.name}
                      </p>
                      <div className="flex justify-between gap-2">
                        <span className="truncate">{service?.name}</span>
                        {!booking.sample && (
                          <button
                            type="button"
                            onClick={() => cancel(booking)}
                            className="-my-0.5 min-h-7 shrink-0 font-semibold underline underline-offset-2 focus-visible:outline-white focus-visible:-outline-offset-2"
                          >
                            Anulează
                            <span className="sr-only">
                              {" "}
                              programarea pentru {booking.name}
                            </span>
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
