"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SONARA_DOWNLOAD_URL, SONARA_RELEASE } from "@/data/sonaraPage";
import { SPRING_SNAPPY, SPRING_TAP } from "@/lib/motion";
import SonaraBrandLogo from "./SonaraBrandLogo";

const NAV_LINKS = [
  { label: "Fitur", href: "#fitur" },
  { label: "Spesifikasi", href: "#spesifikasi" },
  { label: "Cara Pasang", href: "#cara-pasang" },
] as const;

export default function SonaraTopBar() {
  const shouldReduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/90 bg-[#F9F9FB]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 text-sm font-extrabold tracking-[-0.03em] text-[#09090B] transition-opacity hover:opacity-80"
          >
            <SonaraBrandLogo size={28} />
            <span>{SONARA_RELEASE.name}</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#52525B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
            <span>{SONARA_RELEASE.version}</span>
          </span>
        </div>

        <nav
          aria-label="Navigasi Sonara"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex min-h-[44px] items-center px-3.5 text-xs font-medium text-[#52525B] transition-colors hover:text-[#09090B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <motion.a
            href={SONARA_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={shouldReduce ? undefined : { y: -1 }}
            whileTap={shouldReduce ? undefined : { y: 1, scale: 0.985 }}
            transition={SPRING_TAP}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#09090B] px-3 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 sm:px-4"
          >
            <span className="sm:hidden">Unduh ZIP</span>
            <span className="hidden sm:inline">Unduh Sonara.zip</span>
            <span aria-hidden>↗</span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-sonara-nav"
            aria-label={menuOpen ? "Tutup menu" : "Menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-zinc-200 bg-white text-[#09090B] transition-colors hover:bg-zinc-50 md:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-sonara-nav"
            aria-label="Menu navigasi mobile"
            initial={{ opacity: 0, y: shouldReduce ? 0 : -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduce ? 0 : -6 }}
            transition={shouldReduce ? { duration: 0 } : SPRING_SNAPPY}
            className="border-t border-zinc-200/90 bg-white px-4 py-2 md:hidden"
          >
            <div className="flex flex-col divide-y divide-zinc-100">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between text-sm font-medium text-[#52525B] transition-colors hover:text-[#09090B]"
                >
                  <span>{item.label}</span>
                  <span aria-hidden className="font-mono text-xs text-[#71717A]">
                    →
                  </span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
