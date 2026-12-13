import type { Metadata, Viewport } from "next";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";
import { ScrollProvider } from "@/hooks/useLenis";
import { CustomCursor } from "@/components/ui/Cursor";
import { Navbar } from "@/components/ui/Navbar";
import { Preloader } from "@/components/ui/Preloader";
import { SpatialCanvasHost } from "@/components/three/SpatialCanvasHost";

export const viewport: Viewport = {
  themeColor: "#040714",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.profile.meta.url),
  title: portfolioData.profile.meta.title,
  description: portfolioData.profile.meta.description,
  keywords: [
    "Apurva Sunil Patil",
    "Apurva Patil",
    ".NET Developer",
    "ASP.NET Core 8",
    "C#",
    "Entity Framework Core",
    "REST APIs",
    "SignalR",
    "MySQL",
    "React.js",
    "Next.js",
    "Navi Mumbai",
  ],
  authors: [{ name: portfolioData.profile.name }],
  creator: portfolioData.profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: portfolioData.profile.meta.url,
    title: portfolioData.profile.meta.title,
    description: portfolioData.profile.meta.description,
    siteName: `${portfolioData.profile.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.profile.meta.title,
    description: portfolioData.profile.meta.description,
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
  name: portfolioData.profile.name,
  jobTitle: portfolioData.profile.role,
  url: portfolioData.profile.meta.url,
  sameAs: [
    portfolioData.profile.contact.github,
    portfolioData.profile.contact.linkedin,
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kharghar, Navi Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "India",
  },
  alumniOf: portfolioData.education.map((edu) => ({
    "@type": "EducationalOrganization",
    name: edu.institution,
  })),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased bg-[#040714] text-slate-50 relative min-h-screen overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10001] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-500 focus:text-slate-950 focus:font-mono focus:text-xs"
        >
          Skip to main content
        </a>

        <ScrollProvider>
          <SpatialCanvasHost />
          <CustomCursor />
          <Preloader />
          <Navbar />

          <main id="main-content" className="relative z-10 w-full">
            {children}
          </main>
        </ScrollProvider>
      </body>
    </html>
  );
}
