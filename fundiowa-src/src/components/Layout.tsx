import { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Finder & Map", end: true },
  { to: "/grants", label: "Grant Programs", end: false },
  { to: "/contacts", label: "State & Regional Contacts", end: false },
  { to: "/about", label: "About", end: false },
];

export function Layout() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const reset = () => {
      if (window.innerWidth > 950) setOpen(false);
    };
    window.addEventListener("resize", reset);
    return () => window.removeEventListener("resize", reset);
  }, []);

  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main")?.focus();
          document.getElementById("main")?.scrollIntoView({ block: "start" });
        }}
      >
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <NavLink to="/" className="wordmark" onClick={() => setOpen(false)}>Iowa Grant Finder</NavLink>
          <nav className="nav" aria-label="Primary">
            {LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end}>{link.label}</NavLink>
            ))}
          </nav>
          <Link to={{ pathname: "/", hash: "city-search-panel" }} className="nav-cta" onClick={() => setOpen(false)}>Find a city</Link>
          <button
            type="button"
            className="mobile-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <nav className="mobile-nav" hidden={!open} aria-label="Mobile">
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} onClick={() => setOpen(false)}>{link.label}</NavLink>
          ))}
          <Link to={{ pathname: "/", hash: "city-search-panel" }} onClick={() => setOpen(false)}>Find a city</Link>
        </nav>
      </header>
      <main id="main" className="shell" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">Iowa Municipal Grant Finder</div>
            <p className="footer-copy">Independent planning prototype for Iowa cities. Confirm eligibility, deadlines, and contacts with the administering agency before applying.</p>
          </div>
          <div className="footer-cols">
            <div>
              <strong>Finder</strong>
              <NavLink to="/">Finder & Map</NavLink>
              <NavLink to="/grants">Grant Programs</NavLink>
              <NavLink to="/contacts">State & Regional Contacts</NavLink>
              <NavLink to="/about">About</NavLink>
            </div>
            <div>
              <strong>Coverage</strong>
              <span>939 Iowa cities</span>
              <span>99 counties</span>
              <span>IA-01 through IA-04</span>
              <span>DOT Districts 1 through 6</span>
            </div>
            <div>
              <strong>Sources</strong>
              <a href="https://www.legis.iowa.gov/docs/code/40.1.pdf" target="_blank" rel="noreferrer">Iowa Code 40.1</a>
              <a href="https://iowadot.gov" target="_blank" rel="noreferrer">Iowa DOT</a>
              <a href="https://opportunityiowa.gov/community/community-infrastructure/cdbg-programs" target="_blank" rel="noreferrer">IEDA CDBG</a>
              <a href="https://www.iowadnr.gov/programs-services/resource-enhancement-protection-reap/reap-funding-opportunities" target="_blank" rel="noreferrer">Iowa DNR REAP</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Not an official State of Iowa website</span>
          <span>Contacts and program rules checked December 26, 2026</span>
        </div>
      </footer>
    </>
  );
}
