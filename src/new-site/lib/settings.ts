import fs from "node:fs";
import path from "node:path";

// Settings a non-developer can change in the admin screen. Each one is a small file in content/new-site/settings/.
export function getOffer(): Record<string, unknown> {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "content/new-site/settings/offer.json"), "utf8"));
  } catch {
    return {}; // popup.js falls back to its built-in defaults
  }
}

function readJson<T>(file: string, fallback: T): T {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "content/new-site/settings", file), "utf8")) as T;
  } catch {
    return fallback;
  }
}

// ---------- films on the home page ("HUB in motion") ----------
export type Film = { file: string; poster: string; label: string; title: string; line: string; preview?: string };
export function getFilms(): Film[] {
  return readJson<{ films: Film[] }>("films.json", { films: [] }).films ?? [];
}

// ---------- published prices and payment stages ----------
type Tiers = { essential: string; premium: string; luxe: string };
export type Prices = {
  note: string;
  homes: ({ home: string } & Tiers)[];
  kitchen: Tiers;
  wardrobe: Tiers;
  scope: { tier: string; covers: string }[];
  payment: { lead: string; stages: { when: string; share: string }[] };
  pages: Record<"fullHome" | "kitchen" | "wardrobe" | "cost", { heading: string; lead: string }>;
};
export function getPrices(): Prices {
  return readJson<Prices>("prices.json", {} as Prices);
}
