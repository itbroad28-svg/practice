import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppBubble from "@/components/WhatsAppBubble";
import MotionSystem from "@/components/MotionSystem";
import { site } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Physiotherapy & Regenerative Rehabilitation in Islamabad`,
    template: `%s | ${site.name}`,
  },
  description:
    "DocFit offers assessment-led, evidence-based physiotherapy and regenerative rehabilitation in F-8 Markaz, Islamabad — one clinician, every visit, no referral needed.",
  openGraph: {
    title: site.name,
    description: "Assessment-led physiotherapy and regenerative rehabilitation in Islamabad.",
    url: site.url,
    siteName: site.name,
    images: ["/images/logo.jpg"],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: "Assessment-led physiotherapy and regenerative rehabilitation in Islamabad.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: site.name,
  image: `${site.url}/images/logo.jpg`,
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office # F9, 1st Floor, Kashif Plaza, F-8 Markaz",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  url: site.url,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "20:00",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${manrope.variable} antialiased`}
        style={{ background: "var(--paper)" }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionSystem />
        <div className="grain" aria-hidden="true" />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppBubble />
      </body>
    </html>
  );
}
