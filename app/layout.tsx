import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MyApp Starter",
  description: "Minimal Next.js starter with Supabase and Vercel support."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
