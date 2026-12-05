import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Softora — Software built around your needs",
    template: "%s | Softora",
  },
  description:
    "Practical ready-made tools and thoughtfully built custom software for growing businesses.",
  applicationName: "Softora",
  keywords: ["small business software", "custom software", "business tools", "workflow software"],
  openGraph: {
    title: "Softora — Software built around your needs",
    description: "Useful software for the work that matters.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
