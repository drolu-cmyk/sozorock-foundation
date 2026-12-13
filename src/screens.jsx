import { Frame } from "./site/press";

// Resolve the same component tree before prerendering and before hydration.
// Native document links keep the address, metadata and browser history together.
export async function screen(path) {
  const key = path.replace(/\/+$/, "") || "/";
  if (key === "/") {
    const { HomePage } = await import("./site/home");
    return <Frame><HomePage /></Frame>;
  }
  if (["/platforms", "/platforms/health", "/platforms/ai-lab", "/workforce", "/ai-society"].includes(key)) {
    const { programRoutes } = await import("./site/work");
    const Program = programRoutes[key];
    return <Frame><Program /></Frame>;
  }
  const { App } = await import("./App");
  return <App initialPath={key} />;
}
