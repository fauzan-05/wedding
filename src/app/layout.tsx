import "./globals.css";
import type { Metadata, Viewport } from "next";
import { names, wedding } from "@/config/wedding";
import { site } from "@/lib/site";
const title = "The wedding of " + names;
export const viewport: Viewport = {
  colorScheme: "only light",
  themeColor: "#f1e8d9",
};
export const metadata: Metadata = {
  metadataBase: site,
  title,
  description: wedding.description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: wedding.description,
    url: site,
    type: "website",
    images: [
      {
        url: new URL(wedding.preview, site),
        width: 1060,
        height: 1484,
        alt:
          wedding.gallery.find((photo) => photo.src === wedding.preview)?.alt ??
          names,
      },
    ],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
