import { SiteShell } from "@/components/site-shell";
import { defaultLocale } from "@/content";

export default function AgencyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale={defaultLocale}>{children}</SiteShell>;
}
