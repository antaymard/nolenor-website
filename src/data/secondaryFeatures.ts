export interface SecondaryFeature {
  icon: string;
  title: string;
  description: string;
}

// All 8 are shipped features (verified against the product codebase) —
// no "roadmap" badges needed here.
export const secondaryFeatures: SecondaryFeature[] = [
  {
    icon: "tabler:puzzle",
    title: "Custom node templates",
    description:
      "Design your own node types with a visual field editor, full feature parity with built-ins.",
  },
  {
    icon: "tabler:presentation",
    title: "Slideshows & hotspots",
    description:
      "Turn any canvas into a live presentation, built from the same nodes you work in.",
  },
  {
    icon: "tabler:search",
    title: "Full-text search",
    description:
      "Cmd+K search across every node (PDF pages and audio files included).",
  },
  {
    icon: "tabler:brand-chrome",
    title: "Browser extension",
    description:
      "Chat with Nolë and capture any web page, right from your browser.",
  },
  {
    icon: "tabler:device-mobile",
    title: "Mobile & offline",
    description:
      "A dedicated mobile UI and installable PWA, tablet and e-ink friendly.",
  },
  {
    icon: "tabler:microphone",
    title: "Speech-to-text",
    description:
      "Talk instead of typing, with word-level accurate, automatic language detection.",
  },
  {
    icon: "tabler:school",
    title: "Skills",
    description: "Teach Nolë reusable instructions it can load on demand.",
  },
  {
    icon: "tabler:brain",
    title: "Persistent memory",
    description:
      "Nolë remembers key context across sessions, per project and per you.",
  },
];
