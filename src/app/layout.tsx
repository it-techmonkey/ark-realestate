import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import RouteLoadingBar from "@/components/RouteLoadingBar";
import BackToTop from "@/components/BackToTop";
import ScrollHandler from "@/components/ScrollHandler";

const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  src: [
    { path: "../../node_modules/@fontsource/inter/files/inter-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../../node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/inter/files/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
});

const cormorant = localFont({
  variable: "--font-cormorant",
  display: "swap",
  src: [
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
});

const tobias = localFont({
  variable: "--font-playfair",
  src: [
    {
      path: "../../public/fonts/tobias-font-family/TobiasTRIAL-Regular-BF6719af6e0eca4.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/tobias-font-family/TobiasTRIAL-RegularItalic-BF6719af6d05a23.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../public/fonts/tobias-font-family/TobiasTRIAL-Medium-BF6719af6e0f214.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/tobias-font-family/TobiasTRIAL-MediumItalic-BF6719af6e0e1ac.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../public/fonts/tobias-font-family/TobiasTRIAL-SemiBold-BF6719af6d74d2b.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/tobias-font-family/TobiasTRIAL-SemiBoldItalic-BF6719af6dc3f54.otf",
      weight: "600",
      style: "italic",
    },
  ],
});

export const metadata: Metadata = {
  title: "ARK Vision — Dubai Luxury Real Estate",
  description:
    "Dubai's most trusted luxury real estate house, curating extraordinary residences since 1998.",
  icons: {
    icon: [
      { url: "/ARK LOGO BLACK.png", sizes: "32x32", type: "image/png" },
      { url: "/ARK LOGO BLACK.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/ARK LOGO BLACK.png",
    apple: [
      { url: "/ARK LOGO BLACK.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} ${tobias.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen overflow-x-clip bg-[#080808] text-white/80 antialiased"
        suppressHydrationWarning
      >
        <RouteLoadingBar />
        <Header />
        <ScrollHandler />
        <main className="pt-16 sm:pt-[72px]">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
