import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Brilliant School — Mirzaguda",
    short_name: "Brilliant School",
    description: "Brilliant School, Mirzaguda Branch",
    start_url: "/",
    display: "standalone",
    background_color: "#071a35",
    theme_color: "#071a35",
    orientation: "portrait-primary",
    icons: [{ src: "/logo.png", sizes: "any", type: "image/png", purpose: "any maskable" }],
    shortcuts: [
      { name: "Honors", short_name: "Honors", url: "/honors" },
      { name: "Events", short_name: "Events", url: "/events" },
      { name: "Highest Honor", short_name: "Highest Honor", url: "/highest-honor" },
    ],
  };
}
