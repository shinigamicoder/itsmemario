import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mario E-commerce Dashboard",
  description: "E-commerce dashboard with User, Admin, and Developer interfaces",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
