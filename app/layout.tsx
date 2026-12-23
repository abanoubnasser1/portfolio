import type { Metadata } from "next";
import "./globals.css";
import { geist, syne, ibmPlexArabic } from "./fonts";
import SmoothScroll from "@/components/providers/SmoothScroll";
import AnimationProvider from "@/components/providers/AnimationProvider";
import ScrollProvider from "@/components/providers/ScrollProvider";
import PageTransition from "@/components/transition/PageTransition";
import BackgroundVideo from "@/components/background/BackgroundVideo";
import BackToTop from "@/components/layout/BackToTop";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import CustomCursor from "@/components/layout/CustomCursor";
import PersonSchema from "@/components/seo/PersonSchema";
import InspectGuard from "@/components/security/InspectGuard";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import BehaviorTracker from "@/components/analytics/BehaviorTracker";
import MotionProvider from "@/components/providers/MotionProvider";
import Navbar from "@/components/layout/Navbar";
import ScrollReveal from "@/components/providers/ScrollReveal";
import Footer from "@/components/layout/Footer";







export const metadata: Metadata = {
  metadataBase: new URL("https://abanoubnasser.com"),
  title: {
    default: "Abanoub Nasser — Brand Identity & Website Designer",
    template: "%s | Abanoub Nasser",
  },
  description: "Brand designer in Egypt — brand identities, logos, packaging and websites for businesses in Egypt and the Gulf, with clear packages from 4,000 EGP.",
  alternates: { canonical: "/" },
  authors: [{ name: "Abanoub Nasser", url: "https://abanoubnasser.com" }],
  creator: "Abanoub Nasser",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    title: "Abanoub Nasser — Brand Identity & Website Designer",
    description: "Brand identities, logos, packaging and websites that make businesses memorable.",
    url: "https://abanoubnasser.com",
    siteName: "Abanoub Nasser",
    images: [{ url: "/og-image.png" }],
    locale: "en_US",
    type: "website",
  },
  keywords: [
    "Abanoub Nasser",
    "أبانوب ناصر",
    "brand designer egypt",
    "brand identity design",
    "logo designer egypt",
    "packaging design egypt",
    "website design egypt",
    "مصمم هوية بصرية",
    "تصميم هوية بصرية",
    "تصميم شعار",
    "تصميم مواقع",
  ],
  twitter: {
    card: "summary_large_image",
    title: "Abanoub Nasser",
    description: "Brand identities, logos, packaging and websites that make businesses memorable.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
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
  className={`${geist.variable} ${syne.variable} ${ibmPlexArabic.variable} scroll-smooth`}>
    <MotionProvider>
       <body className="bg-[#090909] text-white antialiased overflow-x-hidden">
        <GoogleAnalytics />
        <BehaviorTracker />
        <PersonSchema />
        <InspectGuard />
        <SpeedInsights/>
        <BackgroundVideo />
        <CustomCursor />
        <BackToTop />
        <WhatsAppButton />
        <Navbar />

        <PageTransition>
          <AnimationProvider />
          <ScrollProvider />
          <ScrollReveal />
          <SmoothScroll>
            {children}
            <Footer />
          </SmoothScroll>
        </PageTransition>
         <Analytics />
      </body>
      </MotionProvider>
    </html>
  );
}