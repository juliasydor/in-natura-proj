import { nav } from "@/content/home";
import { cn } from "@/lib/cn";

type Props = {
  active?: string | null;
  onNavigate?: () => void;
  className?: string;
  linkClassName?: string;
};

export function NavLinks({ active, onNavigate, className, linkClassName }: Props) {
  return (
    <ul className={className}>
      {nav.map(({ id, label }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            onClick={onNavigate}
            aria-current={active === id ? "true" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center font-display text-small font-medium transition-colors duration-200",
              linkClassName,
            )}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
