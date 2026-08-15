import type { Metadata } from "next";
import "./globals.css";
import "./animations.css";

export const metadata: Metadata = {
  title: "Brilliant School — Mirzaguda Branch",
  description:
    "Brilliant School, Mirzaguda Branch — an SSC school focused on learning, character, confidence and opportunity.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
