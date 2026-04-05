import { describe, it, expect } from "vitest";
import {
  loadQuotes,
  getCategories,
  filterByCategory,
  getRandomQuote,
} from "../quotes.js";

describe("loadQuotes", () => {
  it("loads all 50 quotes", () => {
    const quotes = loadQuotes();
    expect(quotes).toHaveLength(50);
  });

  it("each quote has text, author, and category", () => {
    const quotes = loadQuotes();
    for (const q of quotes) {
      expect(q.text).toBeTruthy();
      expect(q.author).toBeTruthy();
      expect(q.category).toBeTruthy();
    }
  });
});

describe("getCategories", () => {
  it("returns exactly 5 sorted categories", () => {
    const categories = getCategories();
    expect(categories).toEqual([
      "courage",
      "growth",
      "perseverance",
      "wisdom",
      "work",
    ]);
  });
});

describe("filterByCategory", () => {
  it("returns only quotes from the specified category", () => {
    const quotes = filterByCategory("courage");
    expect(quotes.length).toBeGreaterThan(0);
    for (const q of quotes) {
      expect(q.category).toBe("courage");
    }
  });

  it("returns empty array for unknown category", () => {
    expect(filterByCategory("nonexistent")).toEqual([]);
  });
});

describe("getRandomQuote", () => {
  it("returns a quote from the provided array", () => {
    const quotes = loadQuotes();
    const quote = getRandomQuote(quotes);
    expect(quotes).toContainEqual(quote);
  });
});
