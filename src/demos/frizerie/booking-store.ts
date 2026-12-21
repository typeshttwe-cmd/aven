import { createLocalStore } from "@/lib/local-store";
import { isBookingList, type Booking } from "./schedule";

export const bookingStore = createLocalStore<Booking[]>(
  "aven-demo-frizerie",
  [],
  isBookingList,
);
