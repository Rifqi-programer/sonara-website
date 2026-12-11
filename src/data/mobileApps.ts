/**
 * mobileApps.ts - Registry aplikasi Sonara untuk pratinjau Android interaktif.
 */

export type MobileAppId = "sonara";

export interface MobileAppEntry {
  id: MobileAppId;
  name: string;
  shortName: string;
  version: string;
  tagline: string;
  iconSrc?: string;
  repoUrl: string;
}

export const mobileApps: MobileAppEntry[] = [
  {
    id: "sonara",
    name: "Sonara",
    shortName: "Sonara",
    version: "v2.5.5",
    tagline:
      "Pemutar musik Android native dengan tema OLED Liquid Glass dan lirik tersinkron.",
    iconSrc: "/apps/sonara-icon.png",
    repoUrl: "https://github.com/Rifqi-programer",
  },
];

export function getMobileApp(id: string | null) {
  return mobileApps.find((app) => app.id === id);
}
