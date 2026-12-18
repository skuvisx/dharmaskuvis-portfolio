import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { PROFILE, PROJECTS } from "@/data/portfolio";

const siteUrl = PROFILE.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.fullName} (${PROFILE.nickname} · ${PROFILE.chineseDisplay}) | Portfolio`,
    template: `%s | ${PROFILE.fullName}`,
  },
  description:
    "Personal portfolio of Putra Dharma Prajna Adhitthana Bun (Dharma / 温志量 Wēn Zhì Liàng / skuvisx), Computer Science undergraduate at Universitas Bunda Mulia building web apps, workplace automation, 3D interfaces, and creative media.",
  keywords: [
    "Putra Dharma Prajna Adhitthana Bun",
    "Dharma",
    "Wen Zhi Liang",
    "温志量",
    "skuvisx",
    "Web Developer Indonesia",
    "Informatics Universitas Bunda Mulia",
    "Next.js Developer",
    "Three.js 3D Web Developer",
    "Python FastAPI Developer",
    "Cybersecurity XSS OWASP ZAP",
  ],
  authors: [{ name: PROFILE.fullName, url: PROFILE.githubUrl }],
  creator: PROFILE.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${PROFILE.fullName} Portfolio`,
    title: `${PROFILE.fullName} (${PROFILE.nickname}) | Portfolio`,
    description:
      "Live deployments on Vercel (MandarinPath, Anitopia, PawCare Pluit, Netizen Waras, W-allet, Break the Loop), XSS security research, and creative media work.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.fullName} (@${PROFILE.handle})`,
    description:
      "Computer Science student (UBM) building Next.js, Python FastAPI, Three.js 3D web interfaces & security-minded tools.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: PROFILE.fullName,
        alternateName: [
          PROFILE.nickname,
          PROFILE.chineseName,
          PROFILE.chinesePinyin,
          PROFILE.handle,
        ],
        url: siteUrl,
        email: `mailto:${PROFILE.email}`,
        jobTitle: "Informatics Student & Full-Stack Web Developer",
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: "Universitas Bunda Mulia",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bekasi",
          addressCountry: "ID",
        },
        sameAs: [
          PROFILE.githubUrl,
          PROFILE.linkedinUrl,
          PROFILE.instagramUrl,
        ],
        knowsAbout: [
          "Next.js",
          "TypeScript",
          "React",
          "Python",
          "FastAPI",
          "PostgreSQL",
          "Three.js",
          "GSAP",
          "Cybersecurity",
          "OWASP ZAP",
        ],
      },
      {
        "@type": "WebSite",
        name: `${PROFILE.fullName} Portfolio`,
        url: siteUrl,
        author: {
          "@type": "Person",
          name: PROFILE.fullName,
        },
      },
      {
        "@type": "ItemList",
        name: "Verified Live Web Projects",
        itemListElement: PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          url: project.liveUrl,
        })),
      },
    ],
  };

  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[var(--accent)] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
