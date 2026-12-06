import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quack! — твой маршрут к университету",
  description: "Прототип помощника для выбора программы и подготовки к поступлению.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body>{children}</body></html>;
}

