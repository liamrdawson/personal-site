import { Link } from "@tanstack/react-router";
import { formatYear } from "#/lib/date";

export type PostSummary = {
  _id: string;
  title: string | null;
  slug: string | null;
  publishedAt?: string | null;
};

/**
 * Every post, newest first, one row each: the year it came out, then its
 * title, underlined as links are everywhere on the site. A long title wraps
 * under the year.
 */
export function PostList({ posts }: { posts: PostSummary[] }) {
  if (posts.length === 0) {
    return <p className="font-content text-ink-muted">No posts yet.</p>;
  }

  return (
    <ul className="space-y-3 font-content">
      {posts.map((post) =>
        post.slug ? (
          <li key={post._id} className="leading-snug">
            {post.publishedAt && (
              <time
                dateTime={post.publishedAt}
                className="mr-3 text-ink-muted tabular-nums"
              >
                {formatYear(post.publishedAt)}
              </time>
            )}
            <h2 className="inline font-content text-body leading-snug font-normal tracking-normal">
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="border-b border-current transition-colors duration-250 ease-out hover:border-transparent"
              >
                {post.title ?? "Untitled"}
              </Link>
            </h2>
          </li>
        ) : null,
      )}
    </ul>
  );
}
