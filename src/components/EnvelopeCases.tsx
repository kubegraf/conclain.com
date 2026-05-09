const CASES = [
  { team: "Legal", icon: "⚖", body: "Contract drafting, redlines, signing — with the audit trail on autopilot." },
  { team: "Operations", icon: "✓", body: "Vendor onboarding, sign-offs, approvals — routed automatically with deadlines that hold." },
  { team: "HR", icon: "✿", body: "Offers, NDAs, attestations, separations — paper trail without paper." },
  { team: "Finance", icon: "$", body: "Invoice approvals, capex sign-offs, board minutes — SOX-friendly out of the box." },
];

export default function EnvelopeCases() {
  return (
    <section className="relative border-y border-rule bg-bg-2/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 style={{ fontFamily: "var(--font-display)" }} className="text-[34px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[44px]">
          Built for every team that signs.
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CASES.map((c) => (
            <article key={c.team} className="rounded-xl border border-rule bg-bg p-6">
              <div className="grid h-11 w-11 place-items-center rounded-md bg-sky/15 text-[20px] text-sky-2">{c.icon}</div>
              <h3 style={{ fontFamily: "var(--font-display)" }} className="mt-4 text-[18px] font-semibold tracking-tight">{c.team}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
