import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ShowTiva", template: "%s — ShowTiva" },
  description: "Trusted, curated films and shows the whole family can watch together. Every title vetted before it is published.",
  // In development: keep every page out of search results. next.config.ts
  // sends the same rule as a header, which also covers images and video.
  robots: { index: false, follow: false },
};

// Pages are built once and served from the cache, not rendered per visit: their
// content ships with the deploy, so it cannot change in between. A write through
// the API clears them at once (app/api/_lib/revalidate.ts). The daily refresh is
// for the year in the footer. The landing page opts out: it reads a cookie.
export const revalidate = 86400;

export default function RootLayout({
  auth,
  children,
}: Readonly<{
  auth: React.ReactNode;
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        {auth}
      </body>
    </html>
  );
}
