import "globals.css";

import { type Metadata, type Viewport } from "next";
import { Inter } from "next/font/google";
import { Sidebar } from "@/components/Sidebar";
import { SessionProvider } from "@/components/SessionProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Toaster } from "@/components/ui/sonner";
import { NAV_LINKS } from "@/config/nav-links";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "Tax Free Shopping",
    template: "%s | Tax Free Shopping",
  },
  description: "Discover tax-free stores worldwide. Find VAT refund information, luxury shopping destinations, and duty-free shops across Europe and beyond.",
  keywords: ["tax-free shopping", "VAT refund", "duty-free", "luxury shopping", "travel shopping", "Europe shopping"],
  authors: [{ name: "Tax Free Shopping" }],
  creator: "Tax Free Shopping",
  publisher: "Tax Free Shopping",
  metadataBase: new URL("https://taxfree-wine.vercel.app"),
  manifest: "/manifest.json",
  other: {
    "og:image:secure_url": "https://taxfree-wine.vercel.app/og-image.jpg",
    "og:image:type": "image/jpeg",
  },
  icons: [
    { rel: "icon", url: "/icon-192x192.png" },
    { rel: "apple-touch-icon", url: "/apple-touch-icon.png" },
  ],
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Tax Free Shopping",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://taxfree-wine.vercel.app",
    siteName: "Tax Free Shopping",
    title: "Tax Free Shopping - Discover Tax-Free Stores Worldwide",
    description: "Find VAT refund information, luxury shopping destinations, and duty-free shops across Europe and beyond.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tax Free Shopping — duty-free stores, VAT refunds and luxury shopping worldwide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tax Free Shopping",
    description: "Discover tax-free stores worldwide",
    images: ["/og-image.jpg"],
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
};

export const viewport = {
  themeColor: "#f59e0b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.className}`}>
      <body className="min-h-screen">
        <SessionProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {NAV_LINKS.length >= 2 ? (
              <SidebarProvider>
                <Sidebar />
                <SidebarInset>
                  {/* Mobile Header */}
                  <header className="flex h-12 items-center justify-between border-b px-4 md:hidden">
                    <div className="flex items-center gap-2">
                      <SidebarTrigger />
                      <span className="font-semibold">Tax Free Shopping</span>
                    </div>
                    <ThemeToggle />
                  </header>
                  <main className="flex-1 p-4">{children}</main>
                </SidebarInset>
              </SidebarProvider>
            ) : (
              <main className="flex-1 p-4">{children}</main>
            )}
            <Toaster richColors />
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
