export function Wordmark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 132 28"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M0 28 11 0h8l11 28h-7.500L15 7.500 7.500 28z" />
      <path d="M32 0h7.500L47 20.500 54.500 0H62L51 28h-8z" />
      <path d="M68 0h23v6H75v5h14v6H75v5h16v6H68z" />
      <path d="M99 28V0h7l15 17.500V0h7v28h-7l-15-17.500V28z" />
    </svg>
  );
}
