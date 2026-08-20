import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cloud Deployment Dashboard",
  description:
    "A Cloud Computing assignment project demonstrating deployment of a Next.js application using Docker and AWS EC2.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased selection:bg-accent/30">{children}</body>
    </html>
  );
}
