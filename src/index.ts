#!/usr/bin/env node
import chalk from "chalk";
import {
  loadQuotes,
  getCategories,
  filterByCategory,
  getRandomQuote,
} from "./quotes.js";

function printUsage(): void {
  console.log(`
Usage: motivate [options]

Options:
  --category <name>  Show a quote from a specific category
  --list             List available categories
  --help             Show this help message
`);
}

function printQuote(text: string, author: string): void {
  console.log();
  console.log(`  ${chalk.bold.cyan(`"${text}"`)}`);
  console.log();
  console.log(`    ${chalk.dim.white(`\u2014 ${author}`)}`);
  console.log();
}

function main(): void {
  const args = process.argv.slice(2);

  if (args.includes("--help")) {
    printUsage();
    return;
  }

  if (args.includes("--list")) {
    const categories = getCategories();
    console.log("\nAvailable categories:\n");
    for (const cat of categories) {
      console.log(`  - ${cat}`);
    }
    console.log();
    return;
  }

  const catIndex = args.indexOf("--category");
  if (catIndex !== -1) {
    const category = args[catIndex + 1];
    if (!category) {
      console.error("Error: --category requires a category name.");
      printUsage();
      process.exit(1);
    }

    const available = getCategories();
    if (!available.includes(category)) {
      console.error(`Error: Unknown category "${category}".`);
      console.error(`Available categories: ${available.join(", ")}`);
      process.exit(1);
    }

    const quotes = filterByCategory(category);
    const quote = getRandomQuote(quotes);
    printQuote(quote.text, quote.author);
    return;
  }

  if (args.length > 0) {
    console.error(`Error: Unknown option "${args[0]}".`);
    printUsage();
    process.exit(1);
  }

  const quotes = loadQuotes();
  const quote = getRandomQuote(quotes);
  printQuote(quote.text, quote.author);
}

main();
