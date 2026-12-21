import Link from "next/link";

const styles = {
  primary:
    "inline-flex min-h-12 items-center justify-center bg-accent px-6 py-3 font-semibold text-ink transition-colors hover:bg-paper",
  dark: "inline-flex min-h-12 items-center justify-center bg-ink px-6 py-3 font-semibold text-paper transition-colors hover:bg-panel focus-visible:outline-ink",
  text: "inline-flex min-h-12 items-center font-semibold underline decoration-grey decoration-2 underline-offset-8 transition-colors hover:decoration-accent",
};

type ButtonLinkProps = {
  href: string;
  variant?: keyof typeof styles;
  children: React.ReactNode;
};

export function ButtonLink({
  href,
  variant = "primary",
  children,
}: ButtonLinkProps) {
  return (
    <Link href={href} className={styles[variant]}>
      {children}
    </Link>
  );
}
