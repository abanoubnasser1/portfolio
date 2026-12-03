import type { Metadata } from "next";
import Contact from "@/components/contact/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get a quote, message Abanoub Nasser on WhatsApp, or send a message about your brand or website project.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact | Abanoub Nasser", url: "/contact", type: "website" },
};

export default function ContactPage() {
  return (
    <main>
      <Contact />
    </main>
  );
}
