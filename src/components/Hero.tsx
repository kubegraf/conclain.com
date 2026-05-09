export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px] animate-drift" />
        <div className="absolute right-[-12%] top-1/3 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[120px] animate-float-slow" />
        <div className="absolute inset-0 grain opacity-[0.03]" />
      </div>
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-[12px] font-medium text-ink-muted backdrop-blur-md">
          <span className="relative grid h-2 w-2 place-items-center"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" /><span className="relative h-2 w-2 rounded-full bg-accent" /></span>
          eIDAS · ESIGN · 21 CFR Part 11
        </div>
        <h1 className="mx-auto mt-7 max-w-4xl text-balance text-[44px] font-semibold leading-[1.05] tracking-tight sm:text-[64px] md:text-[78px]">
          Documents, contracts, approvals —{" "}
          <span className="bg-gradient-to-r from-brand-bright via-accent to-brand-bright bg-clip-text text-transparent">concluded.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-pretty text-[17px] leading-relaxed text-ink-muted sm:text-[19px]">
          Conclain is the document confidence platform. Sign, verify, approve and archive — all in one place, audit-grade by default.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href="#cta" className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-[15px] font-medium text-white shadow-xl shadow-accent/30 transition-transform hover:scale-[1.02]">Start a free document
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <a href="#how" className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-6 py-3.5 text-[15px] font-medium text-ink hover:border-accent/60">See the audit trail</a>
        </div>
      </div>
      <div className="mx-auto mt-20 max-w-4xl px-5 sm:px-8">
        <div className="relative rounded-2xl border border-border-strong bg-bg-elev/70 p-2 backdrop-blur-xl shadow-2xl shadow-brand/10">
          <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-brand/10 via-transparent to-accent/10 blur-xl" />
          <div className="rounded-xl border border-border bg-bg-soft p-6 sm:p-8">
            <div className="flex items-center gap-2 pb-5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-3 font-mono text-[11px] text-ink-dim">conclain · audit trail</span>
              <span className="ml-auto rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">● COMPLETE</span>
            </div>
            <ul className="space-y-3 font-mono text-[12.5px] text-ink-muted">
              <Row time="14:02:18 UTC" who="acme.legal@conclain" what="Drafted contract · v1" tone="brand" />
              <Row time="14:08:41 UTC" who="ceo@partner.co" what="Reviewed · 4 redlines · returned" tone="accent" />
              <Row time="14:31:09 UTC" who="acme.legal@conclain" what="Accepted redlines · v2" tone="brand" />
              <Row time="15:12:55 UTC" who="cfo@partner.co" what="Signed · device verified · IP" tone="emerald" />
              <Row time="15:13:08 UTC" who="ceo@acme.com" what="Counter-signed · MFA enforced" tone="emerald" />
              <Row time="15:13:14 UTC" who="conclain.system" what="Sealed · timestamped · archived" tone="emerald" />
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
function Row({ time, who, what, tone }: { time: string; who: string; what: string; tone: "brand" | "accent" | "emerald" }) {
  const dot = tone === "brand" ? "bg-brand-bright" : tone === "accent" ? "bg-accent" : "bg-emerald-400";
  return (
    <li className="flex items-start gap-3">
      <span className={`mt-1.5 h-1.5 w-1.5 flex-none rounded-full ${dot}`} />
      <span className="text-ink-dim">{time}</span>
      <span className="text-ink">{who}</span>
      <span className="text-ink-muted">·</span>
      <span className="flex-1 text-ink-muted">{what}</span>
    </li>
  );
}
