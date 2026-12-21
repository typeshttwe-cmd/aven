"use client";

import { useEffect, useRef, useState } from "react";
import { isMoldovanPhone } from "@/lib/validation";
import { bookingStore } from "./booking-store";
import { DayPicker } from "./day-picker";
import {
  barbers,
  findBarber,
  findService,
  formatLongDate,
  formatTime,
  services,
  slotsFor,
  type Booking,
  type Day,
} from "./schedule";

type BookingFormProps = {
  days: Day[];
  now: Date;
  onOpenAgenda: (date: string) => void;
  onStartOver: () => void;
};

type Errors = { start?: string; name?: string; phone?: string };

const inputClass =
  "mt-2 block w-full border-2 border-[#121c33] bg-white px-4 py-3 text-base aria-invalid:border-[#b3221a]";

export function BookingForm({
  days,
  now,
  onOpenAgenda,
  onStartOver,
}: BookingFormProps) {
  const saved = bookingStore.useStore();
  const [serviceId, setServiceId] = useState(services[0].id);
  const [barberId, setBarberId] = useState(barbers[0].id);
  const [date, setDate] = useState(
    () => days.find((day) => !day.closed)?.key ?? days[0].key,
  );
  const [chosenStart, setChosenStart] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [confirmed, setConfirmed] = useState<Booking | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const confirmationRef = useRef<HTMLHeadingElement>(null);

  const service = findService(serviceId) ?? services[0];
  const slots = slotsFor(date, barberId, service.minutes, saved, now);
  const start = slots.some((slot) => slot.free && slot.start === chosenStart)
    ? chosenStart
    : null;

  useEffect(() => {
    if (confirmed) confirmationRef.current?.focus();
  }, [confirmed]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const current = bookingStore.read();
    const stillFree = slotsFor(
      date,
      barberId,
      service.minutes,
      current,
      new Date(),
    ).some((slot) => slot.free && slot.start === start);

    const next: Errors = {};
    if (start === null) next.start = "Alege o oră liberă.";
    else if (!stillFree) next.start = "Ora nu mai este liberă. Alege alta.";
    if (!name.trim()) next.name = "Scrie numele pentru programare.";
    if (!phone.trim()) next.phone = "Scrie un număr de telefon.";
    else if (!isMoldovanPhone(phone)) {
      next.phone = "Numărul nu pare complet. Exemplu: 069 123 456.";
    }
    setErrors(next);

    if (next.start || next.name || next.phone || start === null) {
      const target = next.start ? "start" : next.name ? "name" : "phone";
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${target}"]:not(:disabled)`)
        ?.focus();
      return;
    }

    const booking: Booking = {
      id: `${date}-${barberId}-${start}`,
      date,
      barberId,
      serviceId,
      start,
      name: name.trim(),
      phone: phone.trim(),
    };
    bookingStore.write([...current, booking]);
    setConfirmed(booking);
  }

  function startOver() {
    setConfirmed(null);
    setChosenStart(null);
    setErrors({});
    onStartOver();
  }

  if (confirmed) {
    return (
      <div className="bg-white p-6 sm:p-10">
        <h3
          ref={confirmationRef}
          tabIndex={-1}
          className="barber-title text-4xl outline-none sm:text-5xl"
        >
          Programare salvată în demo
        </h3>
        <p className="mt-4 max-w-xl text-lg">
          {findService(confirmed.serviceId)?.name} la{" "}
          {findBarber(confirmed.barberId)?.name},{" "}
          {formatLongDate(confirmed.date)}, ora {formatTime(confirmed.start)}.
        </p>
        <p className="mt-2 max-w-xl">
          Este o demonstrație: programarea există doar în browserul tău și nu
          s-a trimis niciun mesaj.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            className="barber-button"
            onClick={() => onOpenAgenda(confirmed.date)}
          >
            Vezi-o în agenda proprietarului
          </button>
          <button
            type="button"
            className="barber-button-outline"
            onClick={startOver}
          >
            Fă altă programare
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={submit}
      className="grid gap-10 lg:grid-cols-[1fr_21rem] lg:gap-14"
    >
      <div className="min-w-0 space-y-10">
        <fieldset>
          <legend className="barber-title text-2xl">Serviciul</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {services.map((item) => (
              <label
                key={item.id}
                className="barber-option relative flex items-baseline justify-between gap-4 px-4 py-3"
              >
                <input
                  type="radio"
                  name="service"
                  value={item.id}
                  checked={serviceId === item.id}
                  onChange={() => setServiceId(item.id)}
                  className="absolute inset-0 opacity-0"
                />
                <span className="font-semibold">{item.name}</span>
                <span className="whitespace-nowrap">
                  {item.minutes} min, {item.price} lei
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="barber-title text-2xl">Frizerul</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {barbers.map((item) => (
              <label key={item.id} className="barber-option relative px-4 py-3">
                <input
                  type="radio"
                  name="barber"
                  value={item.id}
                  checked={barberId === item.id}
                  onChange={() => setBarberId(item.id)}
                  className="absolute inset-0 opacity-0"
                />
                <span className="block font-semibold">{item.name}</span>
                <span className="block text-sm">{item.note}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <DayPicker
          name="date"
          legend="Ziua"
          days={days}
          value={date}
          onChange={setDate}
        />

        <fieldset aria-describedby={errors.start ? "start-error" : undefined}>
          <legend className="barber-title text-2xl">Ora</legend>
          {slots.some((slot) => slot.free) ? (
            <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
              {slots.map((slot) => (
                <label
                  key={slot.start}
                  className="barber-option relative px-1 py-3 text-center font-semibold tabular-nums"
                >
                  <input
                    type="radio"
                    name="start"
                    value={slot.start}
                    checked={start === slot.start}
                    disabled={!slot.free}
                    onChange={() => {
                      setChosenStart(slot.start);
                      setErrors({ ...errors, start: undefined });
                    }}
                    className="absolute inset-0 opacity-0"
                  />
                  {formatTime(slot.start)}
                </label>
              ))}
            </div>
          ) : (
            <p className="mt-3">
              Nu mai sunt ore libere pentru acest serviciu. Alege altă zi sau
              alt frizer.
            </p>
          )}
          {errors.start && (
            <p id="start-error" className="mt-3 font-semibold text-[#b3221a]">
              {errors.start}
            </p>
          )}
        </fieldset>
      </div>

      <div className="bg-white p-6 lg:sticky lg:top-6 lg:self-start">
        <h3 className="barber-title text-3xl">Programarea ta</h3>
        <p className="mt-3 min-h-20" aria-live="polite">
          <span className="font-semibold">{service.name}</span> la{" "}
          {findBarber(barberId)?.name}
          <br />
          {formatLongDate(date)}
          {start === null
            ? ", alege ora"
            : `, ${formatTime(start)}–${formatTime(start + service.minutes)}`}
          <br />
          {service.price} lei, plata la frizerie
        </p>
        <div className="mt-5">
          <label htmlFor="booking-name" className="font-semibold">
            Nume
          </label>
          <input
            id="booking-name"
            name="name"
            type="text"
            autoComplete="given-name"
            maxLength={60}
            required
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setErrors({ ...errors, name: undefined });
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClass}
          />
          {errors.name && (
            <p id="name-error" className="mt-2 font-semibold text-[#b3221a]">
              {errors.name}
            </p>
          )}
        </div>
        <div className="mt-5">
          <label htmlFor="booking-phone" className="font-semibold">
            Telefon
          </label>
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={24}
            required
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value);
              setErrors({ ...errors, phone: undefined });
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={
              errors.phone ? "phone-hint phone-error" : "phone-hint"
            }
            className={inputClass}
          />
          <p id="phone-hint" className="mt-2 text-sm">
            Poți scrie un număr inventat, de exemplu 069 000 000.
          </p>
          {errors.phone && (
            <p id="phone-error" className="mt-2 font-semibold text-[#b3221a]">
              {errors.phone}
            </p>
          )}
        </div>
        <button type="submit" className="barber-button mt-6 w-full">
          Programează-mă
        </button>
      </div>
    </form>
  );
}
