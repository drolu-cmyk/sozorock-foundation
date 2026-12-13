import { createRoot, hydrateRoot } from "react-dom/client";
import { DesignPage } from "./DesignPage";
import "./tokens.css";
import "./components.css";
import "./guide.css";

const root = document.getElementById("root");
if (root.hasChildNodes()) hydrateRoot(root, <DesignPage />);
else createRoot(root).render(<DesignPage />);
