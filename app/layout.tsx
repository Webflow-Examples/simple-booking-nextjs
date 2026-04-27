import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simple Booking",
  description: "A minimal booking engine template, deployable in one click.",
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
