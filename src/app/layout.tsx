import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { BottomBar } from "@/components/shell/BottomBar";
import { NavMenu } from "@/components/shell/Nav";
import { site } from "@/content/site";
import "./globals.css";

const display = Source_Serif_4({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const heading = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vibrantpucollege.com"),
  title: {
    default: `${site.name} | Residential PU College in Moodubidire`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: site.name,
    description: site.description,
    images: [{ url: "/images/campus/aerial.jpg" }],
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: ["/images/campus/aerial.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${heading.variable} ${body.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-sun focus:p-3">Skip to content</a>
        <Header />
        <div className="flex w-full flex-1 items-stretch">
          <aside className="hidden w-64 shrink-0 bg-navy-deep lg:block">
            <div className="sticky top-20 h-[calc(100dvh-5rem)] overflow-y-auto p-3">
              <NavMenu />
            </div>
          </aside>
          <main id="content" className="min-w-0 flex-1">{children}</main>
        </div>
        <Footer />
        <WhatsAppFab />
        <BottomBar />
      </body>
    </html>
  );
}
