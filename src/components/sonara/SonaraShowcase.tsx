"use client";

import ScrollProgress from "@/components/portfolio/ScrollProgress";
import SonaraTopBar from "./SonaraTopBar";
import SonaraHero from "./SonaraHero";
import SonaraFeaturesGrid from "./SonaraFeaturesGrid";
import SonaraSpecRack from "./SonaraSpecRack";
import SonaraInstallGuide from "./SonaraInstallGuide";
import SonaraFooter from "./SonaraFooter";

export default function SonaraShowcase() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col justify-between overflow-x-clip bg-[#F9F9FB] text-[#09090B]">
      <ScrollProgress />
      <SonaraTopBar />
      <main className="flex-1">
        <SonaraHero />
        <SonaraFeaturesGrid />
        <SonaraSpecRack />
        <SonaraInstallGuide />
      </main>
      <SonaraFooter />
    </div>
  );
}
