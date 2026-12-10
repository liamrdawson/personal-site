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
      <h1 className="mb-4">Posts</h1>
      <PostList posts={posts} />
    </>
  );
}
