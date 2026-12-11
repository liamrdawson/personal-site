import kanagawaLotus from "@shikijs/themes/kanagawa-lotus";
import {
  createHighlighterCore,
  type HighlighterCore,
  type ThemeRegistration,
} from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

/** Languages offered by the Studio's code block that posts are likely to use. */
const LANGUAGES = [
  import("@shikijs/langs/css"),
  import("@shikijs/langs/diff"),
  import("@shikijs/langs/dockerfile"),
  import("@shikijs/langs/go"),
  import("@shikijs/langs/html"),
  import("@shikijs/langs/javascript"),
  import("@shikijs/langs/json"),
  import("@shikijs/langs/jsx"),
  import("@shikijs/langs/markdown"),
  import("@shikijs/langs/python"),
  import("@shikijs/langs/shellscript"),
  import("@shikijs/langs/sql"),
  import("@shikijs/langs/toml"),
  import("@shikijs/langs/tsx"),
  import("@shikijs/langs/typescript"),
  import("@shikijs/langs/yaml"),
];

/** The site's paper-deep colour, behind code. */
const BACKGROUND = "#eeebe3";

/**
 * Kanagawa Lotus's colours that are too faint to read on paper, each darkened
 * (same hue) to at least 4.5:1 against the background, the WCAG AA minimum.
 */
const DARKER: Record<string, string> = {
  "#716e61": "#6b685b",
  "#77713f": "#706a38",
  "#836f4a": "#7a6642",
  "#4e8ca2": "#317085",
  "#597b75": "#4e6f69",
  "#6693bf": "#406c96",
  "#6e915f": "#507241",
  "#6f894e": "#577036",
  "#b35b79": "#a34c6b",
  "#c84053": "#bd364b",
  "#cc6d00": "#ab4e00",
  "#d7474b": "#c2323a",
  "#d9a594": "#8c5d4e",
  "#de9800": "#9b5900",
  "#e82424": "#d4000b",
};

/** Kanagawa Lotus on the site's paper, readable. */
const THEME: ThemeRegistration = {
  ...kanagawaLotus,
  name: "kanagawa-paper",
  bg: BACKGROUND,
  colors: { ...kanagawaLotus.colors, "editor.background": BACKGROUND },
  tokenColors: kanagawaLotus.tokenColors?.map((rule) => {
    const colour = rule.settings.foreground?.toLowerCase();
    return colour && DARKER[colour]
      ? { ...rule, settings: { ...rule.settings, foreground: DARKER[colour] } }
      : rule;
  }),
};

/** Names the Studio's code block uses that Shiki knows by another name. */
const ALIASES: Record<string, string> = { golang: "go" };

let highlighter: Promise<HighlighterCore> | undefined;

/**
 * Code as HTML, coloured with Kanagawa Lotus on paper. Runs on the server,
 * so no highlighting code reaches the browser. Shiki escapes the code itself.
 * Unknown languages are shown as plain text in the theme's colours.
 */
export async function highlight(code: string, language?: string | null) {
  highlighter ??= createHighlighterCore({
    themes: [THEME],
    langs: LANGUAGES,
    // Pure JavaScript, so it runs on Cloudflare Workers without WebAssembly.
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });
  const shiki = await highlighter;

  const name = language ? (ALIASES[language] ?? language) : "text";
  const lang = shiki.getLoadedLanguages().includes(name) ? name : "text";

  return shiki.codeToHtml(code, { lang, theme: THEME.name as string });
}
