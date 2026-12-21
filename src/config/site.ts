export const site = {
  name: "AVEN",
  slogan: "Performance. Creativity. Results.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.URL ||
    "http://localhost:3000",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
    location: process.env.NEXT_PUBLIC_CONTACT_LOCATION || "Republica Moldova",
  },
};
