import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./app/App";

/** Build-time render of one route to static HTML (see scripts/prerender.mjs). */
export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
}

export { ROUTES, FULL_ROUTES, NOT_FOUND_META, FAQ, SITE_ORIGIN } from "./app/content/site";
export { SITE_MODE } from "./app/content/commercialFacts";
