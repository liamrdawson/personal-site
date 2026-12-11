import { ELSEWHERE } from "#/lib/site";

/** Grey with a faint underline; darkens to ink on hover or when pressed. */
const FOOTER_LINK =
  "underline decoration-rule decoration-1 underline-offset-[0.22em] transition-colors duration-250 ease-out [-webkit-tap-highlight-color:transparent] hover:text-ink hover:decoration-current active:text-ink active:decoration-current";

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
              <a href={href} rel="me" className={FOOTER_LINK}>
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
