import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ToolList from "@/components/tools/ToolList";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "Free Windows programs by Abanoub Nasser: Bob & Noga, a pixel-art desktop assistant, and KM, one mouse and keyboard for two PCs.",
  alternates: { canonical: "/tools" },
  openGraph: { title: "Tools | Abanoub Nasser", url: "/tools", type: "website" },
};

export default function ToolsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Tools"
        title="Programs I built"
        intro="Windows programs I made because I wanted them on my own PC. They're free to download and use."
      />
      <ToolList />
    </main>
  );
}
