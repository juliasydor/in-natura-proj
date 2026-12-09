type Props = { className?: string };

/** Os quatro quadrados do logo (água, céu, folha e solo) redesenhados em SVG. */
export function LogoMark({ className }: Props) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="0" y="0" width="30" height="30" rx="6" fill="#a8c3e6" />
      <path d="M1 22c8-1 16-9 29-12v14a6 6 0 0 1-6 6H6a6 6 0 0 1-5-8Z" fill="#33488c" />
      <rect x="34" y="0" width="30" height="30" rx="6" fill="#f28c30" />
      <path d="M38 19a4 4 0 0 1 4-4 6 6 0 0 1 11-1 4 4 0 0 1 4 5Z" fill="#fff" />
      <rect x="0" y="34" width="30" height="30" rx="6" fill="#6bb14a" />
      <path d="M0 56c9-5 20 2 30-2v4a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z" fill="#4a3527" />
      <path d="M2 41c9-2 17 1 18 13C9 55 5 49 2 41Z" fill="#2c4a26" />
      <rect x="34" y="34" width="30" height="30" rx="6" fill="#4a3527" />
    </svg>
  );
}
