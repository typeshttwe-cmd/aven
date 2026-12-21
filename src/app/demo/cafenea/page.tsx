import type { Metadata } from "next";
import { Gabarito } from "next/font/google";
import { Cup } from "@/demos/cafenea/cup";
import { MenuList } from "@/demos/cafenea/menu-list";
import { products } from "@/demos/cafenea/menu";
import { CartBar, OrderPanel } from "@/demos/cafenea/order-panel";
import { DemoBar } from "@/demos/demo-bar";
import "./cafenea.css";

const gabarito = Gabarito({
  subsets: ["latin", "latin-ext"],
  variable: "--font-cafe",
});

export const metadata: Metadata = {
  title: "Cafeneaua Zăbavă, demonstrație",
  description:
    "Demonstrație de meniu digital cu precomandă pentru o cafenea fictivă.",
  robots: { index: false },
};

const heroCups = ["espresso", "cappuccino", "latte-ovaz", "ceai-tei"];

export default function CafeDemoPage() {
  return (
    <div className={`${gabarito.variable} cafe min-h-dvh`}>
      <DemoBar projectHref="/portofoliu/cafenea" />
      <main>
        <section className="overflow-hidden bg-[#f8d64e]">
          <div className="shell pt-6">
            <nav aria-label="Secțiunile demonstrației">
              <ul className="flex gap-7 text-lg font-semibold">
                <li>
                  <a href="#meniu" className="inline-block py-3 underline-offset-4 hover:underline">
                    Meniu
                  </a>
                </li>
                <li>
                  <a href="#cos" className="inline-block py-3 underline-offset-4 hover:underline">
                    Coș
                  </a>
                </li>
                <li>
                  <a href="#program" className="inline-block py-3 underline-offset-4 hover:underline">
                    Program
                  </a>
                </li>
              </ul>
            </nav>
            <div className="grid gap-8 pb-12 pt-12 md:grid-cols-[1.5fr_1fr] md:items-end">
              <h1 className="text-[clamp(3.6rem,13vw,11rem)] font-black leading-[0.85] tracking-[-0.025em]">
                <span className="mb-[0.25em] block text-[0.32em] font-extrabold leading-tight tracking-tight">
                  Cafeneaua
                </span>
                Zăbavă
              </h1>
              <div>
                <p className="max-w-sm text-xl">
                  Comandă de pe drum și ridică la ora ta. Sau rămâi o vreme, nu
                  te grăbește nimeni.
                </p>
                <a
                  href="#meniu"
                  className="mt-5 inline-flex min-h-13 items-center rounded-full bg-[#2a1711] px-7 text-lg font-semibold text-white transition-colors hover:bg-[#5a2f1f]"
                >
                  Vezi meniul
                </a>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-8 border-b-[6px] border-[#2a1711] md:grid-cols-4 md:gap-10">
              {heroCups.map((id) => {
                const product = products.find((item) => item.id === id);
                if (!product?.layers) return null;
                return (
                  <li key={id}>
                    <p className="mb-3 text-lg font-semibold">{product.name}</p>
                    <Cup
                      id={`hero-${id}`}
                      layers={product.layers}
                      className="-mb-0.5 block w-full"
                    />
                  </li>
                );
              })}
            </ul>
            <div className="h-10 sm:h-14" />
          </div>
        </section>

        <div
          id="meniu"
          className="shell grid scroll-mt-4 gap-14 py-16 lg:grid-cols-[1fr_24rem] lg:gap-20 lg:py-24"
        >
          <section aria-labelledby="titlu-meniu">
            <h2
              id="titlu-meniu"
              className="mb-7 text-6xl font-black tracking-[-0.04em] sm:text-7xl"
            >
              Meniu
            </h2>
            <MenuList />
          </section>
          <OrderPanel />
        </div>

        <section id="program" className="bg-[#2a1711] text-white [--focus:#fff]">
          <div className="shell grid gap-8 py-16 md:grid-cols-2 lg:py-20">
            <h2 className="text-5xl font-black tracking-[-0.04em] sm:text-6xl">
              Program
            </h2>
            <div className="text-xl">
              <p>Deschis zilnic, 08:00–20:00.</p>
              <p className="mt-2">
                Ultima comandă la pachet se ridică la 19:45.
              </p>
              <p className="mt-8 text-base text-[#e8d5c9]">
                Cafeneaua Zăbavă este o afacere fictivă, creată de AVEN pentru
                demonstrație.
              </p>
            </div>
          </div>
        </section>
      </main>
      <CartBar />
    </div>
  );
}
