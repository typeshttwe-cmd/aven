import { defaultLocale, getContent } from "@/content";
import { pageMetadata } from "@/lib/metadata";
import { PortfolioView } from "@/views/portfolio";

const { portfolio } = getContent();

export const metadata = pageMetadata(
  portfolio.title,
  portfolio.lead,
  "/portofoliu",
);

export default function PortfolioPage() {
  return <PortfolioView locale={defaultLocale} />;
}
