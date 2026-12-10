import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv, type HtmlTagDescriptor, type Plugin } from "vite";
import { renderLandingPage } from "./src/components/LandingPage";
import { buildStructuredDataJson } from "./src/seo/structuredData";

const GA4_ID_REGEX = /^G-[A-Z0-9]+$/i;

function buildGa4InitScript(measurementId: string): string {
  const safeIdJson = JSON.stringify(measurementId);
  const srcJson = JSON.stringify(
    `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`,
  );

  return [
    "(function(){",
    "var h=window.location.hostname;",
    'if(h!=="santoahorro.ar"&&h!=="www.santoahorro.ar")return;',
    "window.dataLayer=window.dataLayer||[];",
    "window.gtag=function gtag(){window.dataLayer.push(arguments);};",
    'window.gtag("js",new Date());',
    `window.gtag("config",${safeIdJson});`,
    'var s=document.createElement("script");',
    "s.async=true;",
    `s.src=${srcJson};`,
    "document.head.appendChild(s);",
    "})();",
  ].join("");
}

function santoahorroSeoPrerenderPlugin(gaMeasurementId: string): Plugin {
  let command: "serve" | "build" = "serve";

  return {
    name: "santoahorro-seo-prerender",
    configResolved(resolvedConfig) {
      command = resolvedConfig.command;
    },
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const tags: HtmlTagDescriptor[] = [
          {
            tag: "script",
            attrs: { type: "application/ld+json" },
            children: buildStructuredDataJson(),
            injectTo: "head",
          },
        ];

        if (command !== "build") {
          return { html, tags };
        }

        if (gaMeasurementId.length > 0) {
          if (!GA4_ID_REGEX.test(gaMeasurementId)) {
            throw new Error(
              `Invalid VITE_GA_MEASUREMENT_ID "${gaMeasurementId}": expected GA4 measurement ID matching G-XXXXXXXXXX.`,
            );
          }

          tags.push({
            tag: "script",
            children: buildGa4InitScript(gaMeasurementId),
            injectTo: "head",
          });
        }

        const mountTarget = '<div id="app"></div>';
        if (!html.includes(mountTarget)) {
          throw new Error(
            `Expected ${mountTarget} in index.html for build-time prerendering.`
          );
        }

        return {
          html: html.replace(mountTarget, /*html*/ `<div id="app">${renderLandingPage()}</div>`),
          tags,
        };
      },
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const gaMeasurementId = (
    env.VITE_GA_MEASUREMENT_ID ||
    process.env.VITE_GA_MEASUREMENT_ID ||
    ""
  ).trim();

  return {
    plugins: [tailwindcss(), santoahorroSeoPrerenderPlugin(gaMeasurementId)],
    build: {
      outDir: "dist",
      emptyOutDir: true,
    },
  };
});
