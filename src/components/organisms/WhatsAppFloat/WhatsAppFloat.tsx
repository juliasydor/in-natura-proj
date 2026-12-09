import { WhatsAppIcon } from "@/components/atoms/WhatsAppIcon";
import { whatsappLink } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Olá! Vim pelo site da In Natura e gostaria de falar com o time.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      className="fixed right-4 bottom-4 z-30 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_28px_-10px_rgba(18,48,13,.55)] transition-transform duration-300 ease-out-soft hover:scale-105 focus-visible:rounded-full focus-visible:shadow-[0_0_0_3px_#fff] sm:right-6 sm:bottom-6 sm:size-16"
    >
      <WhatsAppIcon className="size-8 sm:size-9" />
    </a>
  );
}
