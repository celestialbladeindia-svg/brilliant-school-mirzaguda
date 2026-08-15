import { readFileSync } from "node:fs";
import { join } from "node:path";

export type SiteRegistry = {
  school: { name: string; branch: string; tagline: string; curriculum: string; medium: string; languages: string[]; phone: string; email: string; address: string };
  socials: { label: string; handle: string; href: string }[];
  activities: string[];
  gallery: { label: string; image: string; alt?: string }[];
  houses: { id: string; name: string; description?: string; captain?: string; viceCaptain?: string }[];
};

const fallback: SiteRegistry = {
  school: { name: "Brilliant School", branch: "Mirzaguda Branch", tagline: "Knowledge is Power", curriculum: "SSC", medium: "English Medium", languages: ["Hindi", "Telugu", "English"], phone: "", email: "", address: "" },
  socials: [], activities: [], gallery: [], houses: []
};

export function readSiteRegistry(): SiteRegistry {
  try {
    const file = join(process.cwd(), "data", "site-content.json");
    const parsed = JSON.parse(readFileSync(file, "utf8"));
    const value = parsed.content && typeof parsed.content === "string" ? JSON.parse(parsed.content) : parsed;
    return { ...fallback, ...value, school: { ...fallback.school, ...(value.school || {}) }, houses: Array.isArray(value.houses) ? value.houses : [] };
  } catch { return fallback; }
}
