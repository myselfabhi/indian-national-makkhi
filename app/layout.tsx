import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Indian National Makkhi — A Buzz for Bharat",
  description:
    "Official site of the Indian National Makkhi (INM). Persistent. Pesky. Impossible to ignore. The only party that won't sit still while Bharat waits — and the only swat the Cockroach Janta Party fears.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="noise">{children}</body>
    </html>
  );
}
