import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Karachi Korean Language Academy",
  description: "Learn Korean and build your future with KK Academy.",
  verification: {
    google: "BawnT1HhX1xkmw8Y7yzGfvY4Kd6x1AOLpTIzAokQGDI",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}