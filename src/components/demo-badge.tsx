export function DemoBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block border border-accent px-2.5 py-1 text-sm font-medium text-accent">
      {children}
    </span>
  );
}
