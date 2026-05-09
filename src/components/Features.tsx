type Icon = "sign" | "approve" | "version" | "audit" | "plug" | "shield";
const FEATURES: { icon: Icon; title: string; body: string }[] = [
  { icon: "sign", title: "E-signature", body: "Compliant with eIDAS, ESIGN, 21 CFR Part 11. Signed in seconds, sealed forever." },
  { icon: "approve", title: "Smart approvals", body: "Route documents through any policy — sequential, parallel, conditional. Auto-escalate when stuck." },
  { icon: "version", title: "Version history", body: "Every redline, every comment, every change — captured and replayable. The diff is your friend." },
  { icon: "audit", title: "Audit trail", body: "Who, when, where, on what device — captured for every action. Exportable as a tamper-evident record." },
  { icon: "plug", title: "Integrations", body: "Native to Drive, Notion, Slack, Salesforce, HRIS. Works where your team already lives." },
  { icon: "shield", title: "Compliance, by default", body: "SOC 2, ISO 27001, HIPAA, GDPR. Region-locked storage available. Audit-ready evidence in one click." },
];
export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.2em] text-accent">Capabilities</p>
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-tight sm:text-[44px]">Six surfaces. One source of truth.</h2>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <article key={f.title} className="group relative overflow-hidden rounded-2xl border border-border bg-bg-soft p-7 transition-all hover:border-accent/40 hover:bg-bg-elev">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent ring-1 ring-inset ring-accent/30"><Ico name={f.icon} /></div>
              <h3 className="mt-5 text-[18px] font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-muted">{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Ico({ name }: { name: Icon }) {
  const p = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "sign": return (<svg {...p}><path d="M3 17l4-4 4 4 6-6 4 4M21 19H3" /></svg>);
    case "approve": return (<svg {...p}><circle cx="12" cy="12" r="9" /><path d="M9 12l2 2 4-4" /></svg>);
    case "version": return (<svg {...p}><circle cx="6" cy="6" r="2" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="12" r="2" /><path d="M6 8v8M8 18h6a4 4 0 0 0 4-4M8 6h6a4 4 0 0 1 4 4" /></svg>);
    case "audit": return (<svg {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M9 13l2 2 4-4" /></svg>);
    case "plug": return (<svg {...p}><rect x="9" y="2" width="6" height="6" rx="1" /><path d="M12 8v4M9 14h6M10 14v8M14 14v8" /></svg>);
    case "shield": return (<svg {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>);
  }
}
