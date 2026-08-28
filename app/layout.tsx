import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import "./animations.css";
import "./premium-ui.css";
import "./settings.css";
import "./theme-lab.css";
import "./omniverse-theme.css";
import "./finder.css";
import "./scroll-motion.css";
import "./boot.css";
import "./windowed.css";
import "./ui-scale.css";
import BootSplash from "../components/BootSplash";
import MotionEnhancer from "../components/MotionEnhancer";
import PageTransition from "../components/PageTransition";
import SiteSettings from "../components/SiteSettings";
import SiteFinder from "../components/SiteFinder";
import WindowedMode from "../components/WindowedMode";
import UiScaleControl from "../components/UiScaleControl";
import ThemeLabBridge from "../components/ThemeLabBridge";
import AdminAssist from "../components/AdminAssist";
import UniversalControlCenter from "../components/UniversalControlCenter";
import { SESSION_COOKIE, verifySession } from "../lib/auth";

export const metadata: Metadata = {
  title: "Brilliant School — Mirzaguda Branch",
  description:
    "Brilliant School, Mirzaguda Branch — an SSC school focused on learning, character, confidence and opportunity.",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#071a35",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = verifySession((await cookies()).get(SESSION_COOKIE)?.value);

  return (
    <html lang="en">
      <body>
        <BootSplash />
        <PageTransition />
        <MotionEnhancer />
        <SiteFinder />
        <SiteSettings />
        <ThemeLabBridge />
        <UiScaleControl />
        <WindowedMode />
        <UniversalControlCenter admin={Boolean(session)} />
        {children}
        {session && <AdminAssist role={session.role} />}
      </body>
    </html>
  );
}
