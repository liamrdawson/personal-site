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
    .filter((b) => b.getAttribute("aria-current") === "true")
    .map((b) => b.querySelector("img")?.alt);

const stack = () =>
  screen.getByRole("figure", { name: "Photo stack, 4 photos" });

/** A touch gesture on the pile, from one point to another. */
function touch(from: [number, number], to: [number, number] = from) {
  const target = screen.getByAltText("Photo 1");
  const at = ([clientX, clientY]: [number, number]) => ({
    pointerType: "touch",
    clientX,
    clientY,
  });
  fireEvent.pointerDown(target, at(from));
  fireEvent.pointerUp(target, at(to));
  const moved = Math.abs(to[0] - from[0]) > 10;
  if (!moved) fireEvent.click(target);
}

describe("PhotoStack", () => {
  it("shows every photo as a labelled stack, with the first on top", () => {
    render(<PhotoStack gallery={gallery} />);

    expect(stack()).toBeInTheDocument();
    expect(screen.getAllByRole("img")).toHaveLength(4);
    expect(front()).toEqual(["Photo 1"]);
    expect(screen.getByAltText("Photo 3")).toHaveAttribute("width", "600");
  });

  it("brings a hovered photo to the front, and resets when the mouse leaves", async () => {
    const user = userEvent.setup();
    render(<PhotoStack gallery={gallery} />);

    await user.hover(screen.getByAltText("Photo 3"));
    expect(front()).toEqual(["Photo 3"]);

    await user.hover(screen.getByAltText("Photo 4"));
    expect(front()).toEqual(["Photo 4"]);

    fireEvent.pointerLeave(stack(), { pointerType: "mouse" });
    expect(front()).toEqual(["Photo 1"]);
  });

  it("brings a clicked or keyboard-focused photo to the front", async () => {
    const user = userEvent.setup();
    render(<PhotoStack gallery={gallery} />);

    await user.click(screen.getByRole("button", { name: "Photo 2" }));
    expect(front()).toEqual(["Photo 2"]);

    await user.tab();
    expect(front()).toEqual(["Photo 3"]);
  });

  it("shows the next photo on each tap, wherever the pile is tapped", () => {
    render(<PhotoStack gallery={gallery} />);

    touch([100, 100]);
    expect(front()).toEqual(["Photo 2"]);
    touch([100, 100]);
    touch([100, 100]);
    touch([100, 100]);
    expect(front()).toEqual(["Photo 1"]);
  });

  it("moves forward and back with sideways swipes, but not vertical scrolls", () => {
    render(<PhotoStack gallery={gallery} />);

    touch([200, 100], [100, 110]);
    expect(front()).toEqual(["Photo 2"]);

    touch([100, 100], [200, 90]);
    expect(front()).toEqual(["Photo 1"]);

    touch([100, 100], [80, 300]);
    expect(front()).toEqual(["Photo 1"]);
  });

  it("announces the photo in front to screen readers after a change", () => {
    render(<PhotoStack gallery={gallery} />);
    const status = stack().querySelector("[aria-live]");
    expect(status).toHaveTextContent("");

    touch([100, 100]);
    expect(status).toHaveTextContent("Photo 2 of 4: Photo 2");
  });
});
