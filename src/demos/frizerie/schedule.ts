export type Service = {
  id: string;
  name: string;
  minutes: number;
  price: number;
};

export type Barber = { id: string; name: string; note: string };

export type Booking = {
  id: string;
  date: string;
  barberId: string;
  serviceId: string;
  start: number;
  name: string;
  phone: string;
  sample?: boolean;
};

export type Day = { key: string; date: Date; closed: boolean };

export const services: Service[] = [
  { id: "tuns", name: "Tuns", minutes: 30, price: 200 },
  { id: "barba", name: "Barbă", minutes: 30, price: 150 },
  { id: "tuns-barba", name: "Tuns și barbă", minutes: 60, price: 320 },
  { id: "copii", name: "Tuns copii", minutes: 30, price: 150 },
];

export const barbers: Barber[] = [
  { id: "andrei", name: "Andrei", note: "Tunsori clasice" },
  { id: "victor", name: "Victor", note: "Fade și contur" },
  { id: "dan", name: "Dan", note: "Barbă și brici" },
];

export const OPENS = 10 * 60;
export const CLOSES = 19 * 60;
export const STEP = 30;

const DAYS_AHEAD = 14;
const CLOSED_WEEKDAYS = [0, 1];
const sampleNames = ["Ion", "Mihai", "Sergiu", "Radu", "Vlad", "Pavel"];

export function findService(id: string) {
  return services.find((service) => service.id === id);
}

export function findBarber(id: string) {
  return barbers.find((barber) => barber.id === id);
}

export function formatTime(minutes: number) {
  const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
  return `${hours}:${String(minutes % 60).padStart(2, "0")}`;
}

export function dateKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${String(date.getDate()).padStart(2, "0")}`;
}

export function upcomingDays(now: Date): Day[] {
  return Array.from({ length: DAYS_AHEAD }, (_, offset) => {
    const date = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + offset,
    );
    return {
      key: dateKey(date),
      date,
      closed:
        CLOSED_WEEKDAYS.includes(date.getDay()) ||
        (offset === 0 && minutesOf(now) >= CLOSES - STEP),
    };
  });
}

export function formatLongDate(key: string) {
  return new Intl.DateTimeFormat("ro-RO", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(`${key}T12:00:00`));
}

function minutesOf(date: Date) {
  return date.getHours() * 60 + date.getMinutes();
}

function randomFrom(seed: string) {
  let state = 2166136261;
  for (const char of seed) {
    state = Math.imul(state ^ char.charCodeAt(0), 16777619);
  }
  return () => {
    state = Math.imul(state ^ (state >>> 15), 2246822519) + 1013904223;
    return ((state ^ (state >>> 13)) >>> 0) / 4294967296;
  };
}

export function sampleBookings(date: string, barberId: string): Booking[] {
  const random = randomFrom(`${date}-${barberId}`);
  const bookings: Booking[] = [];
  let start = OPENS;

  while (start < CLOSES) {
    const service = services[Math.floor(random() * services.length)];
    const name = sampleNames[Math.floor(random() * sampleNames.length)];
    const fits = start + service.minutes <= CLOSES;
    if (random() < 0.42 && fits) {
      bookings.push({
        id: `sample-${date}-${barberId}-${start}`,
        date,
        barberId,
        serviceId: service.id,
        start,
        name,
        phone: "",
        sample: true,
      });
      start += service.minutes;
    } else {
      start += STEP;
    }
  }
  return bookings;
}

export function bookingsFor(
  date: string,
  barberId: string,
  saved: Booking[],
): Booking[] {
  return [
    ...sampleBookings(date, barberId),
    ...saved.filter(
      (booking) => booking.date === date && booking.barberId === barberId,
    ),
  ].sort((a, b) => a.start - b.start);
}

export function slotsFor(
  date: string,
  barberId: string,
  minutes: number,
  saved: Booking[],
  now: Date,
) {
  const taken = bookingsFor(date, barberId, saved);
  const earliest = date === dateKey(now) ? minutesOf(now) + 1 : 0;
  const count = (CLOSES - OPENS) / STEP;

  return Array.from({ length: count }, (_, index) => {
    const start = OPENS + index * STEP;
    const end = start + minutes;
    const overlaps = taken.some((booking) => {
      const length = findService(booking.serviceId)?.minutes ?? STEP;
      return start < booking.start + length && end > booking.start;
    });
    return { start, free: start >= earliest && end <= CLOSES && !overlaps };
  });
}

export function isBookingList(value: unknown): value is Booking[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.date === "string" &&
        typeof item.start === "number" &&
        typeof item.name === "string" &&
        typeof item.phone === "string" &&
        Boolean(findService(item.serviceId)) &&
        Boolean(findBarber(item.barberId)),
    )
  );
}
