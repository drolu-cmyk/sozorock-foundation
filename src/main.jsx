import { createRoot, hydrateRoot } from "react-dom/client";
import { screen } from "./screens";
import "./design/tokens.css";
import "./design/components.css";
import "./site/press.css";

const container = document.getElementById("root");
const page = await screen(window.location.pathname);
if (container.hasChildNodes()) hydrateRoot(container, page);
else createRoot(container).render(page);
