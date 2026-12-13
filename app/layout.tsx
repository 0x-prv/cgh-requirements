import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chinese General Hospital – Requirements",
  description:
    "Requirements sa paghingi ng tulong pinansyal: out-patient, in-patient at promissory note.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b5d4b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fil">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
