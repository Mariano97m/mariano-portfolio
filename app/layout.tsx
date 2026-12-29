
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mariano-portfolio.vercel.app"),

  title: "Mariano Martínez | Desarrollador Full Stack",

  applicationName: "Portfolio de Mariano Martínez",

  description:
    "Portfolio profesional de Mariano Martínez, Desarrollador Web Full Stack Junior con orientación al backend .NET. Experiencia práctica con C#, ASP.NET Core, React, Next.js, PostgreSQL y desarrollo de APIs REST.",

  keywords: [
    "Mariano Martínez",
    "Desarrollador Full Stack Junior",
    "Desarrollador .NET",
    "Programador C#",
    "ASP.NET Core",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "Django",
    "PostgreSQL",
    "Desarrollador Web Paraguay",
    "Programador en Encarnación",
  ],

  authors: [{ name: "Mariano Martínez" }],
  creator: "Mariano Martínez",
  publisher: "Mariano Martínez",
  category: "technology",

  openGraph: {
    type: "website",
    locale: "es_PY",
    url: "/",
    title: "Mariano Martínez | Desarrollador Full Stack",
    description:
      "Conocé mis proyectos, habilidades y formación en desarrollo web Full Stack, con orientación al backend .NET.",
    siteName: "Portfolio de Mariano Martínez",
  },

  twitter: {
    card: "summary_large_image",
    title: "Mariano Martínez | Desarrollador Full Stack",
    description:
      "Portfolio profesional de Mariano Martínez, desarrollador web Full Stack Junior.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
