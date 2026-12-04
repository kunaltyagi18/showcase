import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARTXSITE — Where spaces tell stories",
  description: "ARTXSITE offers art consultancy and spatial storytelling for hospitality and corporate spaces.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
