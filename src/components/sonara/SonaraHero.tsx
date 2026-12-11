"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Download } from "lucide-react";
import Magnetic from "@/components/portfolio/Magnetic";
import MobileStage from "@/components/portfolio/MobileStage";
import { SONARA_DOWNLOAD_URL, SONARA_RELEASE } from "@/data/sonaraPage";
import {
  EDITORIAL_EASE,
  SPRING_SCROLL_3D,
  SPRING_TAP,
  SPRING_TILT,
  createStaggerContainer,
  editorialRise,
  useFinePointer,
} from "@/lib/motion";

const heroContainer = createStaggerContainer(0.08, 0.04);

const CAPABILITY_PHRASES = [
  "Antarmuka OLED & Liquid Glass",
  "Audio Engine Media3 ExoPlayer",
  "Lirik Tersinkron Multi-Sumber",
] as const;

const METADATA_ITEMS = [
  SONARA_RELEASE.version,
  SONARA_RELEASE.apkSize,
  SONARA_RELEASE.minAndroid,
  "Gratis & Tanpa Iklan",
] as const;

function KineticCylinderSubtitle() {
  const shouldReduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduce) return;

    let timerId: number | null = null;
    const startCycle = () => {
      if (timerId !== null || document.hidden) return;
      timerId = window.setInterval(() => {
        if (!document.hidden) {
          setIndex((prev) => (prev + 1) % CAPABILITY_PHRASES.length);
        }
      }, 3000);
    };
    const stopCycle = () => {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    };
    const onVisibility = () => {
      if (document.hidden) stopCycle();
      else startCycle();
    };

    startCycle();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stopCycle();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [shouldReduce]);

  return (
    <div
      style={shouldReduce ? undefined : { perspective: "600px" }}
      className="relative mt-3 h-8 overflow-hidden sm:h-9"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={CAPABILITY_PHRASES[index]}
          initial={
            shouldReduce
              ? { opacity: 0 }
              : { rotateX: -85, y: 10, opacity: 0 }
          }
          animate={
            shouldReduce
              ? { opacity: 1 }
              : { rotateX: 0, y: 0, opacity: 1 }
          }
          exit={
            shouldReduce
              ? { opacity: 0 }
              : { rotateX: 85, y: -10, opacity: 0 }
          }
          transition={
            shouldReduce
              ? { duration: 0.15 }
              : { duration: 0.44, ease: EDITORIAL_EASE }
          }
          style={
            shouldReduce
              ? undefined
              : {
                  transformOrigin: "50% 50% -12px",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }
          }
          className="font-display text-[clamp(1.2rem,2.4vw,1.65rem)] font-bold leading-8 tracking-[-0.025em] text-[#52525B] sm:leading-9 will-change-transform"
        >
          {CAPABILITY_PHRASES[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export default function SonaraHero() {
  const shouldReduce = useReducedMotion();
  const allowTilt = useFinePointer();
  const [isDesktop, setIsDesktop] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, SPRING_SCROLL_3D);
  const copyScrollY = useTransform(smoothScroll, [0, 1], [0, -20]);
  const copyScrollRotateX = useTransform(smoothScroll, [0, 1], [0, 5]);
  const phoneScrollY = useTransform(smoothScroll, [0, 1], [0, -14]);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, SPRING_TILT);
  const rotateY = useSpring(tiltY, SPRING_TILT);

  const handleTiltMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!allowTilt || shouldReduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(nx * 12);
    tiltX.set(-ny * 12);
  };

  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-x-clip border-b border-zinc-200/90 bg-[#F9F9FB]"
    >
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
        <motion.div
          variants={heroContainer}
          initial={shouldReduce ? false : "hidden"}
          animate="visible"
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10"
        >
          <motion.div
            style={
              shouldReduce || !isDesktop
                ? undefined
                : {
                    y: copyScrollY,
                    rotateX: copyScrollRotateX,
                    transformPerspective: 1000,
                  }
            }
            className="lg:col-span-6 will-change-transform"
          >
            <motion.div
              variants={editorialRise}
              className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-1.5 font-mono text-[11px] font-medium tracking-wide text-[#52525B]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
              <span>
                NATIVE ANDROID MUSIC PLAYER • BY {SONARA_RELEASE.creator}
              </span>
            </motion.div>

            <motion.h1
              variants={editorialRise}
              className="mt-6 font-display text-[clamp(3.4rem,7.8vw,5.75rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-[#09090B]"
            >
              Sonara.
            </motion.h1>

            <motion.div variants={editorialRise}>
              <KineticCylinderSubtitle />
            </motion.div>

            <motion.p
              variants={editorialRise}
              className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#52525B] sm:text-base"
            >
              Pemutar musik Android native berbasis Kotlin, Jetpack Compose, dan
              Media3 ExoPlayer untuk pemutaran audio lokal maupun pencarian lagu
              online secara presisi. Dirancang dengan lirik tersinkron
              multi-sumber, playlist lokal Room, dan kontrol notifikasi penuh.
            </motion.p>

            <motion.div
              variants={editorialRise}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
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

              <motion.a
                href="#cara-pasang"
                whileHover={shouldReduce ? undefined : { y: -1.5 }}
                whileTap={shouldReduce ? undefined : { y: 1.5, scale: 0.985 }}
                transition={SPRING_TAP}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-zinc-200 border-b-[3px] border-b-zinc-300 bg-white px-6 text-xs font-semibold text-[#09090B] transition-colors hover:border-zinc-300 hover:bg-zinc-50 sm:text-sm"
              >
                <span>Cara Pasang</span>
                <span aria-hidden>↓</span>
              </motion.a>
            </motion.div>

            <motion.div
              variants={editorialRise}
              className="mt-7 flex flex-wrap items-center gap-y-2 border-t border-zinc-200/90 pt-5 font-mono text-xs text-[#71717A]"
            >
              {METADATA_ITEMS.map((item, idx) => (
                <span key={item} className="inline-flex items-center">
                  {idx > 0 && (
                    <span
                      aria-hidden
                      className="mx-3 h-3 w-px bg-zinc-200"
                    />
                  )}
                  <span className={idx === 0 ? "font-medium text-[#09090B]" : undefined}>
                    {item}
                  </span>
                </span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={editorialRise}
            style={{
              y: shouldReduce || !isDesktop ? 0 : phoneScrollY,
            }}
            className="relative flex flex-col items-center lg:col-span-6"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-4 -z-10 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, rgba(9, 9, 11, 0.06), transparent 68%)",
              }}
            />

            <motion.div
              onMouseMove={
                allowTilt && !shouldReduce ? handleTiltMove : undefined
              }
              onMouseLeave={
                allowTilt && !shouldReduce ? resetTilt : undefined
              }
              style={
                allowTilt && !shouldReduce
                  ? {
                      rotateX,
                      rotateY,
                      transformPerspective: 1100,
                    }
                  : { transformPerspective: 1100 }
              }
              className="relative w-full will-change-transform"
            >
              <MobileStage tiltX={rotateX} tiltY={rotateY} />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
