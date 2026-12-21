import { defaultLocale, getContent } from "@/content";
import { pageMetadata } from "@/lib/metadata";
import { ContactView } from "@/views/contact";

const { contact } = getContent();

export const metadata = pageMetadata(
  contact.title,
  contact.lead,
  "/contact",
);

export default function ContactPage() {
  return <ContactView locale={defaultLocale} />;
}
