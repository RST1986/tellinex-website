import { useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router";
import { COMPANY } from "../content/commercialFacts";
import { metaFor, SITE_ORIGIN } from "../content/site";

/** Minimal chrome for SITE_MODE="landing": logo, one contact action, short footer. No forms, no assistant. */
export default function LandingLayout() {
  const location = useLocation();

  useEffect(() => {
    const meta = metaFor(location.pathname);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", `${SITE_ORIGIN}${meta.path === "/" ? "/" : meta.path}`);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[var(--tlx-bg)] text-[var(--tlx-ink)] [font-family:var(--tlx-font-sans)]">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="site-header relative z-50">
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
              className="block h-7 w-auto sm:h-[30px]"
            />
          </Link>
          <a
            href={`mailto:${COMPANY.publicEmail}`}
            className="inline-flex min-h-11 items-center rounded-full px-4 text-[0.95rem] font-semibold text-[var(--tlx-ink)] no-underline shadow-[inset_0_0_0_1.5px_var(--tlx-line-strong)] transition-shadow hover:shadow-[inset_0_0_0_1.5px_var(--tlx-ink)]"
          >
            Contact
          </a>
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="relative z-10 flex-1 outline-none">
        <Outlet />
      </main>

      <footer className="relative z-10 bg-[var(--tlx-night)] text-[var(--tlx-paper)]">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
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
              className="mb-4 block h-8 w-auto"
            />
            <p className="m-0 max-w-[360px] text-[0.95rem] leading-relaxed text-[var(--tlx-night-text)]">
              Underground-first fibre for Jamaica. Pre-launch: no service yet.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-[0.92rem] text-[var(--tlx-night-text)] md:items-end">
            <a href={`mailto:${COMPANY.publicEmail}`} className="text-[var(--tlx-paper)] no-underline hover:underline">
              {COMPANY.publicEmail}
            </a>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link viewTransition to="/privacy" className="text-[var(--tlx-paper)] no-underline hover:underline">
                Privacy
              </Link>
              <Link viewTransition to="/terms" className="text-[var(--tlx-paper)] no-underline hover:underline">
                Terms
              </Link>
              <span>© 2026 {COMPANY.marketName}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
