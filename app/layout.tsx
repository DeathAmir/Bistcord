import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bistcord — Hang out, together",
  description: "A familiar place to talk, play, and hang out.",
  applicationName: "Bistcord"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}