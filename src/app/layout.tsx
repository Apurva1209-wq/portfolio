import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { ScrollProvider } from "@/hooks/useLenis";
import { CustomCursor } from "@/components/ui/Cursor";
import { Navbar } from "@/components/ui/Navbar";
import { Preloader } from "@/components/ui/Preloader";

export const metadata: Metadata = {
  metadataBase: new URL("https://apurvapatil.dev"),
  title: "Apurva Patil | Full Stack Developer",
  description:
    "Apurva Patil is a Full Stack Developer specializing in ASP.NET Core, C#, React.js, Next.js, Node.js, and MERN stack development. Explore projects, technical skills, and professional experience.",
  keywords: [
    "Apurva Patil",
    "Full Stack Developer",
    "ASP.NET Core",
    "C#",
    "React.js",
    "Next.js",
    "Node.js",
    "MERN Stack",
    "TypeScript",
    "Three.js",
    "Navi Mumbai",
    "Software Engineer",
  ],
  authors: [{ name: "Apurva Patil" }],
  creator: "Apurva Patil",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://apurvapatil.dev",
    title: "Apurva Patil | Full Stack Developer",
    description:
      "Full Stack Developer specializing in ASP.NET Core, React.js, Next.js, and modern scalable web engineering.",
    siteName: "Apurva Patil Portfolio",
    images: [
      {
        url: "/images/apurva-profile.jpg",
        width: 800,
        height: 800,
        alt: "Apurva Patil - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apurva Patil | Full Stack Developer",
    description:
      "Full Stack Developer specializing in ASP.NET Core, React.js, Next.js, and modern interactive web engineering.",
    images: ["/images/apurva-profile.jpg"],
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Apurva Patil",
  jobTitle: "Full Stack Developer",
  url: "https://apurvapatil.dev",
  sameAs: [
    "https://github.com/Apurva1209-wq",
    "https://linkedin.com/in/apurva-patil-147935289",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Navi Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "India",
  },
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "KCES's Institute of Management and Research",
    },
  ],
  knowsAbout: [
    "ASP.NET Core",
    "C#",
    "React.js",
    "Next.js",
    "Node.js",
    "MERN Stack",
    "TypeScript",
    "Three.js",
    "Generative AI",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased bg-bg text-text selection:bg-accent-soft selection:text-text relative min-h-screen">
        <ThemeProvider>
          <ScrollProvider>
            {/* Subtle Noise Texture on Background Only */}
            <div
              className="bg-grain-subtle fixed inset-0 pointer-events-none -z-10"
              aria-hidden="true"
            />

            {/* Subtle Dot Pattern */}
            <div
              className="bg-dots fixed inset-0 pointer-events-none -z-10 opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
              aria-hidden="true"
            />

            {/* Custom Interactive Subtle Peach Cursor */}
            <CustomCursor />

            {/* Minimal Under 1.2s Preloader */}
            <Preloader />

            {/* Sticky Clean Navbar */}
            <Navbar />

            {/* Main Page Content */}
            <main id="main-content" className="relative z-10 w-full">
              {children}
            </main>
          </ScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
