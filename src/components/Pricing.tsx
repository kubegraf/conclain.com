const PLANS = [
  { tier: "Free", price: "$0", period: "forever", blurb: "Up to 3 documents/month for personal use.", features: ["3 documents/mo", "E-signature + audit trail", "Mobile + Web", "Community support"], cta: "Start free", highlighted: false },
  { tier: "Pro", price: "$19", period: "per user / mo", blurb: "For solos and small businesses.", features: ["Unlimited documents", "Smart approvals", "Templates + sequences", "Email support"], cta: "Choose Pro", highlighted: true },
  { tier: "Business", price: "$49", period: "per user / mo", blurb: "For teams that need policy + compliance.", features: ["Everything in Pro", "Policy approvals", "SSO + SCIM", "Audit-trail exports", "Priority support"], cta: "Choose Business", highlighted: false },
  { tier: "Enterprise", price: "Custom", period: "let's talk", blurb: "Regulated industries, regional residency.", features: ["Region-locked storage", "Dedicated infra", "Custom SLAs + DPAs", "24/7 support"], cta: "Talk to sales", highlighted: false },
];
export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.2em] text-accent">Pricing</p>
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-tight sm:text-[44px]">Pay for confidence, not for templates.</h2>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <article key={p.tier} className={`relative overflow-hidden rounded-2xl border p-7 ${p.highlighted ? "border-accent bg-gradient-to-br from-accent-soft via-bg-soft to-bg-soft shadow-2xl shadow-accent/15" : "border-border bg-bg-soft"}`}>
              {p.highlighted && (<span className="absolute right-5 top-5 rounded-full border border-accent/40 bg-accent-soft px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-accent">Most chosen</span>)}
              <div className="text-[14px] font-semibold uppercase tracking-[0.16em] text-ink-dim">{p.tier}</div>
              <div className="mt-3 flex items-baseline gap-1.5"><span className="text-[36px] font-semibold tracking-tight">{p.price}</span><span className="text-[13px] text-ink-muted">{p.period}</span></div>
              <p className="mt-2.5 text-[13.5px] text-ink-muted">{p.blurb}</p>
              <ul className="mt-5 space-y-2.5">{p.features.map((f) => (<li key={f} className="flex items-start gap-2 text-[13px] text-ink"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-none text-accent"><path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>{f}</li>))}</ul>
              <a href="#cta" className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-[13.5px] font-medium ${p.highlighted ? "bg-accent text-white" : "border border-border-strong bg-surface text-ink"}`}>{p.cta}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
