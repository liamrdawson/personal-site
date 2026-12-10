import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { PhotoStack } from "./PhotoStack";

const gallery = {
  _type: "gallery" as const,
  _key: "g1",
  display: null,
  images: [1, 2, 3, 4].map((n) => ({
    _type: "image" as const,
    _key: `p${n}`,
    alt: `Photo ${n}`,
    asset: { _type: "reference" as const, _ref: `image-abc${n}-600x800-jpg` },
    crop: null,
    hotspot: null,
  })),
};

const front = () =>
  screen
    .getAllByRole("button")
    .filter((b) => b.dataset.front === "true")
    .map((b) => b.querySelector("img")?.alt);

describe("PhotoStack", () => {
  it("shows every photo, with the first on top", () => {
    render(<PhotoStack gallery={gallery} />);

    expect(screen.getAllByRole("img")).toHaveLength(4);
    expect(front()).toEqual(["Photo 1"]);
    expect(screen.getByAltText("Photo 3")).toHaveAttribute("width", "600");
  });

  it("brings a hovered photo to the front, and resets when the mouse leaves", async () => {
    const user = userEvent.setup();
    const { container } = render(<PhotoStack gallery={gallery} />);

    await user.hover(screen.getByAltText("Photo 3"));
    expect(front()).toEqual(["Photo 3"]);

    await user.hover(screen.getByAltText("Photo 4"));
    expect(front()).toEqual(["Photo 4"]);

    fireEvent.pointerLeave(container.firstElementChild as Element, {
      pointerType: "mouse",
    });
    expect(front()).toEqual(["Photo 1"]);
  });

  it("brings a tapped or focused photo to the front", async () => {
    const user = userEvent.setup();
    render(<PhotoStack gallery={gallery} />);

    await user.click(screen.getByRole("button", { name: "Photo 2" }));
    expect(front()).toEqual(["Photo 2"]);

    await user.tab();
    expect(front()).toEqual(["Photo 3"]);
  });
});
