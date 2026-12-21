"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { cartStore, setQuantity } from "./cart-store";
import { Cup } from "./cup";
import { categories, products, type Category, type Product } from "./menu";
import { Quantity } from "./quantity";

type Filter = Category | "toate";

const filters: { id: Filter; label: string }[] = [
  { id: "toate", label: "Tot meniul" },
  ...categories,
];

type ProductRowProps = { product: Product; quantity: number };

function ProductRow({ product, quantity }: ProductRowProps) {
  const controlsRef = useRef<HTMLDivElement>(null);

  function changeQuantity(value: number) {
    const swapsControls = quantity === 0 || value === 0;
    flushSync(() => setQuantity(product.id, value));
    if (!swapsControls) return;
    controlsRef.current
      ?.querySelector<HTMLElement>("button:last-of-type")
      ?.focus();
  }

  return (
    <li className="flex gap-5 border-t-2 border-[#2a1711]/15 py-6">
      {product.layers && (
        <Cup
          id={`meniu-${product.id}`}
          layers={product.layers}
          className="mt-1 h-16 w-20 shrink-0"
        />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-4">
          <h4 className="text-xl font-bold">{product.name}</h4>
          <p className="whitespace-nowrap text-lg font-semibold tabular-nums">
            {product.price} lei
          </p>
        </div>
        <p className="mt-1">{product.description}</p>
        {product.layers && product.layers.length > 1 && (
          <p className="mt-1 text-sm text-[#6b4a3f]">
            În ceașcă, de jos în sus:{" "}
            {product.layers.map((layer) => layer.ingredient).join(", ")}
          </p>
        )}
        <div
          ref={controlsRef}
          className="mt-4 flex min-h-12 items-center justify-between gap-4"
        >
          <span className="text-sm font-semibold text-[#2f6b3a]">
            {product.vegan ? "Vegan" : ""}
          </span>
          {quantity > 0 ? (
            <Quantity
              name={product.name}
              value={quantity}
              onChange={changeQuantity}
            />
          ) : (
            <button
              type="button"
              onClick={() => changeQuantity(1)}
              className="min-h-12 rounded-full border-2 border-[#2a1711] px-5 font-semibold transition-colors hover:bg-[#2a1711] hover:text-white"
            >
              Adaugă<span className="sr-only"> {product.name}</span>
            </button>
          )}
        </div>
      </div>
    </li>
  );
}

export function MenuList() {
  const cart = cartStore.useStore();
  const [filter, setFilter] = useState<Filter>("toate");
  const [veganOnly, setVeganOnly] = useState(false);

  const groups = categories
    .filter((category) => filter === "toate" || filter === category.id)
    .map((category) => ({
      ...category,
      products: products.filter(
        (product) =>
          product.category === category.id && (!veganOnly || product.vegan),
      ),
    }))
    .filter((group) => group.products.length > 0);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Categorii" className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
              className="min-h-11 rounded-full border-2 border-[#2a1711] px-4 font-semibold transition-colors hover:bg-[#f8d64e] aria-pressed:bg-[#2a1711] aria-pressed:text-white"
            >
              {item.label}
            </button>
          ))}
        </div>
        <label className="flex min-h-11 items-center gap-3 px-2 font-semibold">
          <input
            type="checkbox"
            checked={veganOnly}
            onChange={(event) => setVeganOnly(event.target.checked)}
            className="size-5 accent-[#2f6b3a]"
          />
          Doar vegan
        </label>
      </div>
      <div className="mt-12 space-y-14">
        {groups.map((group) => (
          <section key={group.id} aria-labelledby={`grup-${group.id}`}>
            <h3
              id={`grup-${group.id}`}
              className="mb-5 text-4xl font-extrabold tracking-tight"
            >
              {group.label}
            </h3>
            <ul>
              {group.products.map((product) => (
                <ProductRow
                  key={product.id}
                  product={product}
                  quantity={cart[product.id] ?? 0}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
