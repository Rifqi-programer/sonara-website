"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { SONARA_RELEASE, sonaraSpecs } from "@/data/sonaraPage";
import { SPRING_SCROLL_3D, useFinePointer } from "@/lib/motion";

export default function SonaraSpecRack() {
  const shouldReduce = useReducedMotion();
  const allowHover = useFinePointer();
  const rackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: rackRef,
    offset: ["start 96%", "start 54%"],
  });
  const smoothProgress = useSpring(scrollYProgress, SPRING_SCROLL_3D);
  const rackRotateX = useTransform(smoothProgress, [0, 1], [16, 0]);
  const rackScale = useTransform(smoothProgress, [0, 1], [0.95, 1]);
  const rackOpacity = useTransform(smoothProgress, [0, 1], [0.85, 1]);

  return (
    <section
      id="spesifikasi"
      className="scroll-mt-20 bg-[#0D0D0F] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
              <span>Spesifikasi Teknis</span>
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-white">
              Arsitektur rilis {SONARA_RELEASE.version}.
            </h2>
          </div>
          <p className="font-mono text-xs text-[#71717A]">
            Native Android • {SONARA_RELEASE.creator}
          </p>
        </div>

        <div ref={rackRef} className="py-6 sm:py-8">
          <motion.div
            style={
              shouldReduce
                ? undefined
                : {
                    rotateX: rackRotateX,
                    scale: rackScale,
                    opacity: rackOpacity,
                    transformPerspective: 1100,
                  }
            }
            className="border border-white/10 bg-[#121215] will-change-transform"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5 font-mono text-[11px] uppercase tracking-wider text-[#71717A] sm:px-6">
              <span>Ledger Spesifikasi Rilis</span>
              <span className="inline-flex items-center gap-2 text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
                <span>{SONARA_RELEASE.apkFilename}</span>
              </span>
            </div>

            <dl className="grid grid-cols-1 divide-y divide-white/10 md:grid-cols-2 md:divide-y-0 lg:grid-cols-3">
              {sonaraSpecs.map((spec, index) => {
                const mdBorderBottom =
                  index < 4 ? "md:border-b md:border-white/10" : "";
                const lgBorderBottom =
                  index < 3
                    ? "lg:border-b lg:border-white/10"
                    : "lg:border-b-0";
                const mdBorderLeft =
                  index % 2 === 1 ? "md:border-l md:border-white/10" : "";
                const lgBorderLeft =
                  index % 3 !== 0
                    ? "lg:border-l lg:border-white/10"
                    : "lg:border-l-0";

                return (
                  <div
                    key={spec.label}
                    className={`flex flex-col justify-between gap-2 p-5 transition-[background-color,box-shadow] duration-200 ${
                      allowHover
                        ? "hover:bg-white/[0.03] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                        : ""
                    } sm:p-6 ${mdBorderBottom} ${lgBorderBottom} ${mdBorderLeft} ${lgBorderLeft}`}
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                      {spec.label}
                    </dt>
                    <dd className="font-display text-base font-bold tracking-[-0.02em] text-white sm:text-lg">
                      {spec.value}
                    </dd>
                    <dd className="text-xs leading-relaxed text-zinc-400">
                      {spec.detail}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
