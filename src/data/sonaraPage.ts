/**
 * sonaraPage.ts - Data teknis dan konten terverifikasi untuk halaman produk Sonara.
 */

export const SONARA_DOWNLOAD_URL =
  "https://www.mediafire.com/file/oeinsgh5xfyxeyr/Sonara.zip/file";

export const SONARA_RELEASE = {
  name: "Sonara",
  creator: "RIFQI.DEV",
  version: "v2.5.5",
  apkFilename: "Sonara-2.5.5.apk",
  archiveFilename: "Sonara.zip",
  apkSize: "~5.2 MB",
  minAndroid: "Android 8.0+",
  distributionLabel: "Sonara.zip (~5.2 MB via MediaFire)",
} as const;

export type SonaraFeatureIconKey =
  | "glass"
  | "audio"
  | "lyrics"
  | "library"
  | "stats"
  | "player";

export interface SonaraFeatureItem {
  code: string;
  icon: SonaraFeatureIconKey;
  title: string;
  description: string;
  tech: string;
}

export const sonaraFeatures: SonaraFeatureItem[] = [
  {
    code: "01",
    icon: "glass",
    title: "OLED Gelap & Liquid Glass",
    description:
      "Latar OLED pekat dengan permukaan kaca tembus pandang, pilihan tiga mode grafis (Tinggi, Seimbang, Hemat Daya), serta warna latar dinamis dari sampul album.",
    tech: "Jetpack Compose",
  },
  {
    code: "02",
    icon: "audio",
    title: "Media3 ExoPlayer & Notifikasi",
    description:
      "Pemutaran audio background stabil dengan kontrol lockscreen penuh, tombol kustom Shuffle dan Favorit di notifikasi, cache audio, dan sleep timer.",
    tech: "Media3 1.5.1",
  },
  {
    code: "03",
    icon: "lyrics",
    title: "Lirik Tersinkron Multi-Sumber",
    description:
      "Lirik time-synced dengan auto-scroll mengikuti progres lagu. Mendukung pencarian otomatis 6 sumber lirik serta penyimpanan cache lokal agar terbuka instan.",
    tech: "Synced LRC",
  },
  {
    code: "04",
    icon: "library",
    title: "Audio Lokal & Pencarian Online",
    description:
      "Memindai koleksi audio perangkat secara otomatis sekaligus menyediakan pencarian dan pemutaran lagu online dalam satu antrean putar yang rapi.",
    tech: "Room Cache",
  },
  {
    code: "05",
    icon: "stats",
    title: "Listening Streak & Recap",
    description:
      "Mencatat riwayat dengar lokal, menghitung streak harian dengan target pencapaian, peringkat Top 50 lagu dan artis, serta halaman Recap untuk dibagikan.",
    tech: "Playback Stats",
  },
  {
    code: "06",
    icon: "player",
    title: "Floating Mini Player & Gestur",
    description:
      "Mini player mengambang dengan gestur geser kiri atau kanan untuk berpindah lagu, teks judul berjalan, dan navigasi cepat Beranda, Cari, Pustaka, serta Kamu.",
    tech: "Gesture UI",
  },
];

export interface SonaraSpecItem {
  label: string;
  value: string;
  detail: string;
}

export const sonaraSpecs: SonaraSpecItem[] = [
  {
    label: "Versi Rilis",
    value: "v2.5.5",
    detail: "Build rilis stabil siap pakai tanpa iklan dan tanpa langganan.",
  },
  {
    label: "Teknologi UI",
    value: "Kotlin & Jetpack Compose",
    detail: "Antarmuka Material 3 native dengan efek Liquid Glass responsif.",
  },
  {
    label: "Mesin Audio",
    value: "AndroidX Media3",
    detail: "Pemutaran background ExoPlayer lengkap dengan kontrol media sistem.",
  },
  {
    label: "Penyimpanan",
    value: "Room Database & Cache",
    detail: "Menyimpan playlist, lagu favorit, riwayat putar, dan cache lirik.",
  },
  {
    label: "Kompatibilitas",
    value: "Android 8.0+",
    detail: "Berjalan ringan pada perangkat Android 8.0 Oreo hingga Android 15.",
  },
  {
    label: "Distribusi",
    value: "Sonara.zip ~5.2 MB",
    detail: "Arsip ZIP via MediaFire berisi berkas instalasi APK native.",
  },
];

export interface SonaraInstallStep {
  step: string;
  title: string;
  instruction: string;
  note: string;
}

export const sonaraInstallSteps: SonaraInstallStep[] = [
  {
    step: "01",
    title: "Unduh File Sonara.zip",
    instruction:
      "Klik tombol Unduh Sonara.zip untuk membuka halaman MediaFire dan simpan arsip Sonara.zip ke penyimpanan HP Android Anda.",
    note: "Ukuran ~5.2 MB",
  },
  {
    step: "02",
    title: "Ekstrak Arsip ZIP",
    instruction:
      "Buka file Sonara.zip menggunakan File Manager bawaan Android atau ZArchiver untuk mengeluarkan berkas APK di dalamnya.",
    note: "Ekstrak sebelum memasang",
  },
  {
    step: "03",
    title: "Izinkan Sumber Tidak Dikenal",
    instruction:
      "Ketuk file APK hasil ekstrak, lalu aktifkan izin Instal aplikasi tidak dikenal (Install unknown apps) pada pengaturan Android jika diminta.",
    note: "Android 8.0+",
  },
  {
    step: "04",
    title: "Pasang & Buka Sonara",
    instruction:
      "Selesaikan instalasi, buka aplikasi Sonara, dan berikan izin akses media/audio agar pustaka musik lokal terbaca optimal.",
    note: "Gratis & Offline-Ready",
  },
];
