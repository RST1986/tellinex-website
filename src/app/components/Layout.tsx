import { useEffect, useState } from "react";
import { Outlet, Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import AIChatWidget from "./AIChatWidget";
import { Button } from "./ui/button";
import { BUILD_LEDGER, COMPANY } from "../content/commercialFacts";
import { metaFor, SITE_ORIGIN } from "../content/site";
import { useRevealSafe } from "../lib/useRevealSafe";

/** Full route list (footer + mobile). Desktop shows the primary subset. */
const NAV = [
  { to: "/", label: "Home", primary: false },
  { to: "/services", label: "Services", primary: true },
  { to: "/about", label: "About", primary: true },
  { to: "/availability", label: "Availability", primary: true },
  { to: "/status", label: "Status", primary: false },
  { to: "/contact", label: "Contact", primary: true },
  { to: "/register", label: "Register interest", primary: false },
  { to: "/reviews", label: "Early feedback", primary: false },
  ...(BUILD_LEDGER.public ? [{ to: "/build", label: "Build log", primary: false }] : []),
];

const FOOTER_HEADING_CLASS = "mb-4 mt-0 [font-family:var(--tlx-font-display)] text-[0.78rem] font-bold uppercase tracking-[0.14em] text-[var(--tlx-night-text)]";
const FOOTER_LINK_CLASS = "block py-1.5 [font-family:var(--tlx-font-sans)] text-[0.95rem] text-[var(--tlx-paper)] no-underline opacity-90 transition-opacity hover:opacity-100 hover:underline";

/** Renders the assistant only when the server reports it is configured (fails closed). */
function useAssistantAvailable(): boolean {
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    fetch("/api/ai-chat-status", { signal: controller.signal, cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { available?: unknown } | null) => {
        if (!cancelled) setAvailable(data?.available === true);
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);
  return available;
}

function useRouteHead(pathname: string) {
  useEffect(() => {
    const meta = metaFor(pathname);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", `${SITE_ORIGIN}${meta.path === "/" ? "/" : meta.path}`);
  }, [pathname]);
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const assistantAvailable = useAssistantAvailable();
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useRouteHead(location.pathname);

  // Close mobile menu on route change + scroll to top
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useRevealSafe(".reveal-safe", location.pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[var(--tlx-bg)] text-[var(--tlx-ink)] [font-family:var(--tlx-font-sans)]">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {/* ─── HEADER ─── */}
      <header
        className={`site-header sticky top-0 z-50 bg-[var(--tlx-bg-nav)] [backdrop-filter:saturate(1.4)_blur(14px)] transition-shadow ${
          scrolled || menuOpen ? "shadow-[0_1px_0_var(--tlx-line)]" : ""
        }`}
      >
        <nav aria-label="Primary" className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
          <Link viewTransition to="/" className="flex shrink-0 items-center rounded-lg" aria-label="Tellinex home">
            <img
              src="/brand/tellinex-lli@2x.png"
              srcSet="/brand/tellinex-lli@2x.webp 258w, /brand/tellinex-lli@3x.webp 387w"
              sizes="(min-width: 640px) 121px, 113px"
              alt="Tellinex"
              width={121}
              height={30}
              decoding="async"
              className="block h-7 w-auto sm:h-[30px] [filter:drop-shadow(0_0_10px_var(--tlx-glow-primary))]"
            />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {NAV.filter((n) => n.primary).map((n) => {
              const active = location.pathname === n.to;
              return (
                <Link viewTransition
                  key={n.to}
                  to={n.to}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-2 [font-family:var(--tlx-font-sans)] text-[0.95rem] font-semibold no-underline transition-colors ${
                    active
                      ? "bg-[var(--tlx-surface-2)] text-[var(--tlx-ink)]"
                      : "text-[var(--tlx-text-muted)] hover:text-[var(--tlx-ink)]"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link viewTransition
              to="/register"
              className="hidden min-h-11 items-center rounded-full bg-[var(--tlx-accent)] px-5 [font-family:var(--tlx-font-display)] text-[0.95rem] font-bold text-[var(--tlx-primary-contrast)] no-underline transition-transform active:scale-[0.98] sm:inline-flex"
            >
              Register interest
            </Link>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-11 rounded-full text-[var(--tlx-ink)] hover:bg-[var(--tlx-bg-elevated)] hover:text-[var(--tlx-ink)] lg:hidden"
              aria-label={menuOpen ? "Close primary navigation" : "Open primary navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-primary-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </nav>

      </header>

      {/* Mobile menu (outside the header: its backdrop-filter would trap position:fixed) */}
      {menuOpen && (
        <div
          id="mobile-primary-navigation"
          className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-[var(--tlx-bg-overlay)] px-5 pb-10 pt-4 lg:hidden"
        >
          <ul className="m-0 list-none p-0">
            {NAV.map((n) => {
              const active = location.pathname === n.to;
              return (
                <li key={n.to} className="border-b border-[var(--tlx-line)]">
                  <Link viewTransition
                    to={n.to}
                    aria-current={active ? "page" : undefined}
                    onClick={() => {
                      setMenuOpen(false);
                    }}
                    className={`flex min-h-14 items-center [font-family:var(--tlx-font-display)] text-[1.35rem] font-bold tracking-[-0.01em] no-underline ${
                      active ? "text-[var(--tlx-primary)]" : "text-[var(--tlx-ink)]"
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link viewTransition
            to="/register"
            className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-[var(--tlx-accent)] [font-family:var(--tlx-font-display)] text-[1rem] font-bold text-[var(--tlx-primary-contrast)] no-underline"
          >
            Register interest
          </Link>
          <p className="mt-4 text-center text-[0.9rem] text-[var(--tlx-text-muted)]">
            Pre-launch · registering interest is free and not a contract
          </p>
        </div>
      )}

      {/* ─── PAGE CONTENT ─── */}
      <main id="main" tabIndex={-1} className="relative z-10 flex-1 outline-none">
        <Outlet />
      </main>

      {/* ─── FOOTER ─── */}
      <footer className="relative z-10 bg-[var(--tlx-night)] text-[var(--tlx-paper)]">
        <div className="mx-auto w-full max-w-[1200px] px-5 pb-10 pt-16 sm:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <img
                src="/brand/tellinex-lli-on-dark@2x.png"
                srcSet="/brand/tellinex-lli-on-dark@2x.webp 258w, /brand/tellinex-lli-on-dark@3x.webp 387w"
                sizes="129px"
                alt="Tellinex"
                width={129}
                height={32}
                loading="lazy"
                decoding="async"
                className="mb-5 block h-8 w-auto [filter:drop-shadow(0_0_8px_var(--tlx-glow-primary-soft))]"
              />
              <p className="m-0 max-w-[320px] text-[0.95rem] leading-relaxed text-[var(--tlx-night-text)]">
                A Jamaican company building underground-first fibre and digital infrastructure. Pre-launch: no live
                service yet.
              </p>
              <div className="mt-6 h-[3px] w-14 rounded-full [background:linear-gradient(90deg,var(--tlx-primary),var(--tlx-accent))] [box-shadow:0_0_8px_var(--tlx-glow-accent-soft)]" />
            </div>

            <nav aria-label="Footer navigation">
              <h2 className={FOOTER_HEADING_CLASS}>Explore</h2>
              {NAV.map((n) => (
                <Link viewTransition
                  key={n.to}
                  to={n.to}
                  aria-current={location.pathname === n.to ? "page" : undefined}
                  className={FOOTER_LINK_CLASS}
                >
                  {n.label}
                </Link>
              ))}
            </nav>

            <div>
              <h2 className={FOOTER_HEADING_CLASS}>Planned services</h2>
              {["Residential fibre", "Business fibre", "Enterprise", "Wholesale & backhaul"].map((s) => (
                <Link viewTransition key={s} to="/services" className={FOOTER_LINK_CLASS}>
                  {s}
                </Link>
              ))}
            </div>

            <div>
              <h2 className={FOOTER_HEADING_CLASS}>Contact</h2>
              <a href={`mailto:${COMPANY.publicEmail}`} className={FOOTER_LINK_CLASS}>
                {COMPANY.publicEmail}
              </a>
              <a href={`mailto:${COMPANY.enterpriseEmail}`} className={FOOTER_LINK_CLASS}>
                {COMPANY.enterpriseEmail}
              </a>
              <p className="m-0 py-1.5 text-[0.95rem] text-[var(--tlx-night-text)]">{COMPANY.hqCity}</p>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-[var(--tlx-night-2)] pt-6 text-[0.88rem] text-[var(--tlx-night-text)] sm:flex-row sm:items-center sm:justify-between">
            <p className="m-0">© 2026 {COMPANY.legalName}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link viewTransition to="/privacy" className="text-[var(--tlx-paper)] no-underline hover:underline">
                Privacy (draft)
              </Link>
              <Link viewTransition to="/terms" className="text-[var(--tlx-paper)] no-underline hover:underline">
                Terms (draft)
              </Link>
              <span>Legal pages are drafts under legal review</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ─── AI CHAT WIDGET ─── */}
      {assistantAvailable && <AIChatWidget />}
    </div>
  );
}
