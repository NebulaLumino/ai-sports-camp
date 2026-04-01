import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Sports Camp Creator",
  description: "Design and plan comprehensive youth and elite sports camps and training programs",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white min-h-screen">{children}</body>
    </html>
  );
}
