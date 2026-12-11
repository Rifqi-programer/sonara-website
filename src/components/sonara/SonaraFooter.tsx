"use client";

import { useRef } from "react";
import { Download } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Magnetic from "@/components/portfolio/Magnetic";
import { portfolioIdentity } from "@/data/skills";
import { SONARA_DOWNLOAD_URL, SONARA_RELEASE } from "@/data/sonaraPage";
import { SPRING_SCROLL_3D, SPRING_TAP } from "@/lib/motion";
import SonaraBrandLogo from "./SonaraBrandLogo";

export default function SonaraFooter() {
  const shouldReduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 98%", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, SPRING_SCROLL_3D);
  const rotateX = useTransform(smoothProgress, [0, 0.72, 1], [18, 0, 0]);
  const scale = useTransform(smoothProgress, [0, 0.72, 1], [0.95, 1, 1]);
  const opacity = useTransform(smoothProgress, [0, 0.65, 1], [0.65, 1, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 overflow-clip bg-[#F9F9FB] pb-10 pt-16 text-[#09090B] sm:pb-12 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div ref={cardRef}>
          <motion.div
            style={
              shouldReduce
                ? undefined
                : {
                    transformPerspective: 1000,
                    transformOrigin: "50% 100%",
                    rotateX,
                    scale,
                    opacity,
                    y: 0,
                  }
            }
            className="border border-white/10 bg-[#0D0D0F] p-8 text-center text-white sm:p-12 will-change-transform"
          >
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
              <span>
                {SONARA_RELEASE.version} • {SONARA_RELEASE.apkSize}
              </span>
            </p>

            <h2 className="mt-3 font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold leading-tight tracking-[-0.04em] text-white">
              Siap mendengarkan tanpa gangguan?
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
              Unduh {SONARA_RELEASE.archiveFilename}, ekstrak{" "}
              {SONARA_RELEASE.apkFilename}, dan nikmati pemutar musik Android
              native dengan antarmuka OLED oleh {SONARA_RELEASE.creator}.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Magnetic maxOffset={4}>
                <motion.a
                  href={SONARA_DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={
                    shouldReduce ? undefined : { y: -1.5, rotateX: 4 }
                  }
                  whileTap={
                    shouldReduce
                      ? undefined
                      : { y: 2, rotateX: -6, scale: 0.985 }
                  }
                  style={
                    shouldReduce ? undefined : { transformPerspective: 500 }
                  }
                  transition={{ type: "spring", stiffness: 500, damping: 28 }}
                  className="group/cta inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md border border-white border-b-[3px] border-b-zinc-300 bg-white px-6 text-xs font-semibold tracking-wide text-[#09090B] transition-colors hover:bg-zinc-100 sm:text-sm will-change-transform"
                >
                  <Download className="h-4 w-4" strokeWidth={2} />
                  <span>Unduh Sonara.zip</span>
                  <span
                    aria-hidden
                    className="inline-block transition-transform duration-200 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                  >
                    ↗
                  </span>
                </motion.a>
              </Magnetic>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-zinc-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#71717A]">
            <span className="inline-flex items-center gap-2 font-bold text-[#09090B]">
              <SonaraBrandLogo size={22} />
              <span>{SONARA_RELEASE.name}</span>
            </span>
            <span aria-hidden>•</span>
            <span>Crafted by {SONARA_RELEASE.creator}</span>
            <span aria-hidden>•</span>
            <a
              href={portfolioIdentity.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#52525B] transition-colors hover:text-[#09090B]"
            >
              GitHub ↗
            </a>
          </div>

          <Magnetic maxOffset={4}>
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileTap={shouldReduce ? undefined : { scale: 0.97 }}
              transition={SPRING_TAP}
              className="group inline-flex min-h-[44px] items-center justify-start gap-2 text-xs font-medium text-[#52525B] transition-colors hover:text-[#09090B] sm:justify-end"
            >
              <span>Kembali ke atas</span>
              <span
                aria-hidden
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
              >
                ↑
              </span>
            </motion.button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
