import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/config/site";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";
import "@/components/projects/projects.css";
import "@/components/sections/sections.css";

const siteUrl = getSiteUrl();
const images = siteUrl
  ? [
      {
        url: new URL("/images/social-preview.jpg", siteUrl),
        width: 1200,
        height: 630,
        alt: `${siteConfig.fullName} — ${siteConfig.role}`,
      },
    ]
  : undefined;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  alternates: siteUrl ? { canonical: siteUrl.href } : undefined,
  title: {
    default: `${siteConfig.fullName} — ${siteConfig.role}`,
    template: `%s — ${siteConfig.fullName}`,
  },
  description: siteConfig.tagline,
  keywords: [
    "Software Engineer",
    siteConfig.role,
    "React Native",
    "Portfolio",
    ".NET",
    "C#",
    "Next.js",
    "TypeScript",
    siteConfig.fullName,
  ],
  authors: [{ name: siteConfig.fullName }],
  creator: siteConfig.fullName,
  openGraph: {
    url: siteUrl?.href,
    type: "website",
    images,
    title: `${siteConfig.fullName} — ${siteConfig.role}`,
    description: siteConfig.tagline,
    siteName: siteConfig.fullName,
  },
  twitter: {
    card: "summary_large_image",
    images,
    title: `${siteConfig.fullName} — ${siteConfig.role}`,
    description: siteConfig.tagline,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7faff" },
    { media: "(prefers-color-scheme: dark)", color: "#06080d" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={GeistSans.variable}>
      <body className="min-h-screen font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <Navbar />
          <main id="main" className="relative">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
