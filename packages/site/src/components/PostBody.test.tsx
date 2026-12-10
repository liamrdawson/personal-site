import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PostBody, type PostBodyValue } from "./PostBody";

describe("PostBody", () => {
  it("renders text, links, and code blocks", () => {
    const value: PostBodyValue = [
      {
        _type: "block",
        _key: "p1",
        style: "normal",
        markDefs: [{ _type: "link", _key: "l1", href: "https://example.com" }],
        children: [
          { _type: "span", _key: "s1", text: "Read " },
          { _type: "span", _key: "s2", text: "this", marks: ["l1"] },
        ],
      },
      { _type: "code", _key: "c1", language: "ts", code: "const a = 1;" },
    ];

    render(<PostBody value={value} />);

    expect(screen.getByRole("link", { name: "this" })).toHaveAttribute(
      "href",
      "https://example.com",
    );
    expect(screen.getByText("const a = 1;")).toBeVisible();
  });
});
