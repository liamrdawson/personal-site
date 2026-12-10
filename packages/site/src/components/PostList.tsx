import { Link } from "@tanstack/react-router";

export type PostSummary = {
  _id: string;
  title: string | null;
  slug: string | null;
};

export function PostList({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) {
    return <p className="text-neutral-500">No posts yet.</p>;
  }

  return (
    <ul className="space-y-3">
      {posts.map((post) =>
        post.slug ? (
          <li key={post._id}>
            <Link
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="text-lg underline-offset-4 hover:underline"
            >
              {post.title ?? "Untitled"}
            </Link>
          </li>
        ) : null,
      )}
    </ul>
  );
}
