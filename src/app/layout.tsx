import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import { Inter as FontSans } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: `${DATA.name} | React & Django Developer in Kathmandu, Nepal`,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.metaDescription,
  keywords: [
    DATA.name,
    "React developer in Nepal",
    "Django developer in Nepal",
    "Full-stack developer in Kathmandu",
    "Next.js developer",
    "React Native developer",
    "Python developer Nepal",
    "Django REST Framework",
    "REST API development",
    "PostgreSQL developer",
    "Web application development Nepal",
    "Ctrl Bits",
  ],
  authors: [{ name: DATA.name, url: DATA.url }],
  creator: DATA.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${DATA.name} | React & Django Developer in Nepal`,
    description: DATA.metaDescription,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_NP",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name} | React & Django Developer in Nepal`,
    description: DATA.metaDescription,
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`min-h-screen bg-background font-sans antialiased ${fontSans.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
