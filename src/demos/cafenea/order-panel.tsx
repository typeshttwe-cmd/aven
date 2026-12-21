"use client";

import { useEffect, useRef, useState } from "react";
import { useIsClient } from "@/lib/local-store";
import { countLabel } from "@/lib/plural";
import { cartStore, setQuantity } from "./cart-store";
import { cartLines, cartSummary, pickupTimes } from "./menu";
import { Quantity } from "./quantity";

type Order = {
  name: string;
  day: string;
  time: string;
  count: number;
  total: number;
};

const fieldClass =
  "mt-2 block min-h-12 w-full rounded-xl border-2 border-[#2a1711] bg-white px-4 text-base aria-invalid:border-[#a8231a]";
const buttonClass =
  "min-h-13 w-full rounded-full bg-[#2a1711] px-6 text-lg font-semibold text-white transition-colors hover:bg-[#5a2f1f]";

type OrderFormProps = {
  onOrder: (order: Order) => void;
  onLineRemoved: () => void;
};

function OrderForm({ onOrder, onLineRemoved }: OrderFormProps) {
  const cart = cartStore.useStore();
  const [pickup, setPickup] = useState(() => pickupTimes(new Date()));
  const [time, setTime] = useState(pickup.times[0]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [timeNotice, setTimeNotice] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLSelectElement>(null);
  const lines = cartLines(cart);
  const { count, total } = cartSummary(cart);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      setError("Scrie numele pe care să-l strigăm la bar.");
      nameRef.current?.focus();
      return;
    }
    const current = pickupTimes(new Date());
    if (current.day !== pickup.day || !current.times.includes(time)) {
      setPickup(current);
      setTime(current.times[0]);
      setTimeNotice("Ora aleasă a trecut. Verifică noua oră și trimite din nou.");
      timeRef.current?.focus();
      return;
    }
    onOrder({ name: name.trim(), day: pickup.day, time, count, total });
    cartStore.write({});
  }

  if (lines.length === 0) {
    return (
      <p className="mt-4 text-lg">
        Coșul e gol. Adaugă ceva din meniu și alege când treci să ridici.
      </p>
    );
  }

  return (
    <form noValidate onSubmit={submit}>
      <ul className="mt-4">
        {lines.map(({ product, quantity }) => (
          <li
            key={product.id}
            className="flex items-center justify-between gap-3 border-b-2 border-[#2a1711]/20 py-3"
          >
            <div>
              <p className="font-semibold">{product.name}</p>
              <p className="tabular-nums">{product.price * quantity} lei</p>
            </div>
            <Quantity
              name={product.name}
              value={quantity}
              onChange={(value) => {
                setQuantity(product.id, value);
                if (value === 0) onLineRemoved();
              }}
            />
          </li>
        ))}
      </ul>
      <p
        className="flex justify-between py-4 text-2xl font-extrabold tabular-nums"
        aria-live="polite"
      >
        <span>Total</span>
        <span>{total} lei</span>
      </p>
      <label className="block font-semibold">
        Ridici {pickup.day} la
        <select
          ref={timeRef}
          value={time}
          onChange={(event) => {
            setTime(event.target.value);
            setTimeNotice("");
          }}
          className={fieldClass}
        >
          {pickup.times.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <p role="alert" className="font-semibold text-[#a8231a]">
        {timeNotice}
      </p>
      <div className="mt-4">
        <label htmlFor="order-name" className="font-semibold">
          Nume
        </label>
        <input
          ref={nameRef}
          id="order-name"
          type="text"
          autoComplete="given-name"
          maxLength={60}
          required
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setError("");
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "order-name-error" : undefined}
          className={fieldClass}
        />
        {error && (
          <p id="order-name-error" className="mt-2 font-semibold text-[#a8231a]">
            {error}
          </p>
        )}
      </div>
      <button type="submit" className={`${buttonClass} mt-6`}>
        Finalizează comanda demo
      </button>
      <p className="mt-3 text-sm">Plata se face la casă, la ridicare.</p>
    </form>
  );
}

export function OrderPanel() {
  const isClient = useIsClient();
  const [order, setOrder] = useState<Order | null>(null);
  const confirmationRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const focusPanel = () => panelRef.current?.focus();

  useEffect(() => {
    if (order) confirmationRef.current?.focus();
  }, [order]);

  return (
    <section
      ref={panelRef}
      id="cos"
      tabIndex={-1}
      aria-label="Coșul tău"
      className="scroll-mt-4 rounded-3xl outline-none bg-[#f8d64e] p-6 sm:p-8 lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:self-start lg:overflow-y-auto"
    >
      {order ? (
        <div>
          <h2
            ref={confirmationRef}
            tabIndex={-1}
            className="text-3xl font-extrabold tracking-tight outline-none"
          >
            Comandă demo finalizată
          </h2>
          <p className="mt-4 text-lg">
            {order.name}, ai {countLabel(order.count, "produs", "produse")} de ridicat {order.day} la{" "}
            {order.time}. Total: {order.total} lei.
          </p>
          <p className="mt-3">
            Este o demonstrație: comanda nu a fost trimisă nicăieri.
          </p>
          <button
            type="button"
            className={`${buttonClass} mt-6`}
            onClick={() => {
              setOrder(null);
              focusPanel();
            }}
          >
            Începe altă comandă
          </button>
        </div>
      ) : (
        <>
          <h2 className="text-3xl font-extrabold tracking-tight">Coșul tău</h2>
          {isClient && (
            <OrderForm onOrder={setOrder} onLineRemoved={focusPanel} />
          )}
        </>
      )}
    </section>
  );
}

export function CartBar() {
  const { count, total } = cartSummary(cartStore.useStore());
  if (count === 0) return null;

  return (
    <a
      href="#cos"
      className="sticky bottom-0 z-10 flex min-h-14 items-center justify-between bg-[#2a1711] px-5 font-semibold text-white focus-visible:-outline-offset-4 focus-visible:outline-white lg:hidden"
    >
      <span>Vezi coșul: {countLabel(count, "produs", "produse")}</span>
      <span className="tabular-nums">{total} lei</span>
    </a>
  );
}
