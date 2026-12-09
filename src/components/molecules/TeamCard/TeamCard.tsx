import Image from "next/image";
import type { TeamMember } from "@/content/types";

export function TeamCard({ name, role, photo }: TeamMember) {
  return (
    <figure className="w-44 sm:w-52">
      <Image
        src={photo}
        alt=""
        width={400}
        height={400}
        sizes="208px"
        draggable={false}
        className="aspect-square w-full rounded-full bg-green-50 object-cover"
      />
      <figcaption className="mt-4 text-center">
        <span className="block font-display text-[1.1rem] leading-tight font-semibold text-green-900">
          {name}
        </span>
        <span className="mt-1 block text-[0.95rem] leading-snug text-muted">{role}</span>
      </figcaption>
    </figure>
  );
}
