import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Selected Work",
  description: "An interactive collection of selected design work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
