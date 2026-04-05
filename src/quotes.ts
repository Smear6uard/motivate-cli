import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export interface Quote {
  text: string;
  author: string;
  category: string;
}

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_PATH = join(__dirname, "..", "data", "quotes.json");

let cachedQuotes: Quote[] | null = null;

export function loadQuotes(): Quote[] {
  if (!cachedQuotes) {
    const raw = readFileSync(DATA_PATH, "utf-8");
    cachedQuotes = JSON.parse(raw) as Quote[];
  }
  return cachedQuotes;
}

export function getCategories(): string[] {
  const quotes = loadQuotes();
  return [...new Set(quotes.map((q) => q.category))].sort();
}

export function filterByCategory(category: string): Quote[] {
  return loadQuotes().filter((q) => q.category === category);
}

export function getRandomQuote(quotes: Quote[]): Quote {
  return quotes[Math.floor(Math.random() * quotes.length)];
}
