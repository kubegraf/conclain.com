interface Signer { who: string; role: string; status: "signed" | "awaiting" | "in-app"; time?: string; tone: string }

const SIGNERS: Signer[] = [
  { who: "Maya Ramirez", role: "CEO · Acme Inc", status: "signed", time: "11:42 UTC", tone: "emerald" },
  { who: "Daniel Kim", role: "Founder · Lumin Co", status: "signed", time: "11:58 UTC", tone: "emerald" },
  { who: "Reza Patel", role: "GC · Acme Inc", status: "in-app", tone: "sky" },
  { who: "Sara Hu", role: "GC · Lumin Co", status: "awaiting", tone: "amber" },
];

const STATUS: Record<Signer["status"], { label: string; ring: string; ink: string; bg: string }> = {
  signed: { label: "Signed", ring: "ring-emerald/40", ink: "text-emerald-2", bg: "bg-emerald/10" },
  "in-app": { label: "Signing now", ring: "ring-sky/40", ink: "text-sky-2", bg: "bg-sky/10" },
  awaiting: { label: "Awaiting", ring: "ring-amber/40", ink: "text-amber", bg: "bg-amber/10" },
};

export default function DocumentStage() {
  return (
    <section id="stage" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="glow-soft absolute -top-32 left-1/3 h-[480px] w-[480px] rounded-full bg-sky/20 blur-[140px]" />
        <div className="glow-soft absolute -bottom-32 right-1/3 h-[420px] w-[420px] rounded-full bg-violet/15 blur-[140px]" style={{ animationDelay: "-3s" }} />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_minmax(0,1.1fr)] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-rule-strong bg-bg-2 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-sky-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" /> eIDAS · ESIGN · 21 CFR Part 11
          </span>
          <h1 style={{ fontFamily: "var(--font-display)" }} className="mt-7 text-[44px] font-semibold leading-[1.04] tracking-[-0.025em] text-balance sm:text-[64px] lg:text-[78px]">
            Documents,
            <br />
            <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-sky-2">concluded.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-ink-muted">
            Conclain is the document confidence platform. Sign. Verify. Approve. Archive. Every act on the record — court-ready by default, painlessly so.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#cta" className="inline-flex items-center gap-2 rounded-md bg-sky px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_0_22px_rgba(14,165,233,0.35)] hover:bg-sky-2">
              Send your first envelope
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a href="#audit" className="inline-flex items-center gap-2 rounded-md border border-rule-stronger bg-bg-2 px-5 py-2.5 text-[14px] font-medium hover:bg-bg-3">
              See the audit trail
            </a>
          </div>
        </div>

        {/* Document stage */}
        <div className="relative">
          <div className="float-paper relative">
            {/* Paper */}
            <div className="relative w-full max-w-[420px] mx-auto rounded-md bg-paper px-7 pt-8 pb-10 text-ink-paper shadow-[0_40px_100px_-30px_rgba(0,0,0,0.7)]">
              <div className="text-[10px] uppercase tracking-[0.22em] text-ink-paper-muted">Master Services Agreement</div>
              <div style={{ fontFamily: "var(--font-display)" }} className="mt-1 text-[18px] font-semibold leading-snug">
                Acme Inc. & Lumin Co.
              </div>
              <div className="mt-3 h-px bg-paper-rule" />

              <div className="mt-4 space-y-1.5 text-[10.5px] leading-relaxed text-ink-paper-muted">
                <p>WHEREAS the parties wish to enter into an agreement for the supply of services...</p>
                <p>NOW THEREFORE, in consideration of the mutual covenants herein, the parties agree as follows:</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div className="rounded-sm bg-paper-2 p-2">
                    <div className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-ink-paper-muted">§1 · Scope</div>
                    <div className="mt-0.5 text-[10px] leading-tight">Services as described in Schedule A; territory worldwide.</div>
                  </div>
                  <div className="rounded-sm bg-paper-2 p-2">
                    <div className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-ink-paper-muted">§2 · Term</div>
                    <div className="mt-0.5 text-[10px] leading-tight">36 months, auto-renew unless terminated per §11.</div>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-paper-rule pt-4">
                <SignBlock for="Maya Ramirez" name="Maya Ramirez" role="CEO · Acme Inc" signed />
                <SignBlock for="Daniel Kim" name="Daniel Kim" role="Founder · Lumin Co" signed />
              </div>

              {/* Seal */}
              <div className="absolute -bottom-7 -right-6 grid h-20 w-20 place-items-center text-[9px] uppercase tracking-[0.16em] text-emerald-2">
                <span className="seal-spin absolute inset-0">
                  <svg viewBox="0 0 80 80" className="h-full w-full">
                    <defs>
                      <path id="cir-c" d="M 40 40 m -32 0 a 32 32 0 1 1 64 0 a 32 32 0 1 1 -64 0" />
                    </defs>
                    <text fill="#34d399" fontFamily="JetBrains Mono, monospace" fontSize="6.5" letterSpacing="2">
                      <textPath href="#cir-c">CONCLAIN · SEALED · 11:58 UTC · </textPath>
                    </text>
                  </svg>
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald/15 ring-1 ring-emerald/40">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="#34d399" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </div>
            </div>

            {/* Signers panel beside */}
            <div className="absolute -right-3 -top-3 hidden w-[230px] rounded-md border border-rule-strong bg-bg-2 p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] sm:block">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">SIGNERS · 4</div>
              <ul className="mt-2.5 space-y-2">
                {SIGNERS.map((s) => {
                  const st = STATUS[s.status];
                  return (
                    <li key={s.who} className={`rounded-md ${st.bg} px-2.5 py-2 text-[11px] ring-1 ${st.ring}`}>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-ink">{s.who}</span>
                        <span className={`font-mono text-[9.5px] ${st.ink}`}>{st.label}</span>
                      </div>
                      <div className="text-[10px] text-ink-muted">{s.role}</div>
                      {s.time && <div className="mt-0.5 font-mono text-[9.5px] text-ink-dim">{s.time}</div>}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SignBlock({ name, role, signed }: { for: string; name: string; role: string; signed: boolean }) {
  return (
    <div className="text-[9px] text-ink-paper-muted">
      <div className="font-mono uppercase tracking-[0.18em]">Signed by</div>
      {signed ? (
        <svg viewBox="0 0 200 50" className="mt-1 h-10 w-full">
          <path
            d="M 8 38 Q 22 8, 36 32 T 70 22 Q 92 4, 110 28 T 158 22"
            fill="none"
            stroke="#0ea5e9"
            strokeWidth="2"
            strokeLinecap="round"
            className="pen-stroke"
          />
        </svg>
      ) : (
        <div className="mt-1 h-10 rounded border border-dashed border-paper-rule" />
      )}
      <div className="mt-1 border-t border-paper-rule pt-1 text-[10px] font-semibold text-ink-paper">{name}</div>
      <div className="text-[8.5px] text-ink-paper-muted">{role}</div>
    </div>
  );
}
