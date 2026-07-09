import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Electropower Engineering | Electric Motor & Pump Specialists",
  description:
    "Family-owned electric motor and pump specialists serving industry nationwide from Halifax, West Yorkshire.",
  alternates: {
    canonical: "https://electropower.co.uk"
  },
  openGraph: {
    title: "Electropower Engineering",
    description:
      "Electric rotating machine specialists with 60+ years of motor, pump, repair and manufacturing experience.",
    url: "https://electropower.co.uk",
    siteName: "Electropower Engineering",
    locale: "en_GB",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
