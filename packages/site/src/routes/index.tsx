import { createFileRoute } from "@tanstack/react-router";
import { PostList } from "#/components/PostList";
import { getPosts } from "#/lib/sanity/api";

export const Route = createFileRoute("/")({
  loader: () => getPosts(),
  component: Home,
});

function Home() {
  const posts = Route.useLoaderData();

  return (
    <>
      <h1 className="mb-8">Posts</h1>
      <PostList posts={posts} />
    </>
  );
}
