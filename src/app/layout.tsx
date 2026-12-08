import type { Metadata } from "next";
import { Lora, Source_Sans_3 } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-primary",
  weight: ["300", "400", "500", "600"],
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Setu — A Bridge to Mental Wellness",
    template: "%s | Setu Mental Wellness",
  },
  description:
    "Setu connects the Indian diaspora with culturally sensitive, evidence-based mental wellness care. Your bridge to feeling understood and rooted.",
  keywords: ["mental wellness", "Indian diaspora", "culturally sensitive therapy", "psychologist", "CBT", "ACT", "online therapy"],
  authors: [{ name: "Purva Sreekaanth" }],
  creator: "Purva Sreekaanth",
  openGraph: {
    title: "Setu — A Bridge to Mental Wellness",
    description: "Culturally rooted mind care for the Indian diaspora worldwide.",
    url: "./",
    siteName: "Setu Mental Wellness",
    images: [{ url: "/assets/hero-art.png" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Setu — A Bridge to Mental Wellness",
    description: "Culturally rooted mind care for the Indian diaspora worldwide.",
    images: ["/assets/hero-art.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon-light.png", media: "(prefers-color-scheme: light)" },
      { url: "/favicon-dark.png", media: "(prefers-color-scheme: dark)" },
    ],
  },
};

import Navbar from "@/components/Navbar";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ScrollTracker } from "@/components/analytics/AnalyticsTrackers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${sourceSans.variable} ${lora.variable} antialiased`} suppressHydrationWarning>
        <GoogleAnalytics gaId="G-Q2W6K686YE" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "PsychologicalService",
                "name": "Setu Mental Wellness",
                "description": "Culturally sensitive mental wellness care for the Indian diaspora.",
                "url": siteUrl,
                "logo": `${siteUrl}/assets/logo.png`,
                "image": `${siteUrl}/assets/hero-art.png`,
                "provider": {
                  "@id": `${siteUrl}/#purva`
                },
                "areaServed": {
                  "@type": "Country",
                  "name": "Global"
                },
                "openingHoursSpecification": {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Friday", "Sunday"],
                  "opens": "08:00",
                  "closes": "20:00"
                }
              },
              {
                "@context": "https://schema.org",
                "@type": "Person",
                "@id": `${siteUrl}/#purva`,
                "name": "Purva Sreekaanth",
                "jobTitle": "Psychologist",
                "url": `${siteUrl}/about`,
                "image": `${siteUrl}/assets/about-portrait-purva.jpg`,
                "knowsAbout": ["CBT", "ACT", "Indian Diaspora Mental Health", "Cultural Wellness"]
              },
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "How is Setu different from traditional therapy?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "Setu focuses on 'mind care' rather than a clinical 'patient' model. We specialize in the Indian diaspora experience, meaning you don't have to explain your cultural background—we already speak that language."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What does 'culturally rooted' care actually mean?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": "It means we honor the unique family dynamics, inherited traditions, and lived experiences of being Indian."
                    }
                  }
                ]
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": siteUrl
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "About",
                    "item": `${siteUrl}/about`
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "name": "Blog",
                    "item": `${siteUrl}/blog`
                  }
                ]
              }
            ])
          }}
        />
        <ScrollTracker />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
