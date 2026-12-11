import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getAbout, getPost, getPosts } from "#/lib/sanity/api";
import { renderApp } from "#/test/renderApp";

vi.mock("#/lib/sanity/api", () => ({
  getPosts: vi.fn(),
  getPost: vi.fn(),
  getAbout: vi.fn(),
}));

const posts = [
  {
    _id: "1",
    title: "First post",
    slug: "first-post",
    publishedAt: "2025-10-01T09:00:00Z",
  },
  {
    _id: "2",
    title: "Second post",
    slug: "second-post",
    publishedAt: null,
  },
];

describe("site", () => {
  beforeEach(() => {
    vi.mocked(getPosts).mockResolvedValue(posts);
    vi.mocked(getAbout).mockResolvedValue({
      description: "About Liam",
      photos: [1, 2, 3].map((n) => ({
        _key: `p${n}`,
        alt: `Portrait ${n}`,
        asset: { _type: "reference", _ref: `image-abc${n}-600x750-jpg` },
        crop: null,
        hotspot: null,
      })),
      body: [
        {
          _type: "block",
          _key: "a",
          style: "normal",
          markDefs: [],
          children: [{ _type: "span", _key: "b", text: "Hi, I’m Liam." }],
        },
      ],
    });
    vi.mocked(getPost).mockImplementation(async ({ data }) => {
      const post = posts.find((p) => p.slug === data.slug);
      return post
        ? {
            _id: post._id,
            title: post.title,
            description: `About ${post.title}`,
            publishedAt: "2026-01-02T00:00:00Z",
            mainImage: {
              alt: `Photo for ${post.title}`,
              asset: {
                _type: "reference",
                _ref: "image-abc123-1400x1000-jpg",
              },
              crop: null,
              hotspot: null,
            },
            body: [
              {
                _type: "block",
                _key: "a",
                style: "normal",
                markDefs: [],
                children: [
                  { _type: "span", _key: "b", text: "Hello from the body" },
                ],
              },
            ],
          }
        : null;
    });
  });

  it("shows a header and every post title on the home page", async () => {
    await renderApp("/");

    expect(await screen.findByRole("banner")).toHaveTextContent("Liam Dawson");
    expect(screen.getByRole("link", { name: "First post" })).toHaveAttribute(
      "href",
      "/blog/first-post",
    );
    expect(screen.getByRole("link", { name: "Second post" })).toBeVisible();
  });

  it("lists the year each post came out, with only the title a link", async () => {
    await renderApp("/");

    const first = (
      await screen.findByRole("heading", { name: "First post" })
    ).closest("li");
    expect(first).toHaveTextContent(/^2025\s*First post$/);
    expect(
      screen.getByRole("link", { name: "First post" }),
    ).not.toHaveTextContent("2025");
  });

  it("links to GitHub and LinkedIn from the footer", async () => {
    await renderApp("/");
    const footer = await screen.findByRole("navigation", { name: "Elsewhere" });
    expect(
      within(footer)
        .getAllByRole("link")
        .map((l) => l.textContent),
    ).toEqual(["GitHub", "LinkedIn"]);
    expect(
      within(footer).getByRole("link", { name: "GitHub" }),
    ).toHaveAttribute("href", "https://github.com/liamrdawson");
  });

  it("marks where you are in the header's navigation", async () => {
    await renderApp("/");
    const nav = await screen.findByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "Posts" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    // A post belongs to Posts, which also leads back to the list.
    await userEvent
      .setup()
      .click(screen.getByRole("link", { name: "First post" }));
    await screen.findByRole("heading", { level: 1, name: "First post" });
    const posts = within(
      screen.getByRole("navigation", { name: "Main" }),
    ).getByRole("link", { name: "Posts" });
    expect(posts).toHaveAttribute("aria-current", "page");
    expect(posts).toHaveAttribute("href", "/");
  });

  it("shows the About page, marked in the navigation", async () => {
    await renderApp("/about");
    expect(
      await screen.findByRole("heading", { level: 1, name: "About" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Hi, I’m Liam.")).toBeInTheDocument();
    // Photos come from Sanity's image CDN, sized for the screen.
    const photo = screen.getByAltText("Portrait 2");
    expect(photo.getAttribute("src")).toContain("cdn.sanity.io");
    expect(photo.getAttribute("srcset")).toContain("1200w");
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "About" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(
      within(nav).getByRole("link", { name: "Posts" }),
    ).not.toHaveAttribute("aria-current");
  });

  it("opens a post when its title is clicked", async () => {
    const { router } = await renderApp("/");

    await userEvent.click(
      await screen.findByRole("link", { name: "Second post" }),
    );

    expect(
      await screen.findByRole("heading", { level: 1, name: "Second post" }),
    ).toBeVisible();
    expect(screen.getByText("Hello from the body")).toBeVisible();
    expect(
      screen.getByRole("img", { name: "Photo for Second post" }),
    ).toHaveAttribute("src", expect.stringContaining("abc123-1400x1000.jpg"));
    expect(router.state.location.pathname).toBe("/blog/second-post");
    expect(getPost).toHaveBeenCalledWith({ data: { slug: "second-post" } });
  });

  it("shows not found for an unknown post", async () => {
    await renderApp("/blog/nope");

    expect(await screen.findByText(/doesn't exist/)).toBeVisible();
  });
});
