interface Plan { name: string; price: string; sub: string; lines: { k: string; v: string }[]; cta: string; star?: boolean }

const PLANS: Plan[] = [
  { name: "Free", price: "$0", sub: "for individuals", lines: [
    { k: "envelopes / mo", v: "3" },
    { k: "audit trail", v: "yes" },
    { k: "templates", v: "5" },
    { k: "support", v: "community" },
  ], cta: "Start free" },
  { name: "Pro", price: "$19", sub: "/ user / month", lines: [
    { k: "envelopes / mo", v: "unlimited" },
    { k: "audit trail", v: "exports" },
    { k: "templates", v: "unlimited" },
    { k: "support", v: "email · 1d" },
  ], cta: "Choose Pro", star: true },
  { name: "Business", price: "$49", sub: "/ user / month", lines: [
    { k: "envelopes / mo", v: "unlimited" },
    { k: "policy approvals", v: "OPA-grade" },
    { k: "SSO + SCIM", v: "yes" },
    { k: "support", v: "priority" },
  ], cta: "Choose Business" },
  { name: "Enterprise", price: "Custom", sub: "regulated industries", lines: [
    { k: "region", v: "custom · on-prem" },
    { k: "DPA", v: "custom + 21 CFR" },
    { k: "support", v: "24/7 + SA" },
    { k: "audit", v: "annual on file" },
  ], cta: "Talk to legal" },
];

export default function PlanLedger() {
  return (
    <section id="pricing" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-2">// pricing</span>
          <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[34px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
            Pay for confidence.{" "}
            <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-sky-2">Not for templates.</span>
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <article key={p.name} className={`relative overflow-hidden rounded-xl border p-6 ${p.star ? "border-sky bg-bg-2 shadow-[0_30px_60px_-20px_rgba(14,165,233,0.30)]" : "border-rule bg-bg-2"}`}>
              {p.star && <span className="absolute right-5 top-5 rounded-sm bg-sky/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-2">Most chosen</span>}
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">{p.name}</div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span style={{ fontFamily: "var(--font-display)" }} className="text-[36px] font-semibold tracking-[-0.02em]">{p.price}</span>
                <span className="text-[12.5px] text-ink-muted">{p.sub}</span>
              </div>
              <dl className="mt-5 divide-y divide-rule">
                {p.lines.map((l) => (
                  <div key={l.k} className="grid grid-cols-2 py-2 text-[12.5px]">
                    <dt className="text-ink-muted">{l.k}</dt>
                    <dd className="text-right font-mono">{l.v}</dd>
                  </div>
                ))}
              </dl>
              <a href="#cta" className={`mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-md py-2.5 text-[13px] font-semibold ${p.star ? "bg-sky text-white hover:bg-sky-2" : "border border-rule-stronger bg-bg-3 hover:bg-bg-4"}`}>
                {p.cta} →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
