"use client";

import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Container";
import { Logo } from "@/components/atoms/Logo";
import { NavLinks } from "@/components/molecules/NavLinks";
import { MobileMenu } from "@/components/organisms/MobileMenu";
import { nav } from "@/content/home";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useModal } from "@/hooks/useModal";
import { cn } from "@/lib/cn";

const sectionIds = nav.map((entry) => entry.id);

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { ref: menuRef, open: openMenu, close: closeMenu } = useModal();
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-300",
        scrolled
          ? "border-line bg-white/95 backdrop-blur-lg backdrop-saturate-150"
          : "border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-[4.5rem] items-center justify-between gap-2 sm:gap-6">
        <a href="#inicio" aria-label="In Natura, voltar ao início" className="shrink-0">
          <Logo eager className="max-[22rem]:h-9" />
        </a>
        <nav aria-label="Principal" className="hidden lg:block">
          <NavLinks
            active={active}
            className="flex gap-7 xl:gap-9"
            linkClassName="text-ink/80 hover:text-green-700 aria-[current]:text-green-700 aria-[current]:underline aria-[current]:decoration-2 aria-[current]:underline-offset-8"
          />
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="quote" size="sm" href="#simulador">
            <span className="sm:hidden">Orçamento</span>
            <span className="max-sm:hidden">Solicitar orçamento</span>
          </Button>
          <button
            type="button"
            aria-label="Abrir menu"
            onClick={openMenu}
            className="grid size-12 place-items-center rounded-full text-green-900 lg:hidden"
          >
            <Menu aria-hidden="true" className="size-7" />
          </button>
        </div>
      </Container>
      <MobileMenu ref={menuRef} active={active} onClose={closeMenu} />
    </header>
  );
}
