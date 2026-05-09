export default function StageNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-rule bg-bg/75 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#stage" className="flex items-center gap-2.5">
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-md bg-bg-3 ring-1 ring-rule-strong">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#38bdf8" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="M14 2v6h6" stroke="#38bdf8" strokeWidth="1.4" />
              <path d="M9 16l2 2 4-4" stroke="#34d399" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span style={{ fontFamily: "var(--font-display)" }} className="text-[18px] font-semibold tracking-[-0.02em]">Conclain</span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex">
          {["Stage", "Routing", "Audit", "Compliance", "Pricing", "Status"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="rounded-md px-3 py-1.5 text-[13px] text-ink-muted hover:bg-bg-3 hover:text-ink">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#" className="hidden text-[13px] text-ink-muted hover:text-ink md:inline">Sign in</a>
          <a href="#cta" className="inline-flex items-center gap-2 rounded-md bg-sky px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-[0_0_18px_rgba(14,165,233,0.4)] hover:bg-sky-2">
            Send envelope
          </a>
        </div>
      </div>
    </header>
  );
}
