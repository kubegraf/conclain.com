interface Stage { name: string; sub: string; status: "done" | "active" | "next"; tone: string }

const STAGES: Stage[] = [
  { name: "Draft", sub: "Maya · 11:30 UTC", status: "done", tone: "emerald" },
  { name: "Routing", sub: "4 signers · sequential", status: "done", tone: "emerald" },
  { name: "Signing", sub: "2 of 4 signed", status: "active", tone: "sky" },
  { name: "Approval", sub: "OPA policy: $50K+ → CFO", status: "next", tone: "amber" },
  { name: "Sealed", sub: "Tamper-evident · ledger", status: "next", tone: "violet" },
  { name: "Archived", sub: "7-yr retention · region EU", status: "next", tone: "slate" },
];

const STATUS: Record<Stage["status"], string> = {
  done: "border-emerald/40 bg-emerald/10 text-emerald-2",
  active: "border-sky/50 bg-sky/15 text-sky-2",
  next: "border-rule-strong bg-bg-2 text-ink-muted",
};

export default function RoutingFlow() {
  return (
    <section id="routing" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 grid gap-4 md:grid-cols-[1.4fr_minmax(0,1fr)] md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-sky-2">// the routing</span>
            <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[34px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
              Six stages, one envelope.{" "}
              <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-sky-2">No paper, all proof.</span>
            </h2>
          </div>
          <p className="text-[14.5px] leading-relaxed text-ink-muted">
            Drag-and-drop signers. Sequential or parallel. Conditional approvals. The whole envelope, end to end.
          </p>
        </div>

        <ol className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {STAGES.map((s, i) => (
            <li key={s.name} className={`step-in rounded-xl border p-5 ${STATUS[s.status]}`} style={{ animationDelay: `${i * 90}ms` }}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] opacity-80">§ {String(i + 1).padStart(2, "0")}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em]">{s.status}</span>
              </div>
              <div style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[20px] font-semibold leading-tight">{s.name}</div>
              <div className="mt-1 text-[12.5px] opacity-80">{s.sub}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
