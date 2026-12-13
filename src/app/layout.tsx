import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sahaay AI — Emergency Intelligence & Multimodal Triage",
  description:
    "Transform chaotic text, photos, screenshots, and voice reports into structured, evidence-separated emergency intelligence and dispatcher-ready action plans.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1220",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-[#0b1220] selection:text-white">
        {children}
      </body>
    </html>
  );
}
