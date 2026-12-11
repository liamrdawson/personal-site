import { createFileRoute } from "@tanstack/react-router";
import { PostList } from "#/components/PostList";
import { getPosts } from "#/lib/sanity/api";
import { pageAddress, SITE_NAME } from "#/lib/site";

export const Route = createFileRoute("/")({
  loader: () => getPosts(),
  head: () => {
    const address = pageAddress("/");
    return {
      meta: [
        { property: "og:title", content: SITE_NAME },
        { property: "og:type", content: "website" },
        ...address.meta,
      ],
      links: address.links,
    };
  },
  component: Home,
});

function Home() {
  const posts = Route.useLoaderData();

  return (
    <>
      <p className="mb-12 font-content">
        I build event-driven, serverless systems for a living, and write about
        work, side projects, and the occasional bits of life around it.
      </p>
      {/* The list explains itself; the heading is for screen readers. */}
      <h1 className="sr-only">Posts</h1>
      <PostList posts={posts} />
    </>
  );
}
