import { useEffect, useRef, useState } from "react";

const links = [["Our Work", "/platforms"], ["Research", "/publications"], ["Events", "/events"], ["About", "/about"]];
function Links({ items }) {
  return items.map(([label, href]) => <a href={href} key={href}>{label}</a>);
}
function Mark() {
  return <a className="mark" href="/"><span>The</span><strong>SozoRock.</strong><span>Foundation</span></a>;
}

export function Header() {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const el = dialog.current;
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    el.showModal();
    const close = () => el.close();
    const desktop = window.matchMedia("(min-width: 55.001rem)");
    desktop.addEventListener("change", close);
    window.addEventListener("pagehide", close);
    return () => {
      document.body.style.overflow = before;
      desktop.removeEventListener("change", close);
      window.removeEventListener("pagehide", close);
      if (el.open) el.close();
    };
  }, [open]);
  return <header className="head dark">
    <div className="wrap bar">
      <Mark />
      <nav aria-label="Main"><Links items={links} /></nav>
      <a className="action" href="/support">Support</a>
      <button type="button" aria-controls="site-menu" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(true)}>Menu</button>
    </div>
    <dialog ref={dialog} id="site-menu" aria-label="Site menu" onClose={() => setOpen(false)}>
      <button type="button" onClick={() => dialog.current.close()}>Close menu</button>
      <nav aria-label="Site" onClick={() => dialog.current.close()}><Links items={links} /><a href="/support">Support</a></nav>
    </dialog>
  </header>;
}

export function Footer() {
  return <footer className="wrap footer">
    <div className="stack"><Mark /><p>Healthier communities. Stronger systems. A say in what's next.</p><a href="/support" className="action">Support our work</a></div>
    <nav aria-label="Our Work"><strong>Our Work</strong><Links items={[
      ["Health Access", "/platforms/health"], ["Workforce Capacity", "/workforce"], ["AI & Society", "/ai-society"], ["SozoRock AI Lab", "/platforms/ai-lab"],
    ]} /></nav>
    <nav aria-label="Research and events"><strong>Research and events</strong><Links items={[
      ["Publications", "/publications"], ["Security Review", "/publication/security-review-no-1"], ["Shelf Life Test", "/shelf-life"], ["Events", "/events"],
    ]} /></nav>
    <nav aria-label="About"><strong>About</strong><Links items={[
      ["Foundation", "/about"], ["Leadership", "/leadership"], ["Partner with us", "/partner"], ["Contact", "/contact"],
    ]} /></nav>
    <div className="rights small">
      <p>© The SozoRock Foundation, Inc. A New York 501(c)(3) public charity. EIN 39-4736725.</p>
      <nav aria-label="Policies"><Links items={[
        ["Privacy Policy", "/privacy"], ["Terms of Use", "/terms"], ["Accessibility", "/accessibility"], ["Nondiscrimination", "/nondiscrimination"], ["Standards", "/standards"],
      ]} /></nav>
    </div>
  </footer>;
}
