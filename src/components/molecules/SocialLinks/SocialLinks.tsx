import { site } from "@/content/site";
import { cn } from "@/lib/cn";

type Props = { className?: string; linkClassName?: string };

export function SocialLinks({ className, linkClassName }: Props) {
  return (
    <ul className={cn("flex flex-wrap gap-x-6", className)}>
      {site.social.map(({ id, label, url }) => (
        <li key={id}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex min-h-11 items-center underline decoration-1 underline-offset-4",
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
