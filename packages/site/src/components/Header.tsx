import { Link, useLocation } from "@tanstack/react-router";

/** The site's pages, in the header on every page. */
const PAGES = [
  {
    name: "Posts",
    to: "/",
    current: (path: string) => path === "/" || path.startsWith("/blog/"),
  },
  { name: "About", to: "/about", current: (path: string) => path === "/about" },
] as const;

export function Header() {
  const path = useLocation({ select: (l) => l.pathname });

  return (
    <header className="mx-auto w-full max-w-2xl px-6">
      <div className="border-b border-rule pt-12 pb-8 text-center">
        <Link to="/" className="inline-block">
          <span className="block text-display tracking-caps uppercase">
            Liam Dawson
          </span>
          <span className="mt-1.5 block font-content leading-snug italic">
            Software Engineer
          </span>
        </Link>
        <nav aria-label="Main" className="mt-4 text-small text-ink-muted">
          <ul className="flex justify-center gap-x-6">
            {PAGES.map((page) => {
              const current = page.current(path);
              return (
                <li key={page.to}>
                  <Link
                    to={page.to}
                    aria-current={current ? "page" : undefined}
                    className={`link-quiet ${current ? "text-ink" : ""}`}
                  >
                    {page.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
