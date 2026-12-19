import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import GoogleAnalytics from "@/components/ui/GoogleAnalytics";

import "./globals.css";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.mes-solutions.dev/#organization",

  name: "MES Solutions",
  alternateName: "Meaningful Empowering Solutions",

  url: "https://www.mes-solutions.dev",
  email: "michael@mes-solutions.dev",

  logo: "https://www.mes-solutions.dev/images/mes-logo.svg",

  founder: {
    "@type": "Person",
    name: "Michael Sullivan",
  },

  description:
    "MES Solutions is a Gulfport, Mississippi business technology consultancy providing business and systems analysis, technical project management, software implementation, custom software, workflow automation, website development, and digital optimization.",

  areaServed: [
    {
      "@type": "City",
      name: "Gulfport",
    },
    {
      "@type": "AdministrativeArea",
      name: "Mississippi Gulf Coast",
    },
    {
      "@type": "Country",
      name: "United States",
    },
  ],

  knowsAbout: [
    "Business technology consulting",
    "Technical project management",
    "Business systems analysis",
    "Software implementation",
    "Business website development",
    "Website performance optimization",
    "Technical search engine optimization",
    "AI search optimization",
    "Custom software development",
    "CRM development",
    "Workflow automation",
    "Business process improvement",
    "Internal business applications",
    "Software consulting",
  ],
};

export const viewport: Viewport = {
  themeColor: "#070b12",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mes-solutions.dev"),

  title: {
    default: "MES Solutions | Business Technology Consulting & Software",
    template: "%s | MES Solutions",
  },

  description:
    "MES Solutions helps businesses in Gulfport, the Mississippi Gulf Coast, and nationwide solve operational challenges through technology consulting, systems improvement, software implementation, and digital optimization.",

  applicationName: "MES Solutions",

  authors: [
    {
      name: "Michael Sullivan",
    },
  ],

  creator: "Michael Sullivan",

  keywords: [
    "business technology consulting",
    "technical project management",
    "business systems analysis",
    "software implementation",
    "custom software development",
    "business websites",
    "workflow applications",
    "workflow automation",
    "internal business tools",
    "software consulting",
    "Gulfport Mississippi web developer",
    "Mississippi Gulf Coast web design",
  ],

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "MES Solutions",
    title: "MES Solutions | Technology That Fits the Way You Work",
    description:
      "Business consulting, systems improvement, software implementation, and digital solutions built around the way you work.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1731,
        height: 909,
        alt: "MES — Meaningful. Empowering. Solutions.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "MES Solutions | Technology That Fits the Way You Work",
    description:
      "Business consulting, systems improvement, software implementation, and digital solutions built around the way you work.",
    images: ["/images/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {children}

        <Analytics />
        <SpeedInsights />
        <GoogleAnalytics />
        <Script
          id="organization-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){
                (c[a].q=c[a].q||[]).push(arguments)
              };
              t=l.createElement(r);
              t.async=1;
              t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];
              y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "xy9vkwzpru");
          `}
        </Script>
      </body>
    </html>
  );
}