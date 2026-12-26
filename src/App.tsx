import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Accessibility,
  Calendar,
  Car,
  Check,
  Clock,
  Coffee,
  Copy,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  PawPrint,
  Plane,
  ShieldCheck,
  Shirt,
  Sparkles,
  Star,
  Users,
  Wifi,
  Wind,
} from "lucide-react";
import { ArrivalPalaceScroll } from "@/components/ui/arrival-palace-scroll";
import { LiquidButton, MetalButton } from "@/components/ui/liquid-glass-button";
import { CinematicFooter } from "@/components/ui/motion-footer";

type AmenityCategory = "all" | "conforto" | "servicos" | "familia";

interface Amenity {
  title: string;
  desc: string;
  category: Exclude<AmenityCategory, "all">;
  Icon: typeof Clock;
}

const AMENITIES: Amenity[] = [
  {
    title: "Recepção 24 Horas",
    desc: "Equipe presencial dia e noite para check-in ágil, suporte de estadia e orientações em Imperatriz.",
    category: "servicos",
    Icon: Clock,
  },
  {
    title: "Wi-Fi de Alta Velocidade",
    desc: "Conexão estável em todas as suítes, salão de café e áreas comuns para trabalho remoto e chamadas.",
    category: "conforto",
    Icon: Wifi,
  },
  {
    title: "Café da Manhã Incluso",
    desc: "Buffet diário das 6h às 10h com itens quentes, pães, bolos caseiros, tapiocas e frutas frescas.",
    category: "conforto",
    Icon: Coffee,
  },
  {
    title: "Estacionamento Privativo",
    desc: "Vagas gratuitas no local com monitoramento por câmeras 24 horas para carros e utilitários.",
    category: "servicos",
    Icon: Car,
  },
  {
    title: "Suítes Climatizadas",
    desc: "Ar-condicionado silencioso, enxoval macio, blackout total e bancada funcional para descansar bem.",
    category: "conforto",
    Icon: Wind,
  },
  {
    title: "Ambiente Acessível",
    desc: "Circulação plana, elevador e acomodações preparadas para receber hóspedes com mobilidade reduzida.",
    category: "familia",
    Icon: Accessibility,
  },
  {
    title: "Serviço de Lavanderia",
    desc: "Lavagem e passadoria sob demanda para viagens corporativas ou estadias prolongadas.",
    category: "servicos",
    Icon: Shirt,
  },
  {
    title: "Traslado Aeroporto",
    desc: "Coordenação de traslado para o Aeroporto de Imperatriz (IMP) mediante agendamento prévio.",
    category: "servicos",
    Icon: Plane,
  },
  {
    title: "Pet Friendly & Familiar",
    desc: "Ambiente 100% não fumante, acolhedor para famílias com crianças e pets de pequeno porte.",
    category: "familia",
    Icon: PawPrint,
  },
];

const SUITE_OPTIONS = [
  "Suíte Executiva Individual",
  "Suíte Executiva Casal",
  "Suíte Dupla (2 Camas)",
  "Suíte Família",
] as const;

const FILTER_LABELS: { id: AmenityCategory; label: string }[] = [
  { id: "all", label: "Todas (9)" },
  { id: "conforto", label: "Conforto" },
  { id: "servicos", label: "Serviços" },
  { id: "familia", label: "Família & Pet" },
];

const HOTEL_ADDRESS = "Av. Beira Rio, 840 · Centro · Imperatriz - MA · CEP 65900-370";
const WHATSAPP_NUMBER = "5599984731371";

function toIsoDate(offsetDays: number) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split("T")[0];
}

function formatBrDate(iso: string) {
  if (!iso) return "A definir";
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y}`;
}

export default function App() {
  const [filter, setFilter] = useState<AmenityCategory>("all");

  const [guestName, setGuestName] = useState("");
  const [checkIn, setCheckIn] = useState(() => toIsoDate(1));
  const [checkOut, setCheckOut] = useState(() => toIsoDate(3));
  const [guests, setGuests] = useState("2 hóspedes");
  const [suite, setSuite] = useState<string>(SUITE_OPTIONS[1]);
  const [notes, setNotes] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const scrollToReserve = () => {
    const el = document.getElementById("reserva");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const filteredAmenities = useMemo(() => {
    if (filter === "all") return AMENITIES;
    return AMENITIES.filter((a) => a.category === filter);
  }, [filter]);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(`${checkIn}T12:00:00`);
    const end = new Date(`${checkOut}T12:00:00`);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const bookingMessage = useMemo(() => {
    const lines = [
      "Olá, equipe Hotel Montclar! Gostaria de consultar disponibilidade e tarifa:",
      guestName.trim() ? `• Hóspede: ${guestName.trim()}` : null,
      `• Check-in: ${formatBrDate(checkIn)} (a partir das 14h)`,
      `• Check-out: ${formatBrDate(checkOut)} (até as 12h)`,
      nights > 0 ? `• Duração: ${nights} ${nights === 1 ? "diária" : "diárias"}` : null,
      `• Acomodação: ${suite}`,
      `• Quantidade: ${guests}`,
      notes.trim() ? `• Observações: ${notes.trim()}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  }, [guestName, checkIn, checkOut, nights, suite, guests, notes]);

  const handleSendWhatsApp = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(bookingMessage)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(bookingMessage);
      showToast("Resumo da reserva copiado!");
    } catch {
      showToast("Não foi possível copiar automaticamente.");
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(HOTEL_ADDRESS);
      showToast("Endereço do Hotel Montclar copiado!");
    } catch {
      showToast("Não foi possível copiar o endereço.");
    }
  };

  return (
    <div className="min-h-screen bg-[#141312] text-[#F3EBE0] selection:bg-[#C9A468]/30 selection:text-[#F3EBE0]">
      {/* Main foreground wrapper (z-10 solid bg so #06 CinematicFooter reveals cleanly underneath) */}
      <div className="relative z-10 bg-[#141312] shadow-[0_30px_80px_rgba(0,0,0,0.85)]">
        {/* #01 ArrivalPalaceScroll — 100% original 21st.dev cinema scroll + Montclar spaces */}
        <ArrivalPalaceScroll onBookClick={scrollToReserve} />

        {/* #estrutura — O Hotel (Recepção + Fachada + Credenciais reais) */}
        <section
          id="estrutura"
          className="relative border-t border-[#F3EBE0]/10 bg-[#181615] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-5"
              >
                <img
                  src="/assets/img/logo-montclar-v2.png"
                  alt="Hotel Montclar"
                  className="h-14 w-auto object-contain mb-6"
                />
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#C9A468]">
                  Estrutura &amp; Hospitalidade
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-normal leading-[1.06] text-[#F3EBE0]">
                  Atendimento presencial, <em className="italic text-[#E8D2A6]">sem pressa.</em>
                </h2>
                <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#F3EBE0]/72">
                  Seja em viagem a negócios em Imperatriz ou em descanso com a família,
                  o Hotel Montclar oferece recepção 24 horas, estacionamento privativo
                  gratuito monitorado e uma localização privilegiada na Av. Beira Rio.
                </p>

                <div className="mt-7 grid grid-cols-2 gap-3.5">
                  <div className="rounded-xl border border-[#F3EBE0]/10 bg-[#141312]/80 p-4">
                    <div className="flex items-center gap-1.5 text-[#C9A468]">
                      <Star className="h-4 w-4 fill-[#C9A468]" />
                      <span className="text-lg font-semibold text-[#F3EBE0]">4,9</span>
                    </div>
                    <p className="mt-1 text-xs text-[#F3EBE0]/60">
                      512 avaliações no Google · Hotel 4 estrelas
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#F3EBE0]/10 bg-[#141312]/80 p-4">
                    <div className="flex items-center gap-1.5 text-[#C9A468]">
                      <ShieldCheck className="h-4 w-4" />
                      <span className="text-lg font-semibold text-[#F3EBE0]">24h</span>
                    </div>
                    <p className="mt-1 text-xs text-[#F3EBE0]/60">
                      Recepção &amp; estacionamento com câmeras
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <MetalButton variant="gold" onClick={scrollToReserve}>
                    Consultar Tarifas
                  </MetalButton>
                  <LiquidButton
                    onClick={() => {
                      const el = document.getElementById("localizacao");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-xs uppercase tracking-[0.2em] text-[#F3EBE0]"
                  >
                    Ver Localização
                  </LiquidButton>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.75, delay: 0.1 }}
                className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                <div className="relative overflow-hidden rounded-2xl border border-[#F3EBE0]/12 bg-[#141312] aspect-[4/5]">
                  <img
                    src="/assets/img/hotel-recepcao.jpg"
                    alt="Recepção 24 horas do Hotel Montclar"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141312]/90 via-[#141312]/35 to-transparent p-5">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#C9A468]">
                      Boas-vindas
                    </p>
                    <p className="mt-1 font-serif text-xl text-[#F3EBE0]">
                      Recepção 24 horas
                    </p>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-[#F3EBE0]/12 bg-[#141312] aspect-[4/5] sm:mt-8">
                  <img
                    src="/assets/img/hotel-fachada.jpg"
                    alt="Fachada do Hotel Montclar na Av. Beira Rio em Imperatriz"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141312]/90 via-[#141312]/35 to-transparent p-5">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#C9A468]">
                      Av. Beira Rio, 840
                    </p>
                    <p className="mt-1 font-serif text-xl text-[#F3EBE0]">
                      Fachada &amp; Estacionamento
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* #comodidades — 9 Comodidades reais com filtro interativo */}
        <section
          id="comodidades"
          className="relative border-t border-[#F3EBE0]/10 bg-[#141312] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#C9A468]">
                  Comodidades inclusas e serviços
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-normal leading-[1.06] text-[#F3EBE0]">
                  Tudo o que sua rotina <em className="italic text-[#E8D2A6]">precisa.</em>
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {FILTER_LABELS.map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFilter(tab.id)}
                      className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition ${
                        active
                          ? "bg-[#721623] text-[#F3EBE0] border border-[#C9A468]/60 shadow-[0_8px_24px_rgba(114,22,35,0.45)]"
                          : "border border-[#F3EBE0]/15 bg-[#1C1A18] text-[#F3EBE0]/70 hover:border-[#C9A468]/40 hover:text-[#F3EBE0]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAmenities.map(({ title, desc, Icon }, idx) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className="group rounded-2xl border border-[#F3EBE0]/10 bg-[#1B1917]/90 p-6 transition hover:border-[#C9A468]/45 hover:bg-[#211E1B]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9A468]/30 bg-[#C9A468]/10 text-[#C9A468] transition group-hover:scale-105">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-normal text-[#F3EBE0]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F3EBE0]/65">
                    {desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* #hospedagem — Horários, políticas e diferenciais claros */}
        <section
          id="hospedagem"
          className="relative border-t border-[#F3EBE0]/10 bg-[#181615] wine-pattern py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
            <div className="rounded-3xl border border-[#C9A468]/25 bg-[#141312]/90 p-7 sm:p-10 md:p-12 backdrop-blur-md">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#F3EBE0]/10 pb-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-[#C9A468]">
                    Informações da estadia
                  </p>
                  <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#F3EBE0]">
                    Regras claras para chegar <em className="italic text-[#E8D2A6]">tranquilo.</em>
                  </h2>
                </div>
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C9A468]/35 bg-[#C9A468]/10 px-3.5 py-1.5 text-xs text-[#E8D2A6]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Café da manhã + Wi-Fi inclusos
                </span>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-[#F3EBE0]/10 bg-[#1B1917] p-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#C9A468]">
                    Check-in
                  </p>
                  <p className="mt-2 font-serif text-3xl text-[#F3EBE0]">14:00</p>
                  <p className="mt-1.5 text-xs text-[#F3EBE0]/62">
                    Recepção presencial 24h para chegadas em qualquer horário.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#F3EBE0]/10 bg-[#1B1917] p-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#C9A468]">
                    Check-out
                  </p>
                  <p className="mt-2 font-serif text-3xl text-[#F3EBE0]">12:00</p>
                  <p className="mt-1.5 text-xs text-[#F3EBE0]/62">
                    Saída tranquila após o café da manhã servido das 6h às 10h.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#F3EBE0]/10 bg-[#1B1917] p-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#C9A468]">
                    Estacionamento
                  </p>
                  <p className="mt-2 font-serif text-3xl text-[#F3EBE0]">Grátis</p>
                  <p className="mt-1.5 text-xs text-[#F3EBE0]/62">
                    Privativo no local e monitorado por câmeras 24 horas.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#F3EBE0]/10 bg-[#1B1917] p-5">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#C9A468]">
                    Ambiente
                  </p>
                  <p className="mt-2 font-serif text-3xl text-[#F3EBE0]">Pet &amp; Família</p>
                  <p className="mt-1.5 text-xs text-[#F3EBE0]/62">
                    100% não fumante, acessível e acolhedor para toda a família.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* #reserva — Montador interativo de reserva direta via WhatsApp */}
        <section
          id="reserva"
          className="relative border-t border-[#F3EBE0]/10 bg-[#141312] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
            <div className="max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#C9A468]">
                Reserva direta · Sem intermediários
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-normal leading-[1.06] text-[#F3EBE0]">
                Monte sua reserva em <em className="italic text-[#E8D2A6]">segundos.</em>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#F3EBE0]/68">
                Escolha as datas e a acomodação. Sua mensagem já sai pronta para a recepção
                do Hotel Montclar confirmar a melhor tarifa direta no WhatsApp.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Form inputs */}
              <div className="lg:col-span-7 rounded-3xl border border-[#F3EBE0]/12 bg-[#1B1917] p-6 sm:p-8 space-y-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.22em] text-[#C9A468] mb-2">
                    Seu nome
                  </label>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Ex.: Carlos Eduardo"
                    className="w-full rounded-xl border border-[#F3EBE0]/15 bg-[#141312] px-4 py-3 text-sm text-[#F3EBE0] placeholder:text-[#F3EBE0]/35 focus:border-[#C9A468] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#C9A468] mb-2">
                      <Calendar className="h-3.5 w-3.5" />
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full rounded-xl border border-[#F3EBE0]/15 bg-[#141312] px-4 py-3 text-sm text-[#F3EBE0] focus:border-[#C9A468] focus:outline-none [color-scheme:dark]"
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#C9A468] mb-2">
                      <Calendar className="h-3.5 w-3.5" />
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full rounded-xl border border-[#F3EBE0]/15 bg-[#141312] px-4 py-3 text-sm text-[#F3EBE0] focus:border-[#C9A468] focus:outline-none [color-scheme:dark]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.22em] text-[#C9A468] mb-2">
                      Acomodação
                    </label>
                    <select
                      value={suite}
                      onChange={(e) => setSuite(e.target.value)}
                      className="w-full rounded-xl border border-[#F3EBE0]/15 bg-[#141312] px-4 py-3 text-sm text-[#F3EBE0] focus:border-[#C9A468] focus:outline-none"
                    >
                      {SUITE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#141312]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#C9A468] mb-2">
                      <Users className="h-3.5 w-3.5" />
                      Hóspedes
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full rounded-xl border border-[#F3EBE0]/15 bg-[#141312] px-4 py-3 text-sm text-[#F3EBE0] focus:border-[#C9A468] focus:outline-none"
                    >
                      <option value="1 hóspede" className="bg-[#141312]">
                        1 hóspede
                      </option>
                      <option value="2 hóspedes" className="bg-[#141312]">
                        2 hóspedes
                      </option>
                      <option value="3 hóspedes" className="bg-[#141312]">
                        3 hóspedes
                      </option>
                      <option value="4 hóspedes" className="bg-[#141312]">
                        4 hóspedes
                      </option>
                      <option value="Família com pet" className="bg-[#141312]">
                        Família com pet
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.22em] text-[#C9A468] mb-2">
                    Observações (opcional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex.: Chegada após as 22h, vaga para caminhonete, viagem com pet..."
                    className="w-full rounded-xl border border-[#F3EBE0]/15 bg-[#141312] px-4 py-3 text-sm text-[#F3EBE0] placeholder:text-[#F3EBE0]/35 focus:border-[#C9A468] focus:outline-none resize-none"
                  />
                </div>
              </div>

              {/* Live summary & #05 Metal/Liquid CTAs */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-[#C9A468]/30 bg-gradient-to-b from-[#231919] to-[#171514] p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between border-b border-[#F3EBE0]/12 pb-4">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#C9A468]">
                      Prévia da mensagem
                    </span>
                    <span className="rounded-full bg-[#C9A468]/15 px-3 py-1 text-xs font-medium text-[#E8D2A6]">
                      {nights > 0
                        ? `${nights} ${nights === 1 ? "diária" : "diárias"}`
                        : "Datas flexíveis"}
                    </span>
                  </div>

                  <pre className="mt-5 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#F3EBE0]/85 rounded-2xl border border-[#F3EBE0]/10 bg-[#141312]/70 p-4">
                    {bookingMessage}
                  </pre>

                  <ul className="mt-5 space-y-2 text-xs text-[#F3EBE0]/68">
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-[#C9A468]" />
                      Café da manhã completo incluso (6h às 10h)
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-[#C9A468]" />
                      Estacionamento privativo grátis e monitorado 24h
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-[#C9A468]" />
                      Atendimento direto na recepção: (99) 98473-1371
                    </li>
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <MetalButton
                    variant="gold"
                    onClick={handleSendWhatsApp}
                    className="w-full justify-center py-3.5 text-sm font-semibold"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle className="h-4 w-4" />
                      Enviar Reserva no WhatsApp
                    </span>
                  </MetalButton>

                  <LiquidButton
                    onClick={handleCopyMessage}
                    className="w-full text-xs uppercase tracking-[0.18em] text-[#F3EBE0]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Copy className="h-3.5 w-3.5" />
                      Copiar Resumo
                    </span>
                  </LiquidButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* #localizacao — Mapa real Google Maps + endereço Av. Beira Rio, 840 */}
        <section
          id="localizacao"
          className="relative border-t border-[#F3EBE0]/10 bg-[#181615] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#C9A468]">
                  Localização privilegiada
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-normal leading-[1.06] text-[#F3EBE0]">
                  No eixo da <em className="italic text-[#E8D2A6]">Beira Rio.</em>
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F3EBE0]/70">
                  Fácil acesso ao centro comercial de Imperatriz, restaurantes da orla,
                  clínicas e principais vias para o aeroporto.
                </p>

                <div className="mt-6 rounded-2xl border border-[#F3EBE0]/12 bg-[#141312] p-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A468]" />
                    <div>
                      <p className="text-sm font-medium text-[#F3EBE0]">
                        Av. Beira Rio, 840 · Centro
                      </p>
                      <p className="text-xs text-[#F3EBE0]/60">
                        Imperatriz – MA · CEP 65900-370
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Av.+Beira+Rio,+840,+Centro,+Imperatriz+-+MA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#C9A468]/50 bg-[#721623] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F3EBE0] transition hover:bg-[#8d1d2d]"
                  >
                    <span>Abrir no Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-2 rounded-full border border-[#F3EBE0]/20 bg-[#141312] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F3EBE0]/85 transition hover:border-[#C9A468]/50"
                  >
                    <Copy className="h-3.5 w-3.5 text-[#C9A468]" />
                    <span>Copiar Endereço</span>
                  </button>

                  <a
                    href="https://www.instagram.com/hotelmontclar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F3EBE0]/20 bg-[#141312] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F3EBE0]/85 transition hover:border-[#C9A468]/50"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#C9A468]" />
                    <span>@hotelmontclar</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-3xl border border-[#C9A468]/25 bg-[#141312] shadow-2xl">
                  <iframe
                    title="Mapa do Hotel Montclar em Imperatriz - MA"
                    src="https://maps.google.com/maps?q=Av.%20Beira%20Rio,%20840,%20Centro,%20Imperatriz%20-%20MA&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[360px] sm:h-[420px] w-full border-0"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* #06 CinematicFooter — 100% original GSAP + ScrollTrigger Curtain Reveal */}
      <CinematicFooter onBookClick={scrollToReserve} />

      {/* Toast feedback */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#C9A468]/50 bg-[#141312]/95 px-5 py-2.5 text-xs font-medium tracking-wide text-[#E8D2A6] shadow-2xl backdrop-blur-md"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
