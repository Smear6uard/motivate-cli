import { describe, it, expect } from "vitest";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const CLI = join(__dirname, "..", "..", "dist", "index.js");

function run(...args: string[]): { stdout: string; exitCode: number } {
  try {
    const stdout = execFileSync("node", [CLI, ...args], {
      encoding: "utf-8",
    });
    return { stdout, exitCode: 0 };
  } catch (err: any) {
    return { stdout: err.stderr || err.stdout || "", exitCode: err.status };
  }
}

describe("CLI integration", () => {
  it("prints a quote with no args", () => {
    const { stdout, exitCode } = run();
    expect(exitCode).toBe(0);
    expect(stdout).toContain("\u2014"); // em dash before author
  });

  it("--list shows all categories", () => {
    const { stdout, exitCode } = run("--list");
    expect(exitCode).toBe(0);
    expect(stdout).toContain("courage");
    expect(stdout).toContain("growth");
    expect(stdout).toContain("perseverance");
    expect(stdout).toContain("wisdom");
    expect(stdout).toContain("work");
  });

  it("--help shows usage", () => {
    const { stdout, exitCode } = run("--help");
    expect(exitCode).toBe(0);
    expect(stdout).toContain("Usage: motivate");
    expect(stdout).toContain("--category");
  });

  it("--category filters correctly", () => {
    const { stdout, exitCode } = run("--category", "work");
    expect(exitCode).toBe(0);
    expect(stdout).toContain("\u2014"); // has an author
  });

  it("unknown category exits with code 1", () => {
    const { exitCode } = run("--category", "fake");
    expect(exitCode).toBe(1);
  });
});
