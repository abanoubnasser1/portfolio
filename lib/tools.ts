// The programs listed on /tools. Files stay in each repo's GitHub releases: the page always offers the
// newest one, and a program whose repo is still private shows "Coming soon" until it's made public.
export type Tool = {
  slug: string; // also the address of its own page: /<slug>, from public/<slug>/index.html
  name: string;
  tagline: string;
  description: string;
  features: string[];
  requirements: string;
  note?: string;
  repo: string; // owner/name on GitHub
  asset: RegExp; // which file of the release to offer
  icon: string;
  image?: { src: string; alt: string; width: number; height: number };
};

export const tools: Tool[] = [
  {
    slug: "bob",
    name: "Bob & Noga",
    tagline: "A pixel-art assistant who lives on your desktop",
    description:
      "Bob strolls above your taskbar, reads you the morning briefing out loud, plays your music, and goes home to his own little apartment when you're back on the desktop. Prefer company with two ducks? Pick Noga instead. Both speak Egyptian Arabic.",
    features: [
      "Voice chat that plays music, opens apps and takes notes",
      "Morning briefing with weather, matches, news and important mail",
      "Spotify, YouTube Music and SoundCloud links in one playlist",
      "File search across every drive, reminders and sticky notes",
      "Focus and gaming modes that know when to stay quiet",
    ],
    requirements: "Windows 10 or 11, 64-bit. Voice needs a free Gemini key.",
    note: "The installer isn't code-signed, so Windows may show a SmartScreen warning.",
    repo: "abanoubnasser1/bob",
    asset: /^Bob-Noga-Setup-.*\.exe$/,
    icon: "/tools/bob.png",
    image: {
      src: "/tools/bob-house.png",
      alt: "Bob standing in his isometric pixel-art apartment with his golden retriever and a Christmas tree",
      width: 968,
      height: 712,
    },
  },
  {
    slug: "km",
    name: "KM",
    tagline: "One mouse and keyboard for two PCs",
    description:
      "Move the mouse off the edge of one screen and it lands on the other computer, as if the two were side by side. Neither PC is in charge: any mouse and any keyboard work on both.",
    features: [
      "The two PCs find each other on your network",
      "Copy text on one and paste it on the other",
      "Send files and folders both ways by drag and drop",
      "Connection encrypted with a PIN you choose",
      "Ctrl+Alt+Q brings the mouse and keyboard back at any time",
    ],
    requirements: "Two Windows PCs on the same network. Python is installed for you if it's missing.",
    repo: "abanoubnasser1/KM",
    asset: /^KM-Setup-.*\.zip$/,
    icon: "/tools/km.png",
  },
  {
    slug: "stay-here",
    name: "Stay Here",
    tagline: "Your iPhone on your PC screen, at its real size",
    description:
      "Your iPhone's screen sits on the Windows desktop as if you had put the phone there, at the same physical size. Click to tap, scroll with the wheel and type on your keyboard, over USB or Wi-Fi. Nothing to install on the phone.",
    features: [
      "Live video and full control on iOS 27",
      "Cable once to pair, then Wi-Fi",
      "Finds the iPhone on your network by itself",
      "A check-up that tells you how to fix connection problems",
      "Drag it anywhere, on any monitor, and it keeps its real size",
    ],
    requirements:
      "Windows 10 or 11, 64-bit, with Apple Devices installed. iOS 17.4 or newer, with Developer Mode on. The interface is in Arabic.",
    note: "The installer isn't code-signed, so Windows may show a SmartScreen warning.",
    repo: "abanoubnasser1/stay-here",
    asset: /^Stay-Here-Setup-.*\.exe$/,
    icon: "/tools/stay-here.png",
    image: {
      src: "/tools/stay-here-desk.png",
      alt: "A desk with an iPhone standing next to a monitor that shows the same iPhone at the same size",
      width: 968,
      height: 712,
    },
  },
];

export type Release = { version: string; size?: string; url: string };

type GitHubRelease = {
  tag_name: string;
  html_url: string;
  assets: { name: string; size: number; browser_download_url: string }[];
};

// null = not public yet. If GitHub can't be reached, fall back to the repo's releases page.
export async function getLatestRelease(tool: Tool): Promise<Release | null> {
  const fallback = { version: "", url: `https://github.com/${tool.repo}/releases/latest` };
  try {
    const res = await fetch(`https://api.github.com/repos/${tool.repo}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 600 },
    });
    if (res.status === 404) return null;
    if (!res.ok) return fallback;
    const release: GitHubRelease = await res.json();
    const file = release.assets.find((a) => tool.asset.test(a.name));
    if (!file) return { version: release.tag_name, url: release.html_url };
    const mb = file.size / 1024 / 1024;
    return {
      version: release.tag_name,
      size: mb >= 1 ? `${Math.round(mb)} MB` : `${Math.round(file.size / 1024)} KB`,
      url: file.browser_download_url,
    };
  } catch {
    return fallback;
  }
}
