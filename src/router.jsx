import { useEffect, useState } from "react";

const EXTERNAL_PLATFORM_ROUTES = new Map([
  ["/platforms/cbcap", "https://cbcap.sozorockfoundation.org/"],
  ["/platforms/cb-cap", "https://cbcap.sozorockfoundation.org/"],
]);

const resolvedHref = (href = "") => EXTERNAL_PLATFORM_ROUTES.get(href) || href;

export function useCurrentPath(initialPath = "/") {
  const [location, setLocation] = useState(() => ({
    pathname: typeof window === "undefined" ? initialPath : window.location.pathname || "/",
    hash: typeof window === "undefined" ? "" : window.location.hash || "",
  }));

  useEffect(() => {
    const update = () => setLocation({ pathname: window.location.pathname || "/", hash: window.location.hash || "" });
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);

  return location;
}

export function Link({ href, children, className = "", onClick, ...props }) {
  const targetHref = resolvedHref(href);

  return <a href={targetHref} className={className} onClick={onClick} {...props}>{children}</a>;
}
