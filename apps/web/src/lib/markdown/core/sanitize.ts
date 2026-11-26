/**
 * HTML sanitization for rendered wiki markdown.
 *
 * Wiki pages allow inline HTML (`markdownOptions.allowHtml`), and the server
 * stores the rendered result in `wiki_pages.rendered_html`, which the page
 * injects with `dangerouslySetInnerHTML`. Without this step any `<script>`,
 * `on*` handler or `javascript:` link written into a page would run for every
 * reader. `rehype-raw` parses that raw HTML into real nodes so the sanitizer can
 * see it, and `rehype-sanitize` removes anything outside the schema below.
 *
 * The schema starts from the library default and adds only what the wiki's own
 * remark plugins emit: the `{{embed:…}}` iframe and the `kosmo-block` element.
 */

import type { PluggableList } from "unified";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema, type Options } from "rehype-sanitize";

const attributes = defaultSchema.attributes ?? {};

export const wikiSanitizeSchema: Options = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames ?? []), "iframe", "kosmo-block"],
  attributes: {
    ...attributes,
    // Heading anchors, code highlighting and remark-attrs all set class and id.
    "*": [...(attributes["*"] ?? []), "className", "id"],
    iframe: ["src", "title", "loading", "width", "height", "allow", "allowFullScreen"],
    "kosmo-block": ["kind", "slug"],
  },
  // Keep the default protocol allow-list (http, https, mailto, ...): it blocks
  // `javascript:` and `data:` URLs on href and src.
};

/**
 * Plugins that run right after remark-rehype: parse raw HTML, then sanitize it.
 * They must run before rehype-slug and rehype-highlight, so the classes and ids
 * those plugins add are not stripped.
 */
export const wikiSanitizePlugins: PluggableList = [
  rehypeRaw,
  [rehypeSanitize, wikiSanitizeSchema],
];
