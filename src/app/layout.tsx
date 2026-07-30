import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider, THEME_INIT_SCRIPT } from "@/components/theme-provider";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://www.stoqtrade.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Stoqtrade — Learn to Trade. Invest with Confidence.",
    template: "%s | Stoqtrade",
  },
  description:
    "Stoqtrade is the premium platform for learning to trade and invest in the Indian stock market — expert-led courses, live mentorship, and real-time market analytics.",
  keywords: [
    "learn to trade",
    "trading courses",
    "investing education",
    "Indian stock market course",
    "NSE BSE trading",
    "trading community",
    "market analytics dashboard",
    "Stoqtrade",
  ],
  authors: [{ name: "Stoqtrade" }],
  creator: "Stoqtrade",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Stoqtrade",
    locale: "en_IN",
    title: "Stoqtrade — Learn to Trade. Invest with Confidence.",
    description:
      "Expert-led courses, live mentorship, real-time analytics, and a thriving trader community — all in one premium platform.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Stoqtrade — Learn to Trade. Invest with Confidence.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stoqtrade — Learn to Trade. Invest with Confidence.",
    description:
      "Expert-led courses, live mentorship, real-time analytics, and a thriving trader community.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: siteUrl,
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
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Stoqtrade",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description:
    "Stoqtrade is a premium platform for learning to trade and invest, combining expert-led courses, live mentorship, and market analytics tools.",
  sameAs: [
    "https://twitter.com/stoqtrade",
    "https://www.linkedin.com/company/stoqtrade",
    "https://www.youtube.com/@stoqtrade",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-primary-foreground focus:font-semibold"
          >
            Skip to content
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
