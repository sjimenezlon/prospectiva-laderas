import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prospectiva Laderas | EPM Planeación A&A",
  description: "Herramienta de prospectiva territorial para asentamientos informales - Proyección de demanda de servicios de acueducto y alcantarillado",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          crossOrigin=""
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
