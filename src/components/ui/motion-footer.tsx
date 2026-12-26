"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, ArrowUpRight, Instagram, MapPin, Phone, Star } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* Rodapé Editorial de Hotelaria — Hotel Montclar (Imperatriz – MA).
   Mantém a revelação suave em cortina (GSAP + ScrollTrigger) no desktop (>= 1024px),
   com direção de arte exclusiva de hotel 4 estrelas: paleta vinho bordô profundo + ouro champanhe,
   tipografia serifada limpa, sem grade tech, sem marquee diagonal e sem pills genéricas. */

export function CinematicFooter({
  onBookClick,
}: {
  onBookClick?: () => void;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapperRef.current) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 36, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 85%",
            end: "bottom bottom",
            scrub: 0.8,
          },
        }
      );

      gsap.fromTo(
        watermarkRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 75%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      ref={wrapperRef}
      className="relative lg:h-[640px] w-full"
      style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
    >
      <footer
        className="relative lg:fixed lg:bottom-0 lg:left-0 flex w-full lg:h-[640px] flex-col justify-between overflow-hidden text-[#F3EBE0]"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 0%, #351118 0%, #210B10 48%, #15070A 100%)",
        }}
      >
        {/* Filete dourado superior */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C9A468]/55 to-transparent" />

        {/* Marca d'água serifada muito discreta ao fundo */}
        <div
          ref={watermarkRef}
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-8 hidden lg:flex justify-center overflow-hidden"
        >
          <span className="font-serif text-[14vw] leading-none tracking-[0.06em] text-[#C9A468]/[0.045]">
            MONTCLAR
          </span>
        </div>

        {/* Conteúdo principal editorial */}
        <div
          ref={contentRef}
          className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-14 sm:px-8 md:px-12 lg:py-16"
        >
          {/* Cabeçalho do rodapé: Logo + convite elegante */}
          <div className="flex flex-col gap-6 border-b border-[#C9A468]/20 pb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <img
                src="/assets/img/logo-montclar-v2.png"
                alt="Hotel Montclar"
                className="h-12 w-auto object-contain"
              />
              <p className="mt-4 max-w-md font-serif text-2xl sm:text-3xl font-normal leading-snug text-[#F3EBE0]">
                Hospitalidade silenciosa no coração de{" "}
                <em className="italic text-[#E8D2A6]">Imperatriz.</em>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {onBookClick && (
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#C9A468] bg-[#C9A468] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1A090C] transition hover:bg-[#DEC08A]"
                >
                  <span>Consultar Disponibilidade</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              )}

              <a
                href="https://wa.me/5599984731371?text=Ol%C3%A1%20Hotel%20Montclar!%20Gostaria%20de%20consultar%20disponibilidade%20e%20tarifas."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-[#C9A468]/45 bg-transparent px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#F3EBE0] transition hover:border-[#C9A468] hover:bg-[#C9A468]/10"
              >
                <Phone className="h-3.5 w-3.5 text-[#C9A468]" />
                <span>(99) 98473-1371</span>
              </a>
            </div>
          </div>

          {/* 3 colunas clássicas de hotelaria */}
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Coluna 1: Endereço & Horários */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C9A468]">
                Endereço &amp; Recepção
              </p>
              <div className="mt-3.5 flex items-start gap-2.5 text-sm leading-relaxed text-[#F3EBE0]/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A468]" />
                <div>
                  <p>Av. Beira Rio, 840 · Centro</p>
                  <p className="text-[#F3EBE0]/60">Imperatriz – MA · CEP 65900-370</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-[#F3EBE0]/60">
                Recepção presencial 24h · Check-in 14h · Check-out 12h
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Av.+Beira+Rio,+840,+Centro,+Imperatriz+-+MA"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#E8D2A6] hover:text-[#F3EBE0] transition"
              >
                <span>Abrir no Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Coluna 2: Navegação */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C9A468]">
                Explorar o Hotel
              </p>
              <ul className="mt-3.5 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#F3EBE0]/75">
                <li>
                  <a href="#ambientes" className="hover:text-[#E8D2A6] transition">
                    Suítes &amp; Espaços
                  </a>
                </li>
                <li>
                  <a href="#estrutura" className="hover:text-[#E8D2A6] transition">
                    O Hotel
                  </a>
                </li>
                <li>
                  <a href="#comodidades" className="hover:text-[#E8D2A6] transition">
                    Comodidades
                  </a>
                </li>
                <li>
                  <a href="#hospedagem" className="hover:text-[#E8D2A6] transition">
                    Hospedagem
                  </a>
                </li>
                <li>
                  <a href="#reserva" className="hover:text-[#E8D2A6] transition">
                    Reserva Direta
                  </a>
                </li>
                <li>
                  <a href="#localizacao" className="hover:text-[#E8D2A6] transition">
                    Localização
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 3: Reputação & Redes */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C9A468]">
                Avaliação &amp; Social
              </p>
              <div className="mt-3.5 inline-flex items-center gap-2 rounded-sm border border-[#C9A468]/30 bg-[#14070A]/60 px-3.5 py-2">
                <Star className="h-4 w-4 fill-[#C9A468] text-[#C9A468]" />
                <span className="text-sm font-semibold text-[#F3EBE0]">4,9</span>
                <span className="text-xs text-[#F3EBE0]/65">
                  · 512 avaliações no Google
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#F3EBE0]/62">
                Hotel 4 estrelas · Café da manhã incluso · Estacionamento privativo grátis ·
                Pet friendly e 100% não fumante.
              </p>
              <a
                href="https://www.instagram.com/hotelmontclar/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#E8D2A6] hover:text-[#F3EBE0] transition"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>@hotelmontclar</span>
              </a>
            </div>
          </div>
        </div>

        {/* Barra inferior limpa */}
        <div className="relative z-10 border-t border-[#C9A468]/15 bg-[#120608]/75">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-5 sm:flex-row sm:px-8 md:px-12">
            <p className="text-[11px] tracking-[0.14em] uppercase text-[#F3EBE0]/55 text-center sm:text-left">
              © 2026 Hotel Montclar · Imperatriz – MA · Todos os direitos reservados
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Voltar ao topo"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#E8D2A6] transition hover:text-[#F3EBE0]"
            >
              <span>Voltar ao topo</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C9A468]/45">
                <ArrowUp className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
