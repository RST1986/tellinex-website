import { Building, Building2, Check, Globe, Home } from "lucide-react";
import LegalNoticeLinks from "../components/LegalNoticeLinks";
import { ButtonLink, Container, PageHeader } from "../components/site/ui";
import NetworkStory from "../components/site/stories/NetworkStory";
import {
  NETWORK_DESIGN_PRINCIPLE,
  PRICING_CTA_ENTERPRISE,
  PRICING_CTA_REGISTER,
  PRICING_PUBLIC_WORDING,
} from "../content/commercialFacts";

/** Governance codes → words people read. The codes themselves never render. */
const PRICE_LABEL: Record<typeof PRICING_PUBLIC_WORDING, string> = {
  PRICING_TO_BE_CONFIRMED: "Pricing confirmed before launch",
};
const CTA_LABEL: Record<typeof PRICING_CTA_REGISTER | typeof PRICING_CTA_ENTERPRISE, string> = {
  REGISTER_FOR_LAUNCH_UPDATES: "Get launch updates",
  CONTACT_ENTERPRISE_TEAM: "Talk to our team",
};

const TIERS = [
  {
    icon: Home,
    name: "Residential fibre",
    audience: "For homes",
    summary: "Fibre to your home, designed around symmetrical, gigabit-class speeds.",
    features: [
      "Gigabit-class symmetrical design intent",
      "Underground-first build",
      "Installation and equipment details confirmed before launch",
    ],
    price: PRICING_PUBLIC_WORDING,
    cta: PRICING_CTA_REGISTER,
    href: "/register",
  },
  {
    icon: Building,
    name: "Business fibre",
    audience: "For shops, offices and hotels",
    summary: "Dedicated business connectivity, with service levels agreed before launch.",
    features: [
      "Dedicated business connectivity",
      "Fault-response targets set before launch",
      "Service levels are agreed in writing, not on this website",
    ],
    price: PRICING_PUBLIC_WORDING,
    cta: PRICING_CTA_REGISTER,
    href: "/register",
  },
  {
    icon: Building2,
    name: "Enterprise",
    audience: "For large organisations and government",
    summary: "Bespoke connectivity designed around your sites and your redundancy needs.",
    features: [
      "Dedicated circuits and dark fibre",
      "Redundancy and integration designed per organisation",
      "Contractual terms by agreement",
    ],
    price: PRICING_PUBLIC_WORDING,
    cta: PRICING_CTA_ENTERPRISE,
    href: "/contact",
  },
  {
    icon: Globe,
    name: "Wholesale & backhaul",
    audience: "For carriers and operators",
    summary: "Transport and tower fibre on underground plant, with open access as the design intent.",
    features: [
      "Wholesale transport and tower fibre",
      "IRU and dark-fibre products to be confirmed",
      "Open-access model as design intent",
    ],
    price: PRICING_PUBLIC_WORDING,
    cta: PRICING_CTA_ENTERPRISE,
    href: "/contact",
  },
];

export default function Services() {
  return (
    <>
      <PageHeader
        title="What we plan to offer."
        lead={`${NETWORK_DESIGN_PRINCIPLE.value} None of these services is live yet, and no price on this page is an offer.`}
      />

      <NetworkStory />

      <Container className="py-16 md:py-20">
        <div className="grid gap-5 md:grid-cols-2">
          {TIERS.map((tier) => (
            <article
              key={tier.name}
              className="flex flex-col rounded-[var(--tlx-radius-lg)] bg-[var(--tlx-white)] p-7 shadow-[var(--tlx-shadow-card)] sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[var(--tlx-lime-soft)]">
                  <tier.icon aria-hidden="true" size={24} strokeWidth={1.9} />
                </span>
                <span className="rounded-full bg-[var(--tlx-paper)] px-3 py-1 text-[0.8rem] font-bold text-[var(--tlx-ink-muted)] shadow-[inset_0_0_0_1px_var(--tlx-line)]">
                  Planned
                </span>
              </div>
              <p className="mb-0 mt-6 text-[0.88rem] font-semibold text-[var(--tlx-teal-text)]">{tier.audience}</p>
              <h2 className="mb-0 mt-1 text-[1.6rem] font-extrabold tracking-[-0.02em]">{tier.name}</h2>
              <p className="mb-0 mt-3 text-[1.02rem] leading-relaxed text-[var(--tlx-ink-2)]">{tier.summary}</p>
              <ul className="mb-0 mt-6 flex-1 space-y-3 p-0">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex list-none items-start gap-3 text-[0.98rem] leading-snug text-[var(--tlx-ink-2)]">
                    <Check aria-hidden="true" size={18} strokeWidth={2.4} className="mt-0.5 shrink-0 text-[var(--tlx-teal-text)]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-4 border-t border-[var(--tlx-line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="m-0 text-[0.95rem] font-bold text-[var(--tlx-ink)]">{PRICE_LABEL[tier.price]}</p>
                <ButtonLink to={tier.href} variant={tier.href === "/register" ? "primary" : "dark"} arrow>
                  {CTA_LABEL[tier.cta]}
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>

        <p className="mx-auto mb-0 mt-12 max-w-[640px] text-center text-[0.95rem] leading-relaxed text-[var(--tlx-ink-muted)]">
          No price on this page is an offer. Service levels are targets until they are agreed in a written contract.
          Speeds describe the design intent for future products.
        </p>
        <LegalNoticeLinks />
      </Container>
    </>
  );
}
