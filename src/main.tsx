import { hydrateRoot, createRoot } from "react-dom/client";
import { App } from "./App";
import "./fonts.css";
import "./styles.css";
const el = document.getElementById("root")!;
const app = <App path={window.location.pathname} />;
if (el.hasChildNodes()) hydrateRoot(el, app);
else createRoot(el).render(app);
