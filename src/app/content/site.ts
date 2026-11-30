/**
 * Public website presentation content: route metadata, navigation and FAQ.
 * Commercial truth (launch state, coverage, prices, SLAs) stays in commercialFacts.ts.
 * Nothing here may assert live service, coverage, prices or dates.
 */
import { BUILD_LEDGER, COMPANY, SEO, SITE_MODE } from "./commercialFacts";

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
  /** Exclude from search indexes (404 only). */
  noindex?: boolean;
};

export const SITE_ORIGIN = COMPANY.website; // https://tellinex.com

export const FULL_ROUTES: RouteMeta[] = [
  { path: "/", title: SEO.title, description: SEO.description },
  {
    path: "/services",
    title: "Planned services — Tellinex",
    description:
      "Residential, business, enterprise and wholesale fibre services Tellinex is planning for Jamaica. Pricing is confirmed before any service launches.",
  },
  {
    path: "/about",
    title: "About Tellinex — the team building it",
    description:
      "Tellinex is a Jamaican company building underground-first fibre and digital infrastructure in Jamaica.",
  },
  {
    path: "/register",
    title: "Register your interest — Tellinex",
    description:
      "Tell us where you are and what you need. Registering interest helps us plan the build. It is not a contract and no payment is taken.",
  },
  {
    path: "/availability",
    title: "Future availability at your address — Tellinex",
    description:
      "Register a service address so Tellinex can assess demand and tell you when planning reaches your area. Not a live coverage check.",
  },
  {
    path: "/status",
    title: "Network status updates — Tellinex",
    description:
      "Ask for email updates about future Tellinex service status, filtered by parish and severity. Not a live status feed.",
  },
  {
    path: "/contact",
    title: "Contact Tellinex",
    description:
      "Talk to Tellinex about residential, business, enterprise, wholesale or government connectivity in Jamaica.",
  },
  ...(BUILD_LEDGER.public
    ? [
        {
          path: "/build",
          title: "Build log — Tellinex",
          description:
            "Approved, aggregate figures for the Tellinex underground fibre build in Jamaica: duct laid, chambers installed, premises passed.",
        },
      ]
    : []),
  {
    path: "/reviews",
    title: "Early feedback — Tellinex",
    description: "Moderated early feedback about Tellinex while the network is being built.",
  },
  {
    path: "/privacy",
    title: "Privacy notice (draft) — Tellinex",
    description: "How Tellinex handles the details you submit on this website. Draft under legal review.",
  },
  {
    path: "/terms",
    title: "Terms of use (draft) — Tellinex",
    description: "Terms for using the Tellinex website while the network is being built. Draft under legal review.",
  },
];

export const LANDING_ROUTES: RouteMeta[] = [
  {
    path: "/",
    title: "Tellinex — Fibre for Jamaica, built under the road",
    description:
      "Tellinex is designing an underground-first fibre network for Jamaica. Pre-launch: no service yet. The full website opens when construction starts.",
  },
  {
    path: "/privacy",
    title: "Privacy (draft) — Tellinex",
    description: "This landing page collects no personal data through forms. How emails you send us are handled.",
  },
  {
    path: "/terms",
    title: "Terms of use (draft) — Tellinex",
    description: "Terms for using the Tellinex landing page while the network is being designed.",
  },
];

/** Routes served now. Full-site paths not in this list redirect to / while in landing mode. */
export const ROUTES: RouteMeta[] = SITE_MODE === "landing" ? LANDING_ROUTES : FULL_ROUTES;

export const NOT_FOUND_META: RouteMeta = {
  path: "/404",
  title: "Page not found — Tellinex",
  description: "This page does not exist on tellinex.com.",
  noindex: true,
};

export function metaFor(pathname: string): RouteMeta {
  const clean = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  return ROUTES.find((route) => route.path === clean) ?? NOT_FOUND_META;
}

export const FULL_FAQ: { q: string; a: string }[] = [
  {
    q: "Is Tellinex live yet?",
    a: "Not yet. We are building the network now. There is no live Tellinex retail or business service today, and we will not take orders or payments until service is ready.",
  },
  {
    q: "Where will you build first?",
    a: "We will announce the first build corridor before construction starts. Expansion across Jamaica is a planned programme. Registering your address tells us where demand is, which shapes what we build next.",
  },
  {
    q: "How much will it cost?",
    a: "Prices are not set yet. We will publish confirmed pricing before any service launches, and nothing on this site is a price offer.",
  },
  {
    q: "Why underground?",
    a: "Our design principle is underground, micro-trenched fibre. Buried cable is not exposed to wind, falling trees and vehicle strikes the way cable on poles is. That is intended to reduce storm exposure; it does not remove it.",
  },
  {
    q: "Is registering interest a contract?",
    a: "No. Registering interest is free, does not activate any service and does not commit you to anything. You can ask us to delete your details at any time.",
  },
];

export const LANDING_FAQ: { q: string; a: string }[] = [
  {
    q: "Is Tellinex live yet?",
    a: "No. We are designing the network. There is no Tellinex service today, and we are not taking registrations, orders or payments. The full website opens when construction starts.",
  },
  {
    q: "Why underground?",
    a: "Our design principle is fibre in ducts under the road. Buried cable is not exposed to wind, falling trees and vehicle strikes the way cable on poles is. That is intended to reduce storm exposure; it does not remove it.",
  },
  {
    q: "Who will Tellinex serve?",
    a: "Homes, businesses, large organisations and other operators. Services, coverage and prices will be confirmed before anything launches.",
  },
  {
    q: "How do I get in touch?",
    a: `Email ${COMPANY.publicEmail}. Operators, partners and investors can write to ${COMPANY.enterpriseEmail}.`,
  },
];

export const FAQ = SITE_MODE === "landing" ? LANDING_FAQ : FULL_FAQ;
