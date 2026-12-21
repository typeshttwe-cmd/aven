export type Ingredient =
  | "espresso"
  | "lapte"
  | "spumă"
  | "apă"
  | "ovăz"
  | "ciocolată"
  | "ceai"
  | "gheață";

export type Layer = { ingredient: Ingredient; parts: number };

export type Category = "cafea" | "alte-bauturi" | "patiserie" | "mic-dejun";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  vegan: boolean;
  layers?: Layer[];
};

export type Cart = Record<string, number>;

export const categories: { id: Category; label: string }[] = [
  { id: "cafea", label: "Cafea" },
  { id: "alte-bauturi", label: "Alte băuturi" },
  { id: "patiserie", label: "Patiserie" },
  { id: "mic-dejun", label: "Mic dejun" },
];

export const products: Product[] = [
  {
    id: "espresso",
    name: "Espresso",
    description: "Scurt și dens, 30 ml.",
    price: 28,
    category: "cafea",
    vegan: true,
    layers: [{ ingredient: "espresso", parts: 3 }],
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Espresso, lapte cald și multă spumă.",
    price: 42,
    category: "cafea",
    vegan: false,
    layers: [
      { ingredient: "espresso", parts: 3 },
      { ingredient: "lapte", parts: 3 },
      { ingredient: "spumă", parts: 3 },
    ],
  },
  {
    id: "flat-white",
    name: "Flat white",
    description: "Espresso dublu, lapte mătăsos, spumă subțire.",
    price: 48,
    category: "cafea",
    vegan: false,
    layers: [
      { ingredient: "espresso", parts: 4 },
      { ingredient: "lapte", parts: 4 },
      { ingredient: "spumă", parts: 1 },
    ],
  },
  {
    id: "latte-ovaz",
    name: "Latte cu ovăz",
    description: "Espresso și băutură de ovăz, ușor dulce.",
    price: 52,
    category: "cafea",
    vegan: true,
    layers: [
      { ingredient: "espresso", parts: 2 },
      { ingredient: "ovăz", parts: 6 },
      { ingredient: "spumă", parts: 1.5 },
    ],
  },
  {
    id: "americano",
    name: "Americano",
    description: "Espresso dublu, prelungit cu apă fierbinte.",
    price: 34,
    category: "cafea",
    vegan: true,
    layers: [
      { ingredient: "apă", parts: 5 },
      { ingredient: "espresso", parts: 3 },
    ],
  },
  {
    id: "ciocolata",
    name: "Ciocolată caldă",
    description: "Ciocolată neagră topită în lapte.",
    price: 48,
    category: "alte-bauturi",
    vegan: false,
    layers: [
      { ingredient: "ciocolată", parts: 6 },
      { ingredient: "spumă", parts: 2 },
    ],
  },
  {
    id: "ceai-tei",
    name: "Ceai de tei",
    description: "Flori de tei, cu miere separat.",
    price: 30,
    category: "alte-bauturi",
    vegan: true,
    layers: [{ ingredient: "ceai", parts: 8 }],
  },
  {
    id: "cold-brew",
    name: "Cold brew",
    description: "Cafea infuzată la rece peste noapte.",
    price: 46,
    category: "alte-bauturi",
    vegan: true,
    layers: [
      { ingredient: "espresso", parts: 5 },
      { ingredient: "gheață", parts: 3 },
    ],
  },
  {
    id: "croissant",
    name: "Croissant cu unt",
    description: "Copt dimineața, foi subțiri.",
    price: 32,
    category: "patiserie",
    vegan: false,
  },
  {
    id: "invartita",
    name: "Învârtită cu mere",
    description: "Mere, nucă și scorțișoară, aluat fără unt.",
    price: 35,
    category: "patiserie",
    vegan: true,
  },
  {
    id: "placinta-branza",
    name: "Plăcintă cu brânză",
    description: "Brânză de oi și mărar, servită caldă.",
    price: 38,
    category: "patiserie",
    vegan: false,
  },
  {
    id: "omleta",
    name: "Omletă cu verdeață",
    description: "Trei ouă, ceapă verde, pâine de casă.",
    price: 72,
    category: "mic-dejun",
    vegan: false,
  },
  {
    id: "toast-ciuperci",
    name: "Pâine cu ciuperci",
    description: "Ciuperci la tigaie, usturoi, pătrunjel.",
    price: 78,
    category: "mic-dejun",
    vegan: true,
  },
  {
    id: "terci",
    name: "Terci de ovăz cu prune",
    description: "Fiert în băutură de ovăz, cu prune coapte.",
    price: 58,
    category: "mic-dejun",
    vegan: true,
  },
];

export const OPENS = 8 * 60;
export const CLOSES = 20 * 60;
export const MAX_QUANTITY = 20;

const PREPARATION = 15;

export function findProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function cartLines(cart: Cart) {
  return Object.entries(cart).flatMap(([id, quantity]) => {
    const product = findProduct(id);
    return product ? [{ product, quantity }] : [];
  });
}

export function cartSummary(cart: Cart) {
  return cartLines(cart).reduce(
    (summary, { product, quantity }) => ({
      count: summary.count + quantity,
      total: summary.total + quantity * product.price,
    }),
    { count: 0, total: 0 },
  );
}

export function pickupTimes(now: Date) {
  const minutes = now.getHours() * 60 + now.getMinutes();
  const soonest = Math.ceil((minutes + PREPARATION) / 15) * 15;
  const tomorrow = soonest > CLOSES - 15;
  const first = tomorrow ? OPENS + 15 : Math.max(soonest, OPENS + 15);
  const times: string[] = [];

  for (let time = first; time <= CLOSES - 15; time += 15) {
    const hours = String(Math.floor(time / 60)).padStart(2, "0");
    times.push(`${hours}:${String(time % 60).padStart(2, "0")}`);
  }
  return { day: tomorrow ? "mâine" : "astăzi", times };
}

export function isCart(value: unknown): value is Cart {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.entries(value).every(
      ([id, quantity]) =>
        Boolean(findProduct(id)) &&
        Number.isInteger(quantity) &&
        quantity > 0 &&
        quantity <= MAX_QUANTITY,
    )
  );
}
