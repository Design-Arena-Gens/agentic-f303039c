import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tech Resolutions 2025",
  description: "Create your tech goals video for the new year",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
