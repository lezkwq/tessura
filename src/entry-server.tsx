import { renderToString } from "react-dom/server";
import { App } from "./App";
import { site, plans } from "./data/site";
import { pageMetadata } from "./data/routes";
export function render(path: string) {
  return renderToString(<App path={path} />);
}
export const metadata = { site, plans, pages: pageMetadata };
