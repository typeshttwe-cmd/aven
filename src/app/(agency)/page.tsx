import type { Metadata } from "next";
import { site } from "@/config/site";
import { defaultLocale, getContent } from "@/content";
import { pageMetadata } from "@/lib/metadata";
import { HomeView } from "@/views/home";

const { meta } = getContent();

export const metadata: Metadata = {
  ...pageMetadata(meta.title, meta.description, "/"),
  title: { absolute: meta.title },
};

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    slogan: site.slogan,
    description: meta.description,
    url: site.url,
    areaServed: { "@type": "Country", name: "Republica Moldova" },
    ...(site.contact.email && { email: site.contact.email }),
    ...(site.contact.phone && { telephone: site.contact.phone }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HomeView locale={defaultLocale} />
    </>
  );
}
