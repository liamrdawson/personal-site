import { ELSEWHERE } from "#/lib/site";

/**
 * The header's mirror: a faint rule, then one centred row of small, quiet
 * links to me elsewhere, muted so the footer never competes with the page.
 */
export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-2xl px-6">
      <nav
        aria-label="Elsewhere"
        className="mt-6 border-t border-rule pt-5 pb-8 text-small text-ink-muted"
      >
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {ELSEWHERE.map(({ name, href }) => (
            <li key={name}>
              {/* rel="me": these profiles are mine, for sites that verify it. */}
              <a href={href} rel="me" className="link-quiet">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
