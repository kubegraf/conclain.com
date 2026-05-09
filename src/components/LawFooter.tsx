const COLS = [
  { t: "Product", l: ["Stage", "Routing", "Audit trail", "Compliance"] },
  { t: "Use cases", l: ["Legal", "Operations", "HR", "Finance"] },
  { t: "Trust", l: ["SOC 2 report", "ISO certs", "DPA", "Subprocessors"] },
  { t: "Company", l: ["About", "Press", "Careers", "Contact"] },
];

export default function LawFooter() {
  return (
    <footer className="border-t border-rule bg-bg-2/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_repeat(4,1fr)]">
        <div>
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-md bg-bg-3 ring-1 ring-rule-strong">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#38bdf8" strokeWidth="1.4" />
                <path d="M14 2v6h6M9 16l2 2 4-4" stroke="#34d399" strokeWidth="1.4" />
              </svg>
            </span>
            <span style={{ fontFamily: "var(--font-display)" }} className="text-[18px] font-semibold tracking-[-0.02em]">Conclain</span>
          </div>
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-ink-muted">
            The document confidence platform. Sign, verify, approve and archive — every act on the record.
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.t}>
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-dim">{c.t}</div>
            <ul className="mt-3 space-y-2">
              {c.l.map((x) => <li key={x}><a href="#" className="text-[13px] text-ink-muted hover:text-ink">{x}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-rule px-5 py-6 text-center font-mono text-[11px] text-ink-dim sm:px-8">
        © {new Date().getFullYear()} Conclain · London · NYC · Singapore · ledger 8412 · uptime 99.99%
      </div>
    </footer>
  );
}
