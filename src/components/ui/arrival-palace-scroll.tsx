"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CalendarRange,
  DoorOpen,
  MapPin,
  Star,
  UtensilsCrossed,
  Volume2,
  VolumeX,
  Waves,
} from "lucide-react";
import { LiquidButton, MetalButton } from "@/components/ui/liquid-glass-button";

/* Original 21st.dev #01 ArrivalPalaceScroll engine — Desktop (>= 768px) runs the 100% original
   24 fps scroll-scrubbed film + Web Audio API ambient engine + cursor-tracking circular CTA.
   Mobile (< 768px) mounts a dedicated, zero-video-download 60 fps vertical editorial hero using
   Hotel Montclar's real high-resolution photography with zero aspect-ratio distortion. */

const FILM_WEBM_LARGE =
  "https://cdn.21st.dev/assets/mirror/34/3498d12907e4dfba681c054a5aaebc46deed0fa51e9cc58adbfd7d96e86c425d.webm";
const FILM_MP4_LARGE =
  "https://cdn.21st.dev/assets/mirror/8a/8a1a09c935d9e62af10e30c8cdfab2025876d518cd21aad9aea55dfc8fa36566.mp4";
const FILM_WEBM =
  "https://cdn.21st.dev/assets/mirror/b5/b53eca8efc99193bfbd09e482a9d86aa86b44ddffd5c1be467511364b1a11d9f.webm";
const FILM_MP4 =
  "https://cdn.21st.dev/assets/mirror/b6/b6a771ced9b5a916301cafa6cef4ba34f59775ebbc70b42f268158c25a08512a.mp4";
const WIDE = "(min-width: 1000px)";
const POSTER =
  "https://cdn.21st.dev/assets/mirror/d8/d8ed81c5636e431eb2c1417528f68ce48ee2688c45ece4b52814a6892a213060.webp";
const H264_LARGE = 'video/mp4; codecs="avc1.640032"';
const H264 = 'video/mp4; codecs="avc1.64001f"';

const SOUND = {
  birds:
    "https://cdn.21st.dev/assets/mirror/7a/7af382ed61b923aa25a9e8440ebb1612f78fc381113433a1584695442f67ee93.mp3",
  fountain:
    "https://cdn.21st.dev/assets/mirror/6e/6ea75a04a1d2964bee05e6daf24e7553253872305de253c379514d64784c2130.mp3",
  water:
    "https://cdn.21st.dev/assets/mirror/60/6007a02e1f8e559126c9c8f86f06f63b3a2f57cd1c6dc6ad1a52c0241468892e.mp3",
  room:
    "https://cdn.21st.dev/assets/mirror/30/309081f512bb443e92c1296013146c579b45334d30ac70ad58e323823c95898f.mp3",
  crickets:
    "https://cdn.21st.dev/assets/mirror/0a/0a742e7664efd3335d8af4b0cb0c45076f1fee3b460e5da8d4a8a75daed9679e.mp3",
} as const;

const CALLS = [
  "https://cdn.21st.dev/assets/mirror/1a/1aee8e33751c07a4b1d46d08c0955d4eb7f3f40e705c5caea0e8a8e16ea62518.mp3",
  "https://cdn.21st.dev/assets/mirror/d4/d4b6bf9be056f8e8516ab1a83c6d5bc733be7a885b83968484685935c32a0f1d.mp3",
] as const;

const PEACOCK =
  "https://cdn.21st.dev/assets/mirror/70/7081f15bbc778cb5568df9f2647574fd35c552634804a46f1c5b5045c845e604.mp3";
const GATE =
  "https://cdn.21st.dev/assets/mirror/99/99f7816b647ad80c5f8c189edf9b7a755e054352ddab9715d8ff7315cfcf73f9.mp3";

const NAV = { brand: "Hotel Montclar", number: "/ 01", place: "Imperatriz · MA" };

const STATEMENT = ["Alguns lugares", "foram feitos para", "desacelerar você."];

const MOBILE_SLIDES = [
  {
    id: "fachada",
    label: "Fachada",
    image: "/assets/img/hotel-fachada.jpg",
    caption: "Av. Beira Rio, 840 · Estacionamento privativo 24h",
  },
  {
    id: "suite",
    label: "Suíte",
    image: "/assets/img/hotel-suite.jpg",
    caption: "Suíte Executiva · Climatização silenciosa e enxoval macio",
  },
  {
    id: "recepcao",
    label: "Recepção",
    image: "/assets/img/hotel-recepcao.jpg",
    caption: "Recepção presencial 24 horas · Check-in ágil",
  },
] as const;

const FACTS = [
  { title: "Localização", value: "Av. Beira Rio, 840 · Centro", Icon: MapPin },
  { title: "Avaliação", value: "4,9 ★ · 512 avaliações", Icon: CalendarRange },
  { title: "Hospitalidade", value: "Hotel 4★ · Recepção 24h", Icon: BedDouble },
] as const;

const HOUSE = {
  kicker: "O hotel",
  title: { before: "Conforto pensado para cada ", italic: "estadia." },
  text: "No coração de Imperatriz, a poucos passos da Beira Rio, o Hotel Montclar une arquitetura acolhedora, silêncio de alto padrão, café da manhã completo incluso e estacionamento privativo monitorado 24 horas.",
};

const STAY = {
  kicker: "Ambientes",
  title: { before: "Suítes silenciosas, manhãs calmas e ", italic: "acolhimento." },
  cta: "Consultar disponibilidade",
};

const ROOMS = [
  {
    image: "/assets/img/hotel-suite.jpg",
    alt: "Suíte Executiva do Hotel Montclar com acabamento em madeira e enxoval macio",
    name: "Suíte Executiva",
    note: "Acabamento em madeira, climatização silenciosa, enxoval macio e bancada funcional para trabalho ou descanso.",
    Icon: DoorOpen,
  },
  {
    image: "/assets/img/hotel-cafe.jpg",
    alt: "Salão de Café do Hotel Montclar servido diariamente das 6h às 10h",
    name: "Salão de Café",
    note: "Servido diariamente das 6h às 10h com opções quentes preparadas na hora, bolos caseiros e frutas frescas.",
    Icon: UtensilsCrossed,
  },
  {
    image: "/assets/img/hotel-lounge.jpg",
    alt: "Lounge e convivência do Hotel Montclar",
    name: "Lounge & Convivência",
    note: "Espaço tranquilo para leitura, reuniões rápidas ou um café ao fim do dia em ambiente climatizado.",
    Icon: Waves,
  },
] as const;

const FPS = 24;
const FRAMES = 191;

const TRAVEL_KNOTS: ReadonlyArray<readonly [number, number]> = [
  [0.0, 0.0],
  [0.14, 0.06],
  [0.28, 0.24],
  [0.42, 0.36],
  [0.58, 0.62],
  [0.74, 0.84],
  [0.88, 1.0],
  [1.0, 1.0],
];

function createMonotoneSpline(pts: ReadonlyArray<readonly [number, number]>) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  const m = new Array<number>(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (d[i - 1] + d[i]) / 2;
    }
  }
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
    } else {
      const a = m[i] / d[i];
      const b = m[i + 1] / d[i];
      const h = Math.hypot(a, b);
      if (h > 3) {
        const t = 3 / h;
        m[i] = t * a * d[i];
        m[i + 1] = t * b * d[i];
      }
    }
  }
  return (x: number) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const travelCurve = createMonotoneSpline(TRAVEL_KNOTS);

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function band(x: number, in0: number, in1: number, out0: number, out1: number) {
  return smoothstep(in0, in1, x) * (1 - smoothstep(out0, out1, x));
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(min-width: 768px)").matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isDesktop;
}

const ARRIVAL_STYLES = `
@keyframes arrival-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes arrival-rise {
  from { opacity: 0; transform: translate3d(0, 14px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
.arrival-ring-spin {
  animation: arrival-spin 22s linear infinite;
}
.arrival-rise-1 {
  animation: arrival-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
}
.arrival-rise-2 {
  animation: arrival-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both;
}
.arrival-rise-3 {
  animation: arrival-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.45s both;
}
`;

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function RoomCard({
  room,
  index,
  isDesktop,
}: {
  room: (typeof ROOMS)[number];
  index: number;
  isDesktop: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce || !isDesktop ? [0, 0] : [-18, 18]
  );
  const Icon = room.Icon;

  return (
    <motion.article
      ref={ref}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.08 }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[4/3] md:aspect-[4/5] w-full overflow-hidden rounded-xl md:rounded-sm bg-[#1b1917] border border-[#f3ebe0]/10">
        <motion.img
          src={room.image}
          alt={room.alt}
          style={{ y }}
          loading="lazy"
          className="h-full md:h-[114%] w-full md:-mt-[7%] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141312]/70 via-transparent to-transparent" />
        <div className="absolute bottom-3.5 left-3.5 flex items-center gap-2 rounded-full border border-[#f3ebe0]/20 bg-[#141312]/70 px-3 py-1.5 backdrop-blur-md">
          <Icon className="h-3.5 w-3.5 text-[#C9A468]" strokeWidth={1.5} />
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#f3ebe0]/90">
            0{index + 1}
          </span>
        </div>
      </div>

      <h3 className="mt-4 md:mt-5 font-serif text-2xl font-normal tracking-tight text-[#f3ebe0]">
        {room.name}
      </h3>
      <p className="mt-1.5 md:mt-2 text-sm leading-relaxed text-[#f3ebe0]/65">
        {room.note}
      </p>
    </motion.article>
  );
}

/* Dedicated ultra-light 60 fps Mobile Hero (< 768px) — zero video bytes downloaded,
   crisp real Montclar photos framed cleanly for portrait screens. */
function MobileMontclarHero({ onBookClick }: { onBookClick: () => void }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = MOBILE_SLIDES[activeIdx];

  const scrollToAmbientes = () => {
    const el = document.getElementById("ambientes");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      aria-label="Hotel Montclar — Imperatriz, MA"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#141312] px-5 pt-24 pb-10"
    >
      {/* Subtle warm radial glow (lightweight CSS, no heavy blur filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 18%, rgba(114, 22, 35, 0.28) 0%, rgba(201, 164, 104, 0.08) 38%, rgba(20, 19, 18, 0) 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col">
        {/* Top credential pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C9A468]/40 bg-[#1B1917]/90 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#E8D2A6]"
        >
          <Star className="h-3.5 w-3.5 fill-[#C9A468] text-[#C9A468]" />
          <span>4,9 no Google · Imperatriz – MA</span>
        </motion.div>

        {/* Crisp headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-4 font-serif text-[2.65rem] leading-[1.02] font-normal tracking-tight text-[#F3EBE0]"
        >
          Conforto em cada <em className="italic text-[#E8D2A6]">estadia.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14 }}
          className="mt-3 text-sm leading-relaxed text-[#F3EBE0]/72"
        >
          Av. Beira Rio, 840 · Hotel 4 estrelas com café da manhã incluso,
          recepção 24h e estacionamento privativo grátis.
        </motion.p>

        {/* Native 4:3 framed real Montclar photo showcase — zero awkward crop */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-6"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#C9A468]/30 bg-[#1B1917] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.caption}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="h-full w-full object-cover object-center"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141312]/90 via-[#141312]/35 to-transparent px-4 pt-10 pb-3.5">
              <p className="text-xs font-medium text-[#F3EBE0]/95">
                {current.caption}
              </p>
            </div>
          </div>

          {/* Interactive photo pills */}
          <div className="mt-3 flex items-center gap-2">
            {MOBILE_SLIDES.map((slide, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex-1 rounded-full py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition ${
                    active
                      ? "border border-[#C9A468]/70 bg-[#721623] text-[#F3EBE0]"
                      : "border border-[#F3EBE0]/12 bg-[#1B1917] text-[#F3EBE0]/65"
                  }`}
                >
                  {slide.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Primary & secondary CTAs visible right on first screen */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-6 flex flex-col gap-3"
        >
          <MetalButton
            variant="gold"
            onClick={onBookClick}
            className="w-full justify-center py-3.5 text-sm font-semibold"
          >
            Consultar Tarifas e Reservar
          </MetalButton>

          <LiquidButton
            onClick={scrollToAmbientes}
            className="w-full text-xs uppercase tracking-[0.2em] text-[#F3EBE0]"
          >
            Conhecer Suítes e Espaços
          </LiquidButton>
        </motion.div>
      </div>
    </section>
  );
}

interface AudioEngine {
  ctx: AudioContext;
  master: GainNode;
  gains: Record<keyof typeof SOUND, GainNode>;
  gateBuffer: AudioBuffer | null;
  callBuffers: AudioBuffer[];
  peacockBuffer: AudioBuffer | null;
  gatePlayed: boolean;
  lastCallTime: number;
  lastPeacockTime: number;
  disposed: boolean;
}

/* 100% Original 21st.dev #01 ArrivalPalaceScroll — mounted ONLY on Desktop (>= 768px) */
function DesktopPalaceStage({
  onBookClick,
  soundOn,
  audioRef,
}: {
  onBookClick: () => void;
  soundOn: boolean;
  audioRef: React.MutableRefObject<AudioEngine | null>;
}) {
  const reduceMotion = useReducedMotion();
  const circleId = useId();

  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const grainRef = useRef<HTMLCanvasElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  const beatOpenRef = useRef<HTMLDivElement>(null);
  const beatGateRef = useRef<HTMLDivElement>(null);
  const beatStmtRef = useRef<HTMLDivElement>(null);
  const stmtLinesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const beatInviteRef = useRef<HTMLDivElement>(null);
  const ctaBtnRef = useRef<HTMLButtonElement>(null);
  const ctaArrowRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = grainRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 160;
    const h = 160;
    canvas.width = w;
    canvas.height = h;
    const img = ctx.createImageData(w, h);
    const data = img.data;
    for (let i = 0; i < data.length; i += 4) {
      const v = Math.floor(Math.random() * 255);
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 28;
    }
    ctx.putImageData(img, 0, 0);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const video = videoRef.current;
    if (!stage || !video) return;

    let rafId = 0;
    let eased = 0;
    let lastRequestedFrame = -1;
    let seeking = false;
    let pendingTime: number | null = null;
    let arrowX = 0;
    let arrowY = 0;
    let targetArrowX = 0;
    let targetArrowY = 0;

    const onSeeked = () => {
      seeking = false;
      if (pendingTime !== null && video.readyState >= 1) {
        const next = pendingTime;
        pendingTime = null;
        seeking = true;
        video.currentTime = next;
      }
    };
    video.addEventListener("seeked", onSeeked);

    const requestSeek = (filmProgress: number) => {
      if (video.readyState < 1 || !video.duration || !Number.isFinite(video.duration)) {
        return;
      }
      const totalFrames = Math.max(1, Math.round(video.duration * FPS) || FRAMES);
      const frameIndex = clamp(
        Math.round(filmProgress * (totalFrames - 1)),
        0,
        totalFrames - 1
      );
      if (frameIndex === lastRequestedFrame) return;
      lastRequestedFrame = frameIndex;
      const targetTime = Math.min(
        video.duration - 0.001,
        (frameIndex + 0.5) / FPS
      );
      if (seeking) {
        pendingTime = targetTime;
      } else {
        seeking = true;
        video.currentTime = targetTime;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const btn = ctaBtnRef.current;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const dx = clamp((e.clientX - (r.left + r.width / 2)) / 140, -1, 1);
      const dy = clamp((e.clientY - (r.top + r.height / 2)) / 140, -1, 1);
      targetArrowX = dx * 9;
      targetArrowY = dy * 9;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const tick = () => {
      const rect = stage.getBoundingClientRect();
      const maxScroll = Math.max(1, stage.offsetHeight - window.innerHeight);
      const raw = clamp(-rect.top / maxScroll, 0, 1);

      if (reduceMotion) {
        eased = raw;
      } else {
        eased += (raw - eased) * 0.125;
        if (Math.abs(raw - eased) < 0.00015) eased = raw;
      }

      const filmP = travelCurve(eased);
      requestSeek(filmP);

      if (videoWrapRef.current) {
        const endT = smoothstep(0.84, 1.0, eased);
        const scale = 1 + endT * 0.055;
        const lift = -endT * 10;
        videoWrapRef.current.style.transform = `translate3d(0, ${lift.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }

      if (veilRef.current) {
        const veilOpacity = smoothstep(0.82, 0.99, eased);
        veilRef.current.style.opacity = veilOpacity.toFixed(3);
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${eased.toFixed(4)})`;
      }

      if (beatOpenRef.current) {
        const op = 1 - smoothstep(0.09, 0.19, eased);
        const ty = -smoothstep(0.06, 0.2, eased) * 26;
        beatOpenRef.current.style.opacity = op.toFixed(3);
        beatOpenRef.current.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
        beatOpenRef.current.style.pointerEvents = op > 0.15 ? "auto" : "none";
      }

      if (beatGateRef.current) {
        const op = band(eased, 0.27, 0.34, 0.43, 0.5);
        const ty = (1 - smoothstep(0.27, 0.36, eased)) * 18;
        beatGateRef.current.style.opacity = op.toFixed(3);
        beatGateRef.current.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
      }

      if (beatStmtRef.current) {
        const outFade = 1 - smoothstep(0.73, 0.81, eased);
        beatStmtRef.current.style.opacity = outFade.toFixed(3);
        STATEMENT.forEach((_, idx) => {
          const el = stmtLinesRef.current[idx];
          if (!el) return;
          const start = 0.53 + idx * 0.048;
          const lineIn = smoothstep(start, start + 0.055, eased);
          el.style.opacity = lineIn.toFixed(3);
          el.style.transform = `translate3d(0, ${((1 - lineIn) * 18).toFixed(1)}px, 0)`;
        });
      }

      if (beatInviteRef.current) {
        const op = smoothstep(0.81, 0.9, eased);
        const ty = (1 - op) * 22;
        beatInviteRef.current.style.opacity = op.toFixed(3);
        beatInviteRef.current.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
        beatInviteRef.current.style.pointerEvents = op > 0.25 ? "auto" : "none";
      }

      if (ctaArrowRef.current) {
        arrowX += (targetArrowX - arrowX) * 0.14;
        arrowY += (targetArrowY - arrowY) * 0.14;
        ctaArrowRef.current.style.transform = `translate3d(${arrowX.toFixed(2)}px, ${arrowY.toFixed(2)}px, 0)`;
      }

      const eng = audioRef.current;
      if (eng && !eng.disposed && soundOn) {
        const now = eng.ctx.currentTime;
        const birds = clamp(1 - smoothstep(0.32, 0.65, eased)) * 0.42;
        const fountain = band(eased, 0.34, 0.52, 0.84, 0.98) * 0.32;
        const water = smoothstep(0.45, 0.72, eased) * 0.34;
        const room = smoothstep(0.62, 0.92, eased) * 0.28;
        const crickets = smoothstep(0.7, 0.96, eased) * 0.26;

        eng.gains.birds.gain.setTargetAtTime(birds, now, 0.12);
        eng.gains.fountain.gain.setTargetAtTime(fountain, now, 0.12);
        eng.gains.water.gain.setTargetAtTime(water, now, 0.12);
        eng.gains.room.gain.setTargetAtTime(room, now, 0.12);
        eng.gains.crickets.gain.setTargetAtTime(crickets, now, 0.12);

        if (eased > 0.35 && eased < 0.44 && !eng.gatePlayed && eng.gateBuffer) {
          eng.gatePlayed = true;
          const src = eng.ctx.createBufferSource();
          const g = eng.ctx.createGain();
          g.gain.value = 0.45;
          src.buffer = eng.gateBuffer;
          src.connect(g);
          g.connect(eng.master);
          src.start(0);
        } else if (eased < 0.25) {
          eng.gatePlayed = false;
        }

        if (eng.callBuffers.length > 0 && now - eng.lastCallTime > 11 && eased < 0.5) {
          eng.lastCallTime = now;
          const buf = eng.callBuffers[Math.floor(Math.random() * eng.callBuffers.length)];
          const src = eng.ctx.createBufferSource();
          const g = eng.ctx.createGain();
          g.gain.value = 0.22;
          src.buffer = buf;
          src.connect(g);
          g.connect(eng.master);
          src.start(0);
        }

        if (eng.peacockBuffer && now - eng.lastPeacockTime > 22 && eased > 0.55) {
          eng.lastPeacockTime = now;
          const src = eng.ctx.createBufferSource();
          const g = eng.ctx.createGain();
          g.gain.value = 0.16;
          src.buffer = eng.peacockBuffer;
          src.connect(g);
          g.connect(eng.master);
          src.start(0);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      video.removeEventListener("seeked", onSeeked);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [reduceMotion, soundOn, audioRef]);

  return (
    <section
      id="top"
      ref={stageRef}
      aria-label="Chegada cinematográfica ao Hotel Montclar"
      className="relative h-[420vh] w-full"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#141312]">
        <div ref={videoWrapRef} className="absolute inset-0 will-change-transform">
          <video
            ref={videoRef}
            poster={POSTER}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            className="h-full w-full object-cover brightness-[0.82] contrast-[1.04]"
          >
            <source src={FILM_MP4_LARGE} type={H264_LARGE} media={WIDE} />
            <source src={FILM_WEBM_LARGE} type="video/webm" media={WIDE} />
            <source src={FILM_MP4} type={H264} />
            <source src={FILM_WEBM} type="video/webm" />
          </video>
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141312]/55 via-transparent to-[#141312]/75" />
        <canvas
          ref={grainRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35 mix-blend-overlay"
        />

        <div
          ref={veilRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141312] via-[#141312]/85 to-[#141312]/40"
        />

        {/* Beat 1: Opening Title */}
        <div
          ref={beatOpenRef}
          className="absolute inset-0 flex flex-col items-center justify-end pb-24 px-6 text-center will-change-transform"
        >
          <span className="arrival-rise-1 inline-flex items-center gap-2 rounded-full border border-[#C9A468]/40 bg-[#141312]/55 px-4 py-1.5 text-[11px] uppercase tracking-[0.26em] text-[#C9A468] backdrop-blur-md">
            {NAV.place} · 4,9 ★ no Google
          </span>
          <h1 className="arrival-rise-2 mt-5 max-w-4xl font-serif text-7xl lg:text-8xl font-normal leading-[0.98] tracking-tight text-[#f3ebe0] drop-shadow-[0_12px_32px_rgba(0,0,0,0.55)]">
            Conforto em cada <em className="italic text-[#E8D2A6]">estadia.</em>
          </h1>
          <p className="arrival-rise-3 mt-5 text-xs uppercase tracking-[0.28em] text-[#f3ebe0]/70">
            Role para entrar no Hotel Montclar ↓
          </p>
        </div>

        {/* Beat 2: Gate note */}
        <div
          ref={beatGateRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-x-0 bottom-24 flex justify-center px-6 text-center will-change-transform"
        >
          <div className="rounded-full border border-[#f3ebe0]/20 bg-[#141312]/60 px-5 py-2.5 backdrop-blur-md">
            <p className="text-xs uppercase tracking-[0.26em] text-[#f3ebe0]/90">
              Av. Beira Rio, 840 · Centro · Recepção 24 horas
            </p>
          </div>
        </div>

        {/* Beat 3: Statement */}
        <div
          ref={beatStmtRef}
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="space-y-2">
            {STATEMENT.map((line, i) => (
              <span
                key={line}
                ref={(el) => {
                  stmtLinesRef.current[i] = el;
                }}
                style={{ opacity: 0 }}
                className={`block font-serif text-6xl lg:text-7xl leading-[1.04] tracking-tight will-change-transform ${
                  i === 2 ? "italic text-[#E8D2A6]" : "text-[#f3ebe0]"
                }`}
              >
                {line}
              </span>
            ))}
          </div>
        </div>

        {/* Beat 4: Invitation + cursor-tracking circular CTA */}
        <div
          ref={beatInviteRef}
          style={{ opacity: 0, pointerEvents: "none" }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center will-change-transform"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A468]">
            Hotel Montclar · Imperatriz – MA
          </p>
          <h2 className="mt-4 max-w-2xl font-serif text-6xl font-normal leading-[1.05] text-[#f3ebe0]">
            Sua próxima estadia começa <em className="italic text-[#E8D2A6]">aqui.</em>
          </h2>

          <button
            ref={ctaBtnRef}
            type="button"
            onClick={onBookClick}
            aria-label="Reservar no Hotel Montclar"
            className="group relative mt-10 flex h-36 w-36 items-center justify-center rounded-full border border-[#C9A468]/45 bg-[#141312]/60 backdrop-blur-md transition-colors duration-300 hover:border-[#C9A468] hover:bg-[#721623]/75"
          >
            <svg
              viewBox="0 0 120 120"
              className="arrival-ring-spin absolute inset-1.5 h-[calc(100%-12px)] w-[calc(100%-12px)] text-[#E8D2A6]/85"
              aria-hidden="true"
            >
              <defs>
                <path
                  id={circleId}
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text className="fill-current text-[9.5px] uppercase tracking-[0.26em]">
                <textPath href={`#${circleId}`}>
                  RESERVAR ESTADIA · HOTEL MONTCLAR ·
                </textPath>
              </text>
            </svg>

            <span
              ref={ctaArrowRef}
              className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#C9A468] text-[#141312] shadow-lg transition-transform duration-300 group-hover:scale-110"
            >
              <ArrowRight className="h-5 w-5" strokeWidth={1.8} />
            </span>
          </button>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-[#f3ebe0]/10">
          <div
            ref={progressBarRef}
            style={{ transform: "scaleX(0)" }}
            className="h-full origin-left bg-[#C9A468]"
          />
        </div>
      </div>
    </section>
  );
}

export function ArrivalPalaceScroll({
  onBookClick,
}: {
  onBookClick?: () => void;
}) {
  const isDesktop = useIsDesktop();
  const [soundOn, setSoundOn] = useState(false);
  const [soundLoading, setSoundLoading] = useState(false);
  const audioRef = useRef<AudioEngine | null>(null);

  const scrollToReserve = useCallback(() => {
    if (onBookClick) {
      onBookClick();
      return;
    }
    const el = document.getElementById("reserva");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, [onBookClick]);

  const toggleSound = useCallback(async () => {
    if (soundOn) {
      setSoundOn(false);
      if (audioRef.current) {
        const { ctx, master } = audioRef.current;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0, ctx.currentTime, 0.18);
      }
      return;
    }

    if (audioRef.current) {
      setSoundOn(true);
      const { ctx, master } = audioRef.current;
      if (ctx.state === "suspended") await ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.55, ctx.currentTime, 0.35);
      return;
    }

    setSoundLoading(true);
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);

      const loadBuf = async (url: string): Promise<AudioBuffer | null> => {
        try {
          const res = await fetch(url);
          const arr = await res.arrayBuffer();
          return await ctx.decodeAudioData(arr);
        } catch {
          return null;
        }
      };

      const keys = Object.keys(SOUND) as (keyof typeof SOUND)[];
      const [loopBufs, gateBuffer, call0, call1, peacockBuffer] =
        await Promise.all([
          Promise.all(keys.map((k) => loadBuf(SOUND[k]))),
          loadBuf(GATE),
          loadBuf(CALLS[0]),
          loadBuf(CALLS[1]),
          loadBuf(PEACOCK),
        ]);

      const gains = {} as Record<keyof typeof SOUND, GainNode>;
      keys.forEach((k, idx) => {
        const g = ctx.createGain();
        g.gain.value = 0;
        g.connect(master);
        gains[k] = g;
        const buf = loopBufs[idx];
        if (buf) {
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.loop = true;
          src.connect(g);
          src.start(0);
        }
      });

      audioRef.current = {
        ctx,
        master,
        gains,
        gateBuffer,
        callBuffers: [call0, call1].filter(Boolean) as AudioBuffer[],
        peacockBuffer,
        gatePlayed: false,
        lastCallTime: ctx.currentTime,
        lastPeacockTime: ctx.currentTime,
        disposed: false,
      };

      if (ctx.state === "suspended") await ctx.resume();
      master.gain.setTargetAtTime(0.55, ctx.currentTime, 0.45);
      setSoundOn(true);
    } catch {
      setSoundOn(false);
    } finally {
      setSoundLoading(false);
    }
  }, [soundOn]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.disposed = true;
        audioRef.current.ctx.close().catch(() => {});
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative bg-[#141312] text-[#f3ebe0]">
      <style dangerouslySetInnerHTML={{ __html: ARRIVAL_STYLES }} />

      {/* Top editorial bar */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-3.5 sm:px-8 md:px-12 bg-[#141312]/85 md:bg-gradient-to-b md:from-[#141312]/80 md:via-[#141312]/35 md:to-transparent backdrop-blur-md md:backdrop-blur-[2px] border-b border-[#f3ebe0]/8 md:border-none">
        <a href="#top" className="flex items-center gap-2.5 sm:gap-3 group">
          <img
            src="/assets/img/logo-montclar-emblema.png"
            alt="Emblema Hotel Montclar"
            className="h-8 w-8 rounded-full border border-[#C9A468]/40 bg-[#141312]/80 p-1 object-contain"
          />
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-lg sm:text-xl tracking-tight text-[#f3ebe0]">
              {NAV.brand}
            </span>
            <span className="hidden md:inline text-[11px] uppercase tracking-[0.22em] text-[#C9A468]">
              {NAV.number}
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-[11px] uppercase tracking-[0.22em] text-[#f3ebe0]/75">
          <a href="#estrutura" className="hover:text-[#C9A468] transition-colors">
            O Hotel
          </a>
          <a href="#comodidades" className="hover:text-[#C9A468] transition-colors">
            Comodidades
          </a>
          <a href="#hospedagem" className="hover:text-[#C9A468] transition-colors">
            Hospedagem
          </a>
          <a href="#localizacao" className="hover:text-[#C9A468] transition-colors">
            Localização
          </a>
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {isDesktop && (
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? "Desativar som ambiente" : "Ativar som ambiente"}
              className="inline-flex items-center gap-2 rounded-full border border-[#f3ebe0]/20 bg-[#141312]/55 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#f3ebe0]/85 backdrop-blur-md transition hover:border-[#C9A468]/60 hover:text-[#f3ebe0]"
            >
              {soundOn ? (
                <Volume2 className="h-3.5 w-3.5 text-[#C9A468]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-[#f3ebe0]/65" />
              )}
              <span>
                {soundLoading ? "Carregando…" : soundOn ? "Som ligado" : "Som"}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={scrollToReserve}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A468]/60 bg-[#721623]/90 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#f3ebe0] transition hover:bg-[#8d1d2d]"
          >
            <span>Reservar</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* Conditional mount: Desktop gets 100% original #01 film scrub; Mobile gets zero-video vertical hero */}
      {isDesktop ? (
        <DesktopPalaceStage
          onBookClick={scrollToReserve}
          soundOn={soundOn}
          audioRef={audioRef}
        />
      ) : (
        <MobileMontclarHero onBookClick={scrollToReserve} />
      )}

      {/* Seamless continuation on #141312: Facts + House + Rooms */}
      <section
        id="ambientes"
        className="relative mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 md:px-12 md:pt-24 md:pb-20"
      >
        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 gap-5 border-y border-[#f3ebe0]/12 py-7 sm:grid-cols-3"
        >
          {FACTS.map(({ title, value, Icon }) => (
            <div key={title} className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C9A468]/30 bg-[#C9A468]/10 text-[#C9A468]">
                <Icon className="h-4 w-4" strokeWidth={1.6} />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#f3ebe0]/50">
                  {title}
                </p>
                <p className="mt-1 text-sm sm:text-base font-medium text-[#f3ebe0]">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={revealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-14 md:mt-20 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#C9A468]">
              {HOUSE.kicker}
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl md:text-6xl font-normal leading-[1.06] text-[#f3ebe0]">
              {HOUSE.title.before}
              <em className="italic text-[#E8D2A6]">{HOUSE.title.italic}</em>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-[#f3ebe0]/72">
              {HOUSE.text}
            </p>
          </div>
        </motion.div>

        <div className="mt-16 md:mt-24">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#C9A468]">
                {STAY.kicker}
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl sm:text-5xl font-normal leading-[1.06] text-[#f3ebe0]">
                {STAY.title.before}
                <em className="italic text-[#E8D2A6]">{STAY.title.italic}</em>
              </h2>
            </div>

            <button
              type="button"
              onClick={scrollToReserve}
              className="inline-flex w-fit items-center gap-2 border-b border-[#C9A468]/60 pb-1.5 text-xs uppercase tracking-[0.22em] text-[#E8D2A6] transition hover:border-[#E8D2A6] hover:text-[#f3ebe0]"
            >
              <span>{STAY.cta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 md:mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-8">
            {ROOMS.map((room, index) => (
              <RoomCard
                key={room.name}
                room={room}
                index={index}
                isDesktop={isDesktop}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
