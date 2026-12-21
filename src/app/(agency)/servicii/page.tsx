import { defaultLocale, getContent } from "@/content";
import { pageMetadata } from "@/lib/metadata";
import { ServicesView } from "@/views/services";

const { services } = getContent();

export const metadata = pageMetadata(
  services.title,
  services.lead,
  "/servicii",
);

export default function ServicesPage() {
  return <ServicesView locale={defaultLocale} />;
}
