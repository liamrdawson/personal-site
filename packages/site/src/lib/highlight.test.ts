import { describe, expect, it } from "vitest";
import { highlight } from "./highlight";

describe("highlight", () => {
  it("colours code with Kanagawa Lotus, on paper", async () => {
    const html = await highlight("const answer: number = 42;", "typescript");

    expect(html).toMatch(/^<pre class="shiki kanagawa-paper"/);
    expect(html).toContain("background-color:#eeebe3");
    // Keywords and numbers get their own colours.
    expect(new Set(html.match(/color:#[0-9A-Fa-f]{6}/g)).size).toBeGreaterThan(
      3,
    );
  });

  it("understands the Studio's language names", async () => {
    const go = await highlight("package main", "golang");
    const plain = await highlight("package main", null);
    expect(go).not.toBe(plain);
  });

  it("only uses colours that are readable on the background", async () => {
    const html = await highlight(
      'import { a } from "b";\nconst x = { key: true, n: 1 };\ntry {} catch {}',
      "typescript",
    );
    const faint = ["#d9a594", "#de9800", "#6693bf", "#cc6d00"];
    for (const colour of faint)
      expect(html.toLowerCase()).not.toContain(colour);
  });

  it("escapes the code and shows unknown languages as plain text", async () => {
    const html = await highlight("<script>alert(1)</script>", "cobol");
    expect(html).not.toContain("<script>");
    expect(html).toContain("&#x3C;script>");
  });
});
