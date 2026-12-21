import type { Day } from "./schedule";

type DayPickerProps = {
  name: string;
  legend: string;
  days: Day[];
  value: string;
  onChange: (key: string) => void;
};

const weekday = new Intl.DateTimeFormat("ro-RO", { weekday: "short" });
const month = new Intl.DateTimeFormat("ro-RO", { month: "short" });

export function DayPicker({
  name,
  legend,
  days,
  value,
  onChange,
}: DayPickerProps) {
  return (
    <fieldset className="min-w-0">
      <legend className="barber-title text-2xl">{legend}</legend>
      <div className="mt-3 flex gap-2 overflow-x-auto p-1 pb-3">
        {days.map((day) => (
          <label
            key={day.key}
            className="barber-option relative w-18 shrink-0 px-2 py-2 text-center"
          >
            <input
              type="radio"
              name={name}
              value={day.key}
              checked={value === day.key}
              disabled={day.closed}
              onChange={() => onChange(day.key)}
              className="absolute inset-0 opacity-0"
            />
            <span className="block text-sm">{weekday.format(day.date)}</span>
            <span className="barber-title block text-3xl leading-none">
              {day.date.getDate()}
            </span>
            <span className="block text-sm">
              {day.closed ? "închis" : month.format(day.date)}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
