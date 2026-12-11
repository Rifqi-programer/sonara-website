"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Download } from "lucide-react";
import Magnetic from "@/components/portfolio/Magnetic";
import {
  SONARA_DOWNLOAD_URL,
  SONARA_RELEASE,
  sonaraInstallSteps,
  type SonaraInstallStep,
} from "@/data/sonaraPage";
import { SPRING_SCROLL_3D } from "@/lib/motion";

function InstallStepRow({ item }: { item: SonaraInstallStep }) {
  const shouldReduce = useReducedMotion();
  const rowRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 96%", "start 68%"],
  });
  const smoothRow = useSpring(scrollYProgress, SPRING_SCROLL_3D);

  const rotateX = useTransform(smoothRow, [0, 1], [14, 0]);
  const scale = useTransform(smoothRow, [0, 1], [0.97, 1]);
  const opacity = useTransform(smoothRow, [0, 1], [0.85, 1]);

  return (
    <div ref={rowRef}>
      <motion.div
        style={
          shouldReduce
            ? undefined
            : {
                transformPerspective: 1000,
                transformOrigin: "50% 0%",
                rotateX,
                scale,
                opacity,
              }
        }
        className="grid grid-cols-1 gap-2 p-5 transition-colors hover:bg-[#FAFAFA] sm:grid-cols-12 sm:gap-4 sm:p-6 will-change-transform"
      >
        <div className="flex items-center justify-between sm:col-span-3 sm:block">
          <span className="font-mono text-xs font-semibold text-[#09090B]">
            {item.step}
          </span>
          <span className="font-mono text-[11px] text-[#71717A] sm:mt-1 sm:block">
            {item.note}
          </span>
        </div>

        <div className="sm:col-span-9">
          <h3 className="font-display text-base font-bold tracking-[-0.02em] text-[#09090B] sm:text-lg">
            {item.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
            {item.instruction}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function SonaraInstallGuide() {
  const shouldReduce = useReducedMotion();
  const guideRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: railProgress } = useScroll({
    target: guideRef,
    offset: ["start 76%", "end 70%"],
  });
  const railScale = useSpring(railProgress, {
    stiffness: 280,
    damping: 36,
    restDelta: 0.001,
  });

  return (
    <section
      id="cara-pasang"
      className="scroll-mt-20 border-b border-zinc-200/90 bg-[#F9F9FB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={guideRef}
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Always immediately visible (opacity: 1) and sticky on desktop */}
          <div className="opacity-100 lg:sticky lg:top-24 lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#71717A]">
              PANDUAN INSTALASI • ANDROID APK
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#09090B]">
              Pasang Sonara.zip di Android.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#52525B] sm:text-[15px]">
              Unduhan dari MediaFire dikemas sebagai arsip ZIP (Sonara.zip) agar
              aman melewati pemeriksaan browser ponsel. Ekstrak arsipnya
              terlebih dahulu sebelum memasang file APK ke perangkat Android.
            </p>

            {/* Vertical scroll-linked progress indicator + archive metadata */}
            <div className="mt-6 flex gap-4 border border-zinc-200 bg-white p-5">
              <div className="relative w-[3px] shrink-0 overflow-hidden bg-zinc-200">
                <motion.div
                  aria-hidden
                  style={{ scaleY: shouldReduce ? 1 : railScale }}
                  className="h-full w-full origin-top bg-[#DC2626] will-change-transform"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between gap-2 text-[#71717A]">
                  <span>Arsip Unduhan</span>
                  <span className="font-semibold text-[#09090B]">
                    {SONARA_RELEASE.archiveFilename}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-zinc-100 pt-2.5 text-[#71717A]">
                  <span>Berkas APK</span>
                  <span className="font-semibold text-[#09090B]">
                    {SONARA_RELEASE.apkFilename}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-zinc-100 pt-2.5 text-[#71717A]">
                  <span>Minimum OS</span>
                  <span className="font-semibold text-[#09090B]">
                    {SONARA_RELEASE.minAndroid}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6">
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
                  className="group/cta inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md border border-[#09090B] border-b-[3px] border-b-[#000000] bg-[#09090B] px-6 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-zinc-800 sm:text-sm will-change-transform"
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
          </div>

          <div className="py-2 lg:col-span-7">
            <div className="divide-y divide-zinc-200 border border-zinc-200 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FAFAFA] px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-[#71717A] sm:px-6">
                <span>4 Langkah Pemasangan</span>
                <span>ZIP -&gt; APK</span>
              </div>

              {sonaraInstallSteps.map((item) => (
                <InstallStepRow key={item.step} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
