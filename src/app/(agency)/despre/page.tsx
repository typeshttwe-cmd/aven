import { defaultLocale, getContent } from "@/content";
import { pageMetadata } from "@/lib/metadata";
import { AboutView } from "@/views/about";

const { about, nav } = getContent();
const title = nav.find((item) => item.href === "/despre")?.label ?? about.title;

export const metadata = pageMetadata(title, about.lead, "/despre");

export default function AboutPage() {
  return <AboutView locale={defaultLocale} />;
}
