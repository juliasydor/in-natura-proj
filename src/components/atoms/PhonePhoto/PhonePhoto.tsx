import { getImageProps } from "next/image";
import { cn } from "@/lib/cn";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  /** Maior imagem da primeira tela: baixa antes das outras. */
  main?: boolean;
  className?: string;
};

const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

/**
 * Foto da abertura no celular e no tablet. No desktop ela fica escondida, e o `source` vazio
 * evita que o navegador a baixe mesmo assim.
 */
export function PhonePhoto({ src, alt, width, height, sizes, main, className }: Props) {
  const { props } = getImageProps({
    src,
    alt,
    width,
    height,
    sizes,
    loading: "eager",
    fetchPriority: main ? "high" : "auto",
  });
  return (
    <picture>
      <source media="(min-width: 64rem)" srcSet={BLANK} />
      <img {...props} alt={alt} className={cn("size-full object-cover", className)} />
    </picture>
  );
}
