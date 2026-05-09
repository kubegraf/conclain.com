interface Entry { time: string; ip: string; who: string; action: string; tone: string; tag: string }

const ENTRIES: Entry[] = [
  { time: "2026-05-08 · 11:30:04 UTC", ip: "203.0.113.4 · MUM", who: "Maya · CEO Acme", action: "Drafted MSA · v1 · 4 schedules", tone: "sky", tag: "DRAFT" },
  { time: "2026-05-08 · 11:32:18 UTC", ip: "203.0.113.4 · MUM", who: "Maya", action: "Routed to 4 signers · sequential", tone: "sky", tag: "ROUTE" },
  { time: "2026-05-08 · 11:42:06 UTC", ip: "198.51.100.21 · LDN", who: "Maya · device verified", action: "Signed § 14 · MFA · Apple TouchID", tone: "emerald", tag: "SIGN" },
  { time: "2026-05-08 · 11:51:48 UTC", ip: "203.0.113.7 · BLR", who: "Reza · GC Acme", action: "Reviewed · 4 redlines · returned to Maya", tone: "amber", tag: "REVIEW" },
  { time: "2026-05-08 · 11:54:09 UTC", ip: "203.0.113.4 · MUM", who: "Maya", action: "Accepted redlines · v2", tone: "sky", tag: "EDIT" },
  { time: "2026-05-08 · 11:58:22 UTC", ip: "192.0.2.40 · NYC", who: "Daniel · Founder Lumin", action: "Signed § 14 · biometric · ID verified", tone: "emerald", tag: "SIGN" },
  { time: "2026-05-08 · 11:58:37 UTC", ip: "internal", who: "conclain.system", action: "OPA policy · $48K < $50K · auto-approved", tone: "violet", tag: "POLICY" },
  { time: "2026-05-08 · 11:58:42 UTC", ip: "internal", who: "conclain.system", action: "Sealed · timestamped · ledger entry 8412", tone: "violet", tag: "SEAL" },
  { time: "2026-05-08 · 11:58:43 UTC", ip: "internal", who: "conclain.system", action: "Archived · 7yr retention · region EU", tone: "slate", tag: "ARCHIVE" },
];

const TONE_DOT: Record<string, string> = {
  emerald: "bg-emerald-2",
  sky: "bg-sky-2",
  amber: "bg-amber",
  violet: "bg-violet",
  slate: "bg-slate-2",
};

export default function AuditTimeline() {
  return (
    <section id="audit" className="relative border-y border-rule bg-bg-2/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 grid gap-4 md:grid-cols-[1.4fr_minmax(0,1fr)] md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet">// the audit trail</span>
            <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[34px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
              Court-ready. <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-sky-2">Every act.</span>
            </h2>
          </div>
          <p className="text-[14.5px] leading-relaxed text-ink-muted">
            Every action is timestamped, IP-attributed, device-fingerprinted, and chained to the previous one. Export as JSON or PDF — auditors prefer the export over their own files.
          </p>
        </div>

        <div className="relative grid gap-4 lg:grid-cols-[1fr_minmax(0,420px)]">
          <ol className="relative">
            <span aria-hidden="true" className="absolute left-[18px] top-3 bottom-3 w-px bg-gradient-to-b from-transparent via-rule-strong to-transparent" />
            {ENTRIES.map((e, i) => (
              <li key={i} className="relative grid grid-cols-[44px_1fr] items-start gap-3 py-3 step-in" style={{ animationDelay: `${i * 60}ms` }}>
                <span className={`mt-1.5 grid h-3 w-3 flex-none place-items-center rounded-full ring-4 ring-bg-2/60 ${TONE_DOT[e.tone]}`} />
                <div className="grid gap-3 sm:grid-cols-[200px_1fr] sm:items-baseline rounded-md border border-rule bg-bg p-3.5">
                  <div>
                    <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">{e.time}</div>
                    <div className="mt-0.5 font-mono text-[10.5px] text-ink-muted">{e.ip}</div>
                  </div>
                  <div>
                    <div className="text-[13px]">
                      <span className="font-semibold text-ink">{e.who}</span>
                      <span className="text-ink-muted"> · {e.action}</span>
                    </div>
                    <span className={`mt-1.5 inline-flex items-center rounded-sm border px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] ${
                      e.tone === "emerald" ? "border-emerald/40 text-emerald-2" :
                      e.tone === "sky" ? "border-sky/40 text-sky-2" :
                      e.tone === "amber" ? "border-amber/40 text-amber" :
                      e.tone === "violet" ? "border-violet/40 text-violet" : "border-slate-2/40 text-slate-2"
                    }`}>
                      {e.tag}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <aside className="lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-xl border border-rule-strong bg-bg p-5">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-dim">EXPORT</div>
              <div className="mt-3 grid gap-2">
                {[
                  { f: "audit-trail.pdf", k: "PDF · 4 pages · stamped" },
                  { f: "audit.ndjson", k: "ndjson · webhook-friendly" },
                  { f: "lineage.html", k: "browseable lineage report" },
                  { f: "evidence.zip", k: "PDF + originals + hash" },
                ].map((x) => (
                  <div key={x.f} className="flex items-center justify-between rounded-md border border-rule bg-bg-2 px-3 py-2 text-[12px]">
                    <span className="font-mono text-ink-muted">{x.f}</span>
                    <span className="font-mono text-[10.5px] text-ink-dim">{x.k}</span>
                  </div>
                ))}
              </div>
              <a href="#" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-sky px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-sky-2">
                Export full evidence pack →
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
