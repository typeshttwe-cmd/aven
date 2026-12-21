import type { Metadata } from "next";
import { Big_Shoulders } from "next/font/google";
import { DemoBar } from "@/demos/demo-bar";
import { BookingApp } from "@/demos/frizerie/booking-app";
import { barbers, services } from "@/demos/frizerie/schedule";
import "./frizerie.css";

const bigShoulders = Big_Shoulders({
  subsets: ["latin", "latin-ext"],
  variable: "--font-barber",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Frizeria Contur, demonstrație",
  description:
    "Demonstrație de site cu programări online pentru o frizerie fictivă.",
  robots: { index: false },
};

export default function BarberDemoPage() {
  return (
    <div className={`${bigShoulders.variable} barber min-h-dvh`}>
      <DemoBar projectHref="/portofoliu/frizerie" />
      <main>
        <section className="relative flex min-h-[32rem] sm:min-h-[min(46rem,calc(100dvh-3rem))] flex-col justify-between overflow-hidden">
          <div
            aria-hidden="true"
            className="barber-pole absolute inset-y-0 right-0 w-[16vw] max-w-56"
          />
          <div className="shell relative pt-6">
            <nav aria-label="Secțiunile demonstrației">
              <ul className="flex gap-7 font-semibold">
                <li>
                  <a href="#preturi" className="inline-block py-3 underline-offset-4 hover:underline">
                    Prețuri
                  </a>
                </li>
                <li>
                  <a href="#echipa" className="inline-block py-3 underline-offset-4 hover:underline">
                    Echipa
                  </a>
                </li>
                <li>
                  <a href="#programare" className="inline-block py-3 underline-offset-4 hover:underline">
                    Programare
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          <div className="shell relative pb-10 pt-16 sm:pb-14">
            <h1>
              <span className="barber-title block text-3xl sm:text-5xl">
                Frizeria
              </span>
              <span className="barber-title block text-[clamp(6.5rem,27vw,25rem)] leading-[0.78]">
                Contur
              </span>
            </h1>
            <div className="mt-8 flex max-w-[78vw] flex-wrap items-center gap-x-8 gap-y-5">
              <a href="#programare" className="barber-button">
                Alege ora
              </a>
              <p className="max-w-sm text-lg">
                Tuns, barbă și brici. Marți–sâmbătă, 10:00–19:00.
              </p>
            </div>
          </div>
        </section>

        <section id="preturi" className="scroll-mt-6 bg-[#121c33] text-white [--focus:#fff]">
          <div className="shell grid gap-8 py-16 lg:grid-cols-[1fr_2fr] lg:py-24">
            <h2 className="barber-title text-5xl sm:text-7xl">Prețuri</h2>
            <ul>
              {services.map((service) => (
                <li
                  key={service.id}
                  className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-t border-white/30 py-4 sm:grid-cols-[1fr_6rem_7rem]"
                >
                  <span className="barber-title text-3xl sm:text-4xl">
                    {service.name}
                  </span>
                  <span className="row-start-2 sm:row-start-auto">
                    {service.minutes} min
                  </span>
                  <span className="text-right text-xl font-semibold tabular-nums">
                    {service.price} lei
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="echipa" className="shell scroll-mt-6 py-16 lg:py-24">
          <h2 className="barber-title text-5xl sm:text-7xl">Echipa</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {barbers.map((barber) => (
              <li key={barber.id} className="border-t-4 border-[#b3221a] pt-4">
                <h3 className="barber-title text-4xl">{barber.name}</h3>
                <p className="mt-1 text-lg">{barber.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="programare"
          className="scroll-mt-0 border-t-2 border-[#121c33]"
        >
          <div className="shell py-16 lg:py-24">
            <h2 className="barber-title mb-8 text-5xl sm:text-7xl">
              Programare
            </h2>
            <BookingApp />
          </div>
        </section>
      </main>
      <footer className="bg-[#121c33] text-white">
        <p className="shell py-8">
          Frizeria Contur este o afacere fictivă, creată de AVEN pentru
          demonstrație.
        </p>
      </footer>
    </div>
  );
}
