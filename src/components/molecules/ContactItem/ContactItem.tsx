import type { ReactNode } from "react";

type Props = { label: string; href?: string; external?: boolean; children: ReactNode };

export function ContactItem({ label, href, external, children }: Props) {
  return (
    <div className="border-t border-line py-4">
      <dt className="text-[0.95rem] text-muted">{label}</dt>
      <dd className="mt-0.5 font-display text-[1.15rem] leading-snug font-medium break-words text-green-900">
        {href ? (
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="underline decoration-green-500/50 decoration-1 underline-offset-4 hover:decoration-green-700"
          >
            {children}
          </a>
        ) : (
          children
        )}
      </dd>
    </div>
  );
}
