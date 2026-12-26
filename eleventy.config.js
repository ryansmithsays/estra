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

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
