import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Guangzhou Day Trip Planner",
  description: "Curated one-day travel itinerary highlighting Guangzhou's must-see spots."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
