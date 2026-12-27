// Eleventy config for planetestra.com
import { HtmlBasePlugin } from "@11ty/eleventy";

// Source lives in /src. The build writes finished pages to /_site.
export default function (eleventyConfig) {
  // Prefixes root-relative links with PATH_PREFIX at build time, so links work
  // on a github.io preview address as well as on the custom domain.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  for (const dir of ["css", "js", "assets"]) eleventyConfig.addPassthroughCopy(dir);

  // {{ nations | byKey("lyrr") }} finds one entry in a data file by its key.
  eleventyConfig.addFilter("byKey", (list, key) => list.find(item => item.key === key));

  // {{ timeline | forNation("lyrr") }} keeps the events that involve one nation.
  eleventyConfig.addFilter("forNation", (events, key) => events.filter(e => e.nations.includes(key)));

  // Headings in Markdown pages get an id, so contents lists and links can reach them.
  eleventyConfig.amendLibrary("md", md =>
    md.core.ruler.push("heading_ids", ({ tokens }) => {
      tokens.forEach((token, i) => {
        if (token.type !== "heading_open") return;
        const text = tokens[i + 1].children.map(c => c.content).join("");
        token.attrSet("id", eleventyConfig.getFilter("slugify")(text));
      });
    })
  );

  // {{ content | headings }} lists a page's main headings for "On this page".
  eleventyConfig.addFilter("headings", html =>
    [...html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map(([, id, text]) => ({ id, text }))
  );

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
