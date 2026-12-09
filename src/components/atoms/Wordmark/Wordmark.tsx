import Image from "next/image";

type Props = { name: string; logo?: string };

/** Marca do cliente em texto; com o arquivo oficial em `logo`, mostra a imagem. */
export function Wordmark({ name, logo }: Props) {
  if (logo) {
    return (
      <Image src={logo} alt={name} width={200} height={64} className="h-12 w-auto object-contain" />
    );
  }
  return (
    <span className="font-display text-[clamp(1.5rem,1rem+1.8vw,2.5rem)] leading-none font-medium tracking-[-0.03em] whitespace-nowrap text-green-900/65 transition-colors duration-300 hover:text-green-700">
      {name}
    </span>
  );
}
