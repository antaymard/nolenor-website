// The paintings behind the home page's frames and cards. All are in the
// public domain (painters dead for well over seventy years) and come from
// Wikimedia Commons. They do the colour work the chrome no longer does.
//
// To add one: drop a ~2400px JPEG in src/assets/paint/ named after its key,
// then describe it here. Paint.astro resolves the key to the file.

export interface Painting {
  title: string;
  artist: string;
  year: string;
}

export const PAINTINGS = {
  springtime: { title: "Springtime", artist: "Claude Monet", year: "1872" },
  magpie: { title: "The Magpie", artist: "Claude Monet", year: "1868–69" },
  victoire: { title: "Mont Sainte-Victoire", artist: "Paul Cézanne", year: "c. 1902–06" },
  flood: { title: "Flood at Port-Marly", artist: "Alfred Sisley", year: "1872" },
  argenteuil: { title: "Regattas at Argenteuil", artist: "Claude Monet", year: "c. 1872" },
  poppies: { title: "Poppy Field", artist: "Claude Monet", year: "1873" },
} satisfies Record<string, Painting>;

export type PaintingKey = keyof typeof PAINTINGS;
