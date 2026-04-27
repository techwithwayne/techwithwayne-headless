import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tech With Wayne",
  description: "Headless Tech With Wayne test site.",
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
