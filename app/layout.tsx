import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Bistcord — فضای گفتگوی ایرانی",
  description: "یک فضای اجتماعی فارسی برای گفتگو، دوستی، بازی و ساختن انجمن‌ها.",
  applicationName: "Bistcord"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
