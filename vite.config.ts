import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type HtmlTagDescriptor, type Plugin } from "vite";
import { renderLandingPage } from "./src/components/LandingPage";
import { buildStructuredDataJson } from "./src/seo/structuredData";

function santoahorroSeoPrerenderPlugin(): Plugin {
  let command: "serve" | "build" = "serve";

  return {
    name: "santoahorro-seo-prerender",
    configResolved(resolvedConfig) {
      command = resolvedConfig.command;
    },
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const jsonLdTag: HtmlTagDescriptor = {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: buildStructuredDataJson(),
          injectTo: "head",
        };

        if (command !== "build") {
          return {
            html,
            tags: [jsonLdTag],
          };
        }

        const mountTarget = '<div id="app"></div>';
        if (!html.includes(mountTarget)) {
          throw new Error(
            `Expected ${mountTarget} in index.html for build-time prerendering.`
          );
        }

        return {
          html: html.replace(mountTarget, /*html*/ `<div id="app">${renderLandingPage()}</div>`),
          tags: [jsonLdTag],
        };
      },
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), santoahorroSeoPrerenderPlugin()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
