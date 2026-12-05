import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const SITE_URL = "https://niranjan-l-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Niranjan L. | Graphic & Brand Designer",
  description:
    "Portfolio of Niranjan L., a Graphic Designer based in Bengaluru crafting brand identities, packaging systems, and visual communication.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Niranjan L.",
    title: "Niranjan L. | Graphic & Brand Designer",
    description:
      "Portfolio of Niranjan L., a Graphic Designer based in Bengaluru crafting brand identities, packaging systems, and visual communication.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Niranjan L. — Graphic & Brand Designer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Niranjan L. | Graphic & Brand Designer",
    description:
      "Portfolio of Niranjan L., a Graphic Designer based in Bengaluru crafting brand identities, packaging systems, and visual communication.",
    images: ["/og-image.png"],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Niranjan L.",
  jobTitle: "Graphic & Brand Designer",
  url: SITE_URL,
  email: "mailto:niranjanl.design@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.behance.net/niranjanl3",
    "https://www.linkedin.com/in/niranjan-l-381b71394/",
  ],
  knowsAbout: [
    "Brand Identity",
    "Packaging Design",
    "Graphic Design",
    "Social Media Design",
    "Poster Design",
    "Visual Communication",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${plusJakartaSans.variable} ${instrumentSerif.variable} font-sans antialiased min-h-screen bg-background text-foreground flex flex-col selection:bg-electric selection:text-paper`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-electric focus:text-paper focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
