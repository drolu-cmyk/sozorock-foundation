import { Frame } from "./site/press";

// Resolve the same component tree before prerendering and before hydration.
// Native document links keep the address, metadata and browser history together.
export async function screen(path) {
  const key = path.replace(/\/+$/, "") || "/";
  if (key === "/") {
    const { HomePage } = await import("./site/home");
    return <Frame><HomePage /></Frame>;
  }
  if (key === "/platforms/ai-lab") {
    const { AiLabPage } = await import("./site/lab");
    return <Frame><AiLabPage /></Frame>;
  }
  if (["/platforms", "/platforms/health", "/workforce", "/ai-society"].includes(key)) {
    const { programRoutes } = await import("./site/work");
    const Program = programRoutes[key];
    return <Frame><Program /></Frame>;
  }
  if (key === "/shelf-life") {
    const { ShelfLifePage } = await import("./site/shelf-life");
    return <Frame><ShelfLifePage /></Frame>;
  }
  if (key === "/publications" || key === "/security-review" || key.startsWith("/publication/")) {
    const { researchScreen } = await import("./site/research");
    const content = researchScreen(key);
    if (content) return <Frame>{content}</Frame>;
  }
  const { App } = await import("./App");
  return <App initialPath={key} />;
}
