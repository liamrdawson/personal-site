import { Link } from "@tanstack/react-router";

export type PostSummary = {
  _id: string;
  title: string | null;
  slug: string | null;
};

export function PostList({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) {
    return <p className="font-content text-neutral-500">No posts yet.</p>;
  }

  return (
    <ul className="list-disc space-y-1 pl-4 font-content">
      {posts.map((post) =>
        post.slug ? (
          <li key={post._id} className="w-fit">
            <Link
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="border-b border-current transition-colors duration-250 ease-out hover:border-transparent"
            >
              {post.title ?? "Untitled"}
            </Link>
          </li>
        ) : null,
      )}
    </ul>
  );
}
