import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Optivus - AI Solutions",
  description: "Smart AI integration for smarter, more efficient businesses.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
