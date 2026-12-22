// Shared contact details and navigation for the header and footer.
export const EMAIL = "contact@abanoubnasser.com";
export const WHATSAPP_URL = "https://wa.me/201094172845";

export const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/tools", label: "Tools" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

// The desktop header keeps only the steps toward hiring; Blog lives in the
// footer and the mobile menu.
export const headerLinks = navLinks.filter((l) => l.href !== "/blog");

export const socialLinks = [
  { href: "https://www.behance.net/abanoubnasser", label: "Behance", handle: "abanoubnasser" },
  { href: "https://instagram.com/abanoubnasser_", label: "Instagram", handle: "@abanoubnasser_" },
  { href: "https://www.linkedin.com/in/abanoubnasser", label: "LinkedIn", handle: "abanoubnasser" },
  { href: WHATSAPP_URL, label: "WhatsApp", handle: "+20 109 417 2845" },
];
