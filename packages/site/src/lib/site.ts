/** The site's public address. Link previews and search engines use it. */
export const SITE_URL = "https://liamrd.co.uk";

export const SITE_NAME = "Liam Dawson";

/**
 * Tags that give a page's one true address, so LinkedIn and other link
 * previews show it, whatever URL was shared (with tracking parameters, an old
 * domain or a workers.dev address).
 */
export function pageAddress(path: string) {
  const url = new URL(path, SITE_URL).href;
  return {
    meta: [{ property: "og:url", content: url }],
    links: [{ rel: "canonical", href: url }],
  };
}

/** Where else to find me, linked from every page's footer. */
export const ELSEWHERE = [
  { name: "GitHub", href: "https://github.com/liamrdawson" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/liamrdawson/" },
];
