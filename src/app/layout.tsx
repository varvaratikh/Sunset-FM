import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: "Sunset FM",
  description: "A motion-rich Next.js portfolio concept for curating a pocket festival lineup.",
  metadataBase: new URL("https://sunset-fm.example")
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
