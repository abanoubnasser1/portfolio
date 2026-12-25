import type { Metadata } from "next";
import { shareImages } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import ToolList from "@/components/tools/ToolList";

export const metadata: Metadata = {
  title: "Free Windows Tools",
  description:
    "Free Windows programs by Abanoub Nasser: Bob & Noga, a pixel-art desktop assistant, KM, one mouse and keyboard for two PCs, Stay Here, your iPhone on your PC screen at its real size, Advanced Trackpad, controls on the edges of your touchpad, and Deb Runner, Linux programs on Windows.",
  alternates: { canonical: "/tools" },
  openGraph: { title: "Free Windows Tools | Abanoub Nasser", url: "/tools", type: "website", images: shareImages },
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
