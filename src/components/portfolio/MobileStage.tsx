"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Battery, Wifi } from "lucide-react";
import { sonaraTracks, type SonaraTrack } from "@/data/sonara";
import {
  SPRING_SCROLL_3D,
  SPRING_TAP,
  useFinePointer,
} from "@/lib/motion";
import SonaraApp, {
  type SonaraEqMode,
  type SonaraTab,
  type SonaraView,
} from "./SonaraApp";

interface YTPlayerInstance {
  loadVideoById: (options: { videoId: string; startSeconds?: number }) => void;
  cueVideoById: (options: { videoId: string; startSeconds?: number }) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTWindow extends Window {
  YT?: {
    Player: new (
      element: HTMLElement | string,
      options: {
        width?: number;
        height?: number;
        videoId?: string;
        playerVars?: Record<string, string | number>;
        events?: {
          onReady?: (event: { target: YTPlayerInstance }) => void;
          onStateChange?: (event: {
            data: number;
            target: YTPlayerInstance;
          }) => void;
          onError?: () => void;
        };
      }
    ) => YTPlayerInstance;
  };
  onYouTubeIframeAPIReady?: () => void;
}

let ytApiPromise: Promise<void> | null = null;

function ensureYouTubeIframeApi(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  const win = window as YTWindow;
  if (win.YT?.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<void>((resolve) => {
    const previousReady = win.onYouTubeIframeAPIReady;
    win.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      resolve();
    };

    if (!document.querySelector('script[data-sonara-yt="1"]')) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.dataset.sonaraYt = "1";
      script.onerror = () => {
        ytApiPromise = null;
        resolve();
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

function useAndroidClock() {
  const [time, setTime] = useState("09:41");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now
          .toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })
          .replace(".", ":")
      );
    };
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
}

function AndroidSignalBars() {
  return (
    <span aria-hidden className="flex items-end gap-[1.5px]">
      {[3, 5, 7, 9].map((height) => (
        <span
          key={height}
          style={{ height }}
          className="w-[1.5px] rounded-sm bg-white/90"
        />
      ))}
    </span>
  );
}

function AndroidStatusBar({ time }: { time: string }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex h-[34px] select-none items-center justify-between px-4 text-[9px] font-semibold text-white/90">
      <span className="tabular-nums tracking-tight">{time}</span>

      <span
        aria-hidden
        className="relative flex h-[11px] w-[11px] items-center justify-center rounded-full bg-[#090B10] ring-1 ring-white/15"
      >
        <span className="h-[5px] w-[5px] rounded-full bg-[radial-gradient(circle_at_35%_35%,#64748B_0%,#1E293B_55%,#020617_100%)]" />
      </span>

      <span className="flex items-center gap-1">
        <AndroidSignalBars />
        <Wifi className="h-2.5 w-2.5" strokeWidth={1.6} />
        <Battery className="h-3 w-3" strokeWidth={1.6} />
      </span>
    </div>
  );
}

type QuickScreenId = "beranda" | "now-playing" | "lyrics" | "cari";

const SCREEN_SEGMENTS: { id: QuickScreenId; code: string; label: string }[] = [
  { id: "beranda", code: "01", label: "Beranda" },
  { id: "now-playing", code: "02", label: "Player" },
  { id: "lyrics", code: "03", label: "Lirik" },
  { id: "cari", code: "04", label: "Cari" },
];

const DEFAULT_TRACK_INDEX = Math.max(
  0,
  sonaraTracks.findIndex((track) => track.id === "rumahsakit_panasea")
);

interface MobileStageProps {
  tiltX?: MotionValue<number>;
  tiltY?: MotionValue<number>;
}

export default function MobileStage({
  tiltX,
  tiltY,
}: MobileStageProps = {}) {
  const shouldReduce = useReducedMotion();
  const allowGlare = useFinePointer();
  const time = useAndroidClock();
  const fallbackZero = useMotionValue(0);
  const activeTiltX = tiltX ?? fallbackZero;
  const activeTiltY = tiltY ?? fallbackZero;

  const [tracks, setTracks] = useState<SonaraTrack[]>(() => sonaraTracks);
  const [trackIndex, setTrackIndex] = useState(DEFAULT_TRACK_INDEX);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(true);
  const [audioEngaged, setAudioEngaged] = useState(false);
  const [progress, setProgress] = useState(23);
  const [liveDuration, setLiveDuration] = useState<number | null>(null);
  const [volume, setVolume] = useState(76);
  const [eqMode] = useState<SonaraEqMode>("Flat");
  const [sonaraTab, setSonaraTab] = useState<SonaraTab>("beranda");
  const [sonaraView, setSonaraView] = useState<SonaraView>("tabs");

  const phoneStageRef = useRef<HTMLDivElement | null>(null);
  const ytMountRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const loadedVideoIdRef = useRef<string | null>(null);
  const isPlayingRef = useRef(isPlaying);
  const volumeRef = useRef(volume);
  const nextTrackRef = useRef<() => void>(() => {});

  const { scrollYProgress: phoneScrollProgress } = useScroll({
    target: phoneStageRef,
    offset: ["start end", "end start"],
  });
  const smoothPhoneScroll = useSpring(phoneScrollProgress, SPRING_SCROLL_3D);
  const mobileBezelRotateY = useTransform(
    smoothPhoneScroll,
    [0, 0.5, 1],
    [-5, 0, 4]
  );
  const mobileBezelRotateX = useTransform(
    smoothPhoneScroll,
    [0, 0.5, 1],
    [5, 0, -5]
  );
  const mobileBezelScale = useTransform(
    smoothPhoneScroll,
    [0, 0.45, 1],
    [0.98, 1, 0.96]
  );
  const mobileGlareX = useTransform(smoothPhoneScroll, [0, 1], [-120, 120]);
  const mobileGlareOpacity = useTransform(
    smoothPhoneScroll,
    [0.08, 0.45, 0.85],
    [0, 0.6, 0]
  );

  // Grounded 3D contact shadow responds inversely to pointer tilt & scroll pitch
  const shadowOffsetX = useTransform(
    [activeTiltY, mobileBezelRotateY],
    ([ptrY, scrY]) =>
      allowGlare ? -((ptrY as number) * 2.2) : -((scrY as number) * 1.8)
  );
  const shadowScaleX = useTransform(
    [activeTiltX, mobileBezelRotateX],
    ([ptrX, scrX]) => {
      const pitch = allowGlare ? (ptrX as number) : (scrX as number);
      return Math.max(0.88, Math.min(1.08, 1 - pitch * 0.012));
    }
  );
  const shadowOpacity = useTransform(
    [activeTiltX, mobileBezelRotateX],
    ([ptrX, scrX]) => {
      const pitch = Math.abs(allowGlare ? (ptrX as number) : (scrX as number));
      return Math.max(0.55, 0.88 - pitch * 0.03);
    }
  );

  const glareX = useMotionValue(50);
  const glareY = useMotionValue(25);
  const glareOpacityRaw = useMotionValue(0);
  const smoothGlareX = useSpring(glareX, { stiffness: 180, damping: 24 });
  const smoothGlareY = useSpring(glareY, { stiffness: 180, damping: 24 });
  const smoothGlareOpacity = useSpring(glareOpacityRaw, {
    stiffness: 200,
    damping: 26,
  });
  const glareBackground = useMotionTemplate`linear-gradient(125deg, transparent 22%, rgba(255,255,255,0.06) 44%, rgba(255,255,255,0.14) 50%, transparent 66%), radial-gradient(240px circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(255,255,255,0.14), transparent 72%)`;

  const currentTrack = tracks[trackIndex] ?? sonaraTracks[0];
  const duration =
    liveDuration && liveDuration > 0 ? liveDuration : currentTrack.duration;
  const effectiveTrack: SonaraTrack =
    duration === currentTrack.duration
      ? currentTrack
      : { ...currentTrack, duration };
  const activeVideoId = currentTrack.youtubeVideoId ?? null;
  const activeVideoIdRef = useRef<string | null>(activeVideoId);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    volumeRef.current = volume;
    if (ytReadyRef.current && ytPlayerRef.current) {
      try {
        ytPlayerRef.current.setVolume(volume);
      } catch {
        // Ignore transient player volume errors
      }
    }
  }, [volume]);

  useEffect(() => {
    activeVideoIdRef.current = activeVideoId;
    setLiveDuration(null);
  }, [activeVideoId]);

  useEffect(() => {
    nextTrackRef.current = () => {
      setTrackIndex((value) => (value + 1) % tracks.length);
      setProgress(0);
      setLiveDuration(null);
      setHasStarted(true);
      setAudioEngaged(true);
    };
  }, [tracks.length]);

  useEffect(() => {
    if (!audioEngaged || ytPlayerRef.current || !ytMountRef.current) return;
    const initialVideoId = activeVideoIdRef.current;
    if (!initialVideoId) return;

    let cancelled = false;
    ensureYouTubeIframeApi().then(() => {
      if (cancelled || ytPlayerRef.current || !ytMountRef.current) return;
      const YT = (window as YTWindow).YT;
      if (!YT?.Player) return;

      loadedVideoIdRef.current = initialVideoId;
      ytPlayerRef.current = new YT.Player(ytMountRef.current, {
        width: 200,
        height: 200,
        videoId: initialVideoId,
        playerVars: {
          autoplay: isPlayingRef.current ? 1 : 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            ytReadyRef.current = true;
            event.target.setVolume(volumeRef.current);
            const targetId = activeVideoIdRef.current;
            if (targetId && targetId !== loadedVideoIdRef.current) {
              loadedVideoIdRef.current = targetId;
              if (isPlayingRef.current) {
                event.target.loadVideoById({ videoId: targetId, startSeconds: 0 });
              } else {
                event.target.cueVideoById({ videoId: targetId, startSeconds: 0 });
              }
            } else if (isPlayingRef.current) {
              event.target.playVideo();
            }
          },
          onStateChange: (event) => {
            if (cancelled) return;
            if (event.data === 0) {
              nextTrackRef.current();
            } else if (event.data === 1) {
              const dur = event.target.getDuration?.() ?? 0;
              if (dur > 0 && Number.isFinite(dur)) {
                setLiveDuration(Math.round(dur));
              }
            }
          },
          onError: () => {
            // Keep visual player responsive if a track cannot embed
          },
        },
      });
    });

    return () => {
      cancelled = true;
    };
  }, [audioEngaged]);

  useEffect(() => {
    return () => {
      ytReadyRef.current = false;
      try {
        ytPlayerRef.current?.destroy();
      } catch {
        // Ignore cleanup errors
      }
      ytPlayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!ytReadyRef.current || !ytPlayerRef.current || !activeVideoId) return;
    if (loadedVideoIdRef.current === activeVideoId) return;
    loadedVideoIdRef.current = activeVideoId;
    try {
      if (isPlayingRef.current) {
        ytPlayerRef.current.loadVideoById({
          videoId: activeVideoId,
          startSeconds: 0,
        });
      } else {
        ytPlayerRef.current.cueVideoById({
          videoId: activeVideoId,
          startSeconds: 0,
        });
      }
    } catch {
      // Ignore transient player state error
    }
  }, [activeVideoId]);

  useEffect(() => {
    if (!ytReadyRef.current || !ytPlayerRef.current) return;
    try {
      if (isPlaying) {
        ytPlayerRef.current.playVideo();
      } else {
        ytPlayerRef.current.pauseVideo();
      }
    } catch {
      // Ignore transient player state error
    }
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      const player = ytPlayerRef.current;
      if (ytReadyRef.current && player && player.getPlayerState?.() === 1) {
        const cur = player.getCurrentTime?.() ?? 0;
        const dur = player.getDuration?.() ?? 0;
        if (dur > 0 && Number.isFinite(dur)) {
          setLiveDuration(Math.round(dur));
          setProgress(Math.min(100, (cur / dur) * 100));
          return;
        }
      }
      setProgress((value) => Math.min(100, value + (100 / duration) * 0.4));
    }, 400);
    return () => window.clearInterval(timer);
  }, [duration, isPlaying]);

  useEffect(() => {
    if (progress < 100) return;
    setTrackIndex((value) => (value + 1) % tracks.length);
    setProgress(0);
    setLiveDuration(null);
  }, [progress, tracks.length]);

  const togglePlay = () => {
    setHasStarted(true);
    setAudioEngaged(true);
    setIsPlaying((value) => !value);
  };

  const selectTrack = (index: number) => {
    setTrackIndex(index);
    setProgress(0);
    setLiveDuration(null);
    setHasStarted(true);
    setAudioEngaged(true);
    setIsPlaying(true);
  };

  const selectOnlineTrack = (track: SonaraTrack) => {
    const existingIdx = tracks.findIndex((entry) => entry.id === track.id);
    if (existingIdx >= 0) {
      setTrackIndex(existingIdx);
    } else {
      const nextIdx = tracks.length;
      setTracks((prev) => [...prev, track]);
      setTrackIndex(nextIdx);
    }
    setProgress(0);
    setLiveDuration(null);
    setHasStarted(true);
    setAudioEngaged(true);
    setIsPlaying(true);
  };

  const nextTrack = () => {
    setTrackIndex((value) => (value + 1) % tracks.length);
    setProgress(0);
    setLiveDuration(null);
    setHasStarted(true);
    setAudioEngaged(true);
  };

  const previousTrack = () => {
    setTrackIndex((value) => (value - 1 + tracks.length) % tracks.length);
    setProgress(0);
    setLiveDuration(null);
    setHasStarted(true);
    setAudioEngaged(true);
  };

  const handleSeek = (nextProgress: number) => {
    setProgress(nextProgress);
    setAudioEngaged(true);
    const player = ytPlayerRef.current;
    if (ytReadyRef.current && player) {
      try {
        const dur = player.getDuration?.() || duration;
        player.seekTo((nextProgress / 100) * dur, true);
      } catch {
        // Ignore seek errors while loading
      }
    }
  };

  const stepVolume = (delta: number) => {
    setVolume((v) => Math.max(0, Math.min(100, v + delta)));
  };

  const handleScreenMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!allowGlare || shouldReduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    glareX.set(((event.clientX - rect.left) / rect.width) * 100);
    glareY.set(((event.clientY - rect.top) / rect.height) * 100);
    glareOpacityRaw.set(1);
  };

  const handleScreenMouseLeave = () => {
    glareOpacityRaw.set(0);
  };

  const activeScreenPill: QuickScreenId =
    sonaraView === "now-playing"
      ? "now-playing"
      : sonaraView === "lyrics"
        ? "lyrics"
        : sonaraTab === "cari"
          ? "cari"
          : "beranda";

  const handleQuickScreenSwitch = (id: QuickScreenId) => {
    if (id === "now-playing") {
      setSonaraView("now-playing");
    } else if (id === "lyrics") {
      setSonaraView("lyrics");
    } else if (id === "cari") {
      setSonaraView("tabs");
      setSonaraTab("cari");
    } else {
      setSonaraView("tabs");
      setSonaraTab("beranda");
    }
  };

  return (
    <div
      ref={phoneStageRef}
      className="relative mx-auto w-full max-w-[330px]"
    >
      <motion.div
        onMouseMove={
          allowGlare && !shouldReduce ? handleScreenMouseMove : undefined
        }
        onMouseLeave={
          allowGlare && !shouldReduce ? handleScreenMouseLeave : undefined
        }
        style={
          !allowGlare && !shouldReduce
            ? {
                rotateX: mobileBezelRotateX,
                rotateY: mobileBezelRotateY,
                scale: mobileBezelScale,
                transformPerspective: 1100,
              }
            : undefined
        }
        className="relative mx-auto w-[280px] sm:w-[310px] lg:w-[296px] xl:w-[310px] will-change-transform"
      >
        {/* Android side volume & power hardware keys */}
        <motion.button
          type="button"
          onClick={() => stepVolume(10)}
          whileTap={shouldReduce ? undefined : { x: -1.5 }}
          aria-label="Naikkan volume"
          className="pointer-events-auto absolute -right-[3px] top-[104px] z-30 h-11 w-[4px] rounded-r-full bg-gradient-to-b from-[#64748B] to-[#334155]"
        />
        <motion.button
          type="button"
          onClick={() => stepVolume(-10)}
          whileTap={shouldReduce ? undefined : { x: -1.5 }}
          aria-label="Turunkan volume"
          className="pointer-events-auto absolute -right-[3px] top-[156px] z-30 h-11 w-[4px] rounded-r-full bg-gradient-to-b from-[#64748B] to-[#334155]"
        />
        <motion.button
          type="button"
          onClick={() => setSonaraView("tabs")}
          whileTap={shouldReduce ? undefined : { x: -1.5 }}
          aria-label="Tombol daya Android"
          className="pointer-events-auto absolute -right-[3px] top-[214px] z-30 h-9 w-[4px] rounded-r-full bg-gradient-to-b from-[#475569] to-[#1E293B]"
        />

        {/* Sleek Android Titanium/Obsidian Bezel (strict pointer-events-none on decorative chrome) */}
        <div className="pointer-events-none relative rounded-[38px] border border-[#94A3B8]/40 bg-[linear-gradient(145deg,#475569_0%,#1E293B_24%,#090D16_65%,#334155_100%)] p-[2px] shadow-[0_32px_64px_-16px_rgba(15,23,42,0.28)]">
          <div className="pointer-events-none relative rounded-[36px] bg-[#06070B] p-[5px] ring-1 ring-white/10">
            <div className="pointer-events-none relative isolate aspect-[9/19.5] overflow-clip rounded-[31px] bg-[#06060A]">
              <AndroidStatusBar time={time} />

              <div
                data-sonara-screen="true"
                className="pointer-events-auto relative z-20 h-full w-full touch-auto"
              >
                <SonaraApp
                  tracks={tracks.map((entry, idx) =>
                    idx === trackIndex ? effectiveTrack : entry
                  )}
                  trackIndex={trackIndex}
                  isPlaying={isPlaying}
                  progress={progress}
                  hasStarted={hasStarted}
                  tab={sonaraTab}
                  view={sonaraView}
                  eqMode={eqMode}
                  volume={volume}
                  onVolumeChange={setVolume}
                  onTabChange={setSonaraTab}
                  onTogglePlay={togglePlay}
                  onSelectTrack={selectTrack}
                  onSelectOnlineTrack={selectOnlineTrack}
                  onNext={nextTrack}
                  onPrev={previousTrack}
                  onOpenNowPlaying={() => setSonaraView("now-playing")}
                  onBackToTabs={() => setSonaraView("tabs")}
                  onToggleLyrics={() =>
                    setSonaraView((view) =>
                      view === "lyrics" ? "now-playing" : "lyrics"
                    )
                  }
                  onSeek={handleSeek}
                />
              </div>

              <div
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 -z-10 h-[200px] w-[200px] overflow-hidden opacity-0"
              >
                <div ref={ytMountRef} />
              </div>

              {allowGlare && !shouldReduce && (
                <motion.div
                  aria-hidden
                  style={{
                    background: glareBackground,
                    opacity: smoothGlareOpacity,
                  }}
                  className="pointer-events-none absolute inset-0 z-40"
                />
              )}

              {!allowGlare && !shouldReduce && (
                <motion.div
                  aria-hidden
                  style={{
                    x: mobileGlareX,
                    opacity: mobileGlareOpacity,
                  }}
                  className="pointer-events-none absolute inset-0 z-40 bg-[linear-gradient(122deg,transparent_28%,rgba(255,255,255,0.14)_48%,rgba(255,255,255,0.04)_56%,transparent_72%)] will-change-transform"
                />
              )}

              {/* Android Bottom Gesture Navigation Pill */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 flex h-4 items-center justify-center pb-1">
                <button
                  type="button"
                  onClick={() => {
                    if (sonaraView !== "tabs") {
                      setSonaraView("tabs");
                    } else if (sonaraTab !== "beranda") {
                      setSonaraTab("beranda");
                    }
                  }}
                  aria-label="Navigasi gestur Android ke Beranda"
                  className="pointer-events-auto flex h-4 w-24 items-center justify-center"
                >
                  <span className="h-[3px] w-20 rounded-full bg-white/75 transition-opacity hover:bg-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Grounded 3D Studio Floor Contact Shadow */}
        <motion.div
          aria-hidden
          style={
            shouldReduce
              ? undefined
              : {
                  x: shadowOffsetX,
                  scaleX: shadowScaleX,
                  opacity: shadowOpacity,
                }
          }
          className="pointer-events-none mx-auto mt-3 h-5 w-[210px] rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(9,9,11,0.28)_0%,rgba(9,9,11,0.10)_48%,transparent_75%)] blur-[5px] will-change-transform"
        />
      </motion.div>

      {/* 4-Segment Hardware Screen Control Bar with sliding obsidian indicator */}
      <div
        role="tablist"
        aria-label="Pilih tampilan layar Sonara"
        className="mt-3 grid w-full max-w-[330px] grid-cols-4 divide-x divide-zinc-200 overflow-hidden rounded-md border border-zinc-200 bg-white"
      >
        {SCREEN_SEGMENTS.map((segment) => {
          const isActive = activeScreenPill === segment.id;
          return (
            <motion.button
              key={segment.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              whileTap={shouldReduce ? undefined : { scale: 0.97 }}
              transition={SPRING_TAP}
              onClick={() => handleQuickScreenSwitch(segment.id)}
              className="relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-center transition-colors hover:bg-zinc-50"
            >
              {isActive && (
                <motion.span
                  layoutId="sonaraScreenActivePill"
                  transition={
                    shouldReduce
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 bg-[#09090B]"
                />
              )}
              <span
                className={`relative z-10 font-mono text-[9px] leading-none transition-colors ${
                  isActive ? "text-[#DC2626]" : "text-[#71717A]"
                }`}
              >
                {segment.code}
              </span>
              <span
                className={`relative z-10 text-[11px] font-semibold leading-tight transition-colors ${
                  isActive ? "text-white" : "text-[#52525B]"
                }`}
              >
                {segment.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
