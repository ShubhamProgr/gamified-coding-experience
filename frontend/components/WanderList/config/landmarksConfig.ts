export type Landmark = {
  name: string;
  icon: string;
  color: string;
  category: string;
};

export const LANDMARKS: Landmark[] = [
  { name: "Grand Hotel", icon: "🏨", color: "#f59e0b", category: "hotel" },
  { name: "Café de Flore", icon: "☕", color: "#f43f5e", category: "cafe" },
  { name: "City Museum", icon: "🏛️", color: "#38bdf8", category: "museum" },
  { name: "Clock Tower", icon: "🕰️", color: "#10b981", category: "monument" },
  { name: "Sunset Lookout", icon: "🌲", color: "#8b5cf6", category: "viewpoint" },
  { name: "Riverside Market", icon: "🛍️", color: "#f97316", category: "market" },
  { name: "Old Library", icon: "📚", color: "#a855f7", category: "library" },
  { name: "Botanical Garden", icon: "🌸", color: "#ec4899", category: "garden" },
  { name: "Art Gallery", icon: "🎨", color: "#06b6d4", category: "gallery" },
  { name: "Harbor Pier", icon: "⚓", color: "#3b82f6", category: "pier" },
  { name: "Cathedral", icon: "⛪", color: "#eab308", category: "monument" },
  { name: "Train Station", icon: "🚉", color: "#64748b", category: "station" },
];

const LANDMARKS_BY_NAME = new Map(LANDMARKS.map((landmark) => [landmark.name, landmark]));

export const LEVEL_ROUTES: Record<number, string[]> = {
  1: ["Grand Hotel", "City Museum", "Clock Tower", "Sunset Lookout"],
  2: ["Café de Flore", "Riverside Market", "Old Library", "Botanical Garden"],
  3: ["Grand Hotel", "Clock Tower", "Harbor Pier", "City Museum"],
  4: ["Grand Hotel", "City Museum", "Clock Tower", "Riverside Market", "Sunset Lookout"],
  5: ["Grand Hotel", "Riverside Market", "City Museum", "Clock Tower", "Botanical Garden"],
  6: ["Grand Hotel", "City Museum", "Old Library", "Art Gallery", "Train Station"],
  7: ["Grand Hotel", "Café de Flore", "Clock Tower", "Harbor Pier", "Sunset Lookout"],
  8: ["Grand Hotel", "City Museum", "Botanical Garden", "Clock Tower", "Old Library"],
  9: ["Grand Hotel", "Riverside Market", "Art Gallery", "City Museum", "Clock Tower", "Harbor Pier"],
  10: ["Grand Hotel", "Old Library", "Harbor Pier", "Sunset Lookout", "City Museum", "Botanical Garden"],
  11: ["Grand Hotel", "Café de Flore", "Art Gallery", "Clock Tower", "Riverside Market", "Cathedral"],
  12: ["Grand Hotel", "City Museum", "Sunset Lookout", "Old Library", "Clock Tower", "Art Gallery"],
  13: ["Grand Hotel", "Harbor Pier", "Botanical Garden", "Café de Flore", "City Museum", "Clock Tower"],
  14: ["Grand Hotel", "Art Gallery", "City Museum", "Riverside Market", "Old Library", "Sunset Lookout"],
  15: ["Grand Hotel", "Café de Flore", "City Museum", "Clock Tower", "Harbor Pier", "Botanical Garden"],
  16: ["Grand Hotel", "Sunset Lookout", "Old Library", "Art Gallery", "City Museum", "Clock Tower"],
};

export function getLevelLandmarks(level: number): Landmark[] {
  const names = LEVEL_ROUTES[level] ?? LEVEL_ROUTES[1];
  return names.map(
    (name) => LANDMARKS_BY_NAME.get(name) ?? { name, icon: "📍", color: "#64748b", category: "landmark" },
  );
}

const ROUTE_TOPS = [55, 18, 68, 22, 75, 30, 62, 40];

export function routePosition(index: number, count: number): { left: string; top: string } {
  const left = count <= 1 ? 50 : 10 + (index * 82) / (count - 1);
  return { left: `${left}%`, top: `${ROUTE_TOPS[index % ROUTE_TOPS.length]}%` };
}
