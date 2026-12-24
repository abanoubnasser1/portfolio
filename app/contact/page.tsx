import type { Metadata } from "next";
import { shareImages } from "@/lib/seo";
import Contact from "@/components/contact/Contact";

export const metadata: Metadata = {
  title: "Contact a Brand & Website Designer",
  description:
    "Get a quote, message Abanoub Nasser on WhatsApp, or send a message about your brand or website project.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact a Brand & Website Designer | Abanoub Nasser", url: "/contact", type: "website", images: shareImages },
};

export default function ContactPage() {
  return (
    <main>
      <Contact />
    </main>
  );
}
