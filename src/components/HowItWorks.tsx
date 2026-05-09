const STEPS = [
  { n: "01", title: "Upload", body: "Drag in a PDF or compose in Conclain. Detect signers, fields and clauses automatically." },
  { n: "02", title: "Route", body: "Send for sign, approval, or both. Sequential or parallel. With reminders that actually work." },
  { n: "03", title: "Conclude", body: "Sealed, timestamped, archived. Audit trail exportable forever. Replayable in court." },
];
export default function HowItWorks() {
  return (
    <section id="how" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.2em] text-brand-bright">Three steps</p>
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-tight sm:text-[44px]">From draft to <span className="bg-gradient-to-r from-brand-bright to-accent bg-clip-text text-transparent">signed and sealed.</span></h2>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <article key={s.n} className="relative rounded-2xl border border-border bg-bg-soft p-7 hover:-translate-y-0.5 hover:border-accent/40 transition-all">
              <div className="font-mono text-[13px] tracking-[0.18em] text-accent">{s.n}</div>
              <h3 className="mt-3 text-[20px] font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
