"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  AlignLeft,
  BarChart3,
  Disc3,
  FileAudio,
  Layers,
  SlidersHorizontal,
} from "lucide-react";
import {
  sonaraFeatures,
  type SonaraFeatureIconKey,
  type SonaraFeatureItem,
} from "@/data/sonaraPage";
import {
  SPRING_SCROLL_3D,
  SPRING_TAP,
  useFinePointer,
  useMediaMinWidth,
} from "@/lib/motion";

const FEATURE_ICONS: Record<SonaraFeatureIconKey, typeof Layers> = {
  glass: Layers,
  audio: Disc3,
  lyrics: AlignLeft,
  library: FileAudio,
  stats: BarChart3,
  player: SlidersHorizontal,
};

function FeatureCell({
  feature,
  index,
  isDesktopGrid,
}: {
  feature: SonaraFeatureItem;
  index: number;
  isDesktopGrid: boolean;
}) {
  const shouldReduce = useReducedMotion();
  const allowHover = useFinePointer();
  const cellRef = useRef<HTMLDivElement>(null);
  const Icon = FEATURE_ICONS[feature.icon];

  const { scrollYProgress } = useScroll({
    target: cellRef,
    offset: ["start 98%", "start 68%"],
  });
  const smoothProgress = useSpring(scrollYProgress, SPRING_SCROLL_3D);

  const colIndex = index % 3;
  const colRotateYStart = isDesktopGrid
    ? colIndex === 0
      ? -5
      : colIndex === 2
        ? 5
        : 0
    : 0;

  const rotateX = useTransform(smoothProgress, [0, 1], [20, 0]);
  const rotateY = useTransform(smoothProgress, [0, 1], [colRotateYStart, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.95, 1]);
  const y = useTransform(smoothProgress, [0, 1], [28, 0]);
  // Immediately readable (0.88 -> 1) so fast mobile scrolling has zero opacity lag
  const opacity = useTransform(smoothProgress, [0, 1], [0.88, 1]);

  return (
    <div ref={cellRef} className="-ml-px -mt-px h-full">
      <motion.article
        style={
          shouldReduce
            ? undefined
            : {
                transformPerspective: 1100,
                rotateX,
                rotateY,
                scale,
                y,
                opacity,
              }
        }
        whileHover={allowHover && !shouldReduce ? { y: -3 } : undefined}
        transition={SPRING_TAP}
        className="group relative flex h-full flex-col border border-zinc-200/90 bg-white p-6 transition-colors duration-200 hover:z-10 hover:bg-[#FAFAFA] sm:p-8 will-change-transform"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#DC2626] transition-transform duration-300 group-hover:scale-x-100"
        />

        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-medium text-[#71717A]">
            {feature.code}
          </span>
          <Icon
            className="h-5 w-5 text-[#09090B] transition-transform duration-200 group-hover:scale-105"
            strokeWidth={1.5}
          />
        </div>

        <h3 className="mt-6 font-display text-lg font-bold tracking-[-0.025em] text-[#09090B]">
          {feature.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
          {feature.description}
        </p>

        <div className="mt-auto pt-6">
          <div className="border-t border-zinc-200/80 pt-3">
            <span className="font-mono text-[11px] font-medium text-[#71717A]">
              {feature.tech}
            </span>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function SonaraFeaturesGrid() {
  const isDesktopGrid = useMediaMinWidth(1024);

  return (
    <section
      id="fitur"
      className="scroll-mt-20 overflow-x-clip bg-[#F9F9FB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#71717A]">
              Fitur Utama
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#09090B]">
              Dirancang untuk audio harian.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#52525B]">
            Enam kapabilitas inti yang dibangun native untuk pengalaman
            mendengarkan tanpa distraksi.
          </p>
        </div>

        <div className="py-6 pl-px pt-7 sm:py-8 sm:pt-9">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {sonaraFeatures.map((feature, index) => (
              <FeatureCell
                key={feature.code}
                feature={feature}
                index={index}
                isDesktopGrid={isDesktopGrid}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
