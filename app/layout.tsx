import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import "./sections.css";
import "./responsive.css";

export const metadata: Metadata = {
  title: "Ritik Kumar — AI Video Creator & Editor",
  description: "AI storytelling, brand films, and short-form video by Ritik Kumar, a video creator and editor based in Delhi, India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
