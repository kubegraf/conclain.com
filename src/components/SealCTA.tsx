export default function SealCTA() {
  return (
    <section id="cta" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="glow-soft absolute -top-24 left-1/3 h-[480px] w-[480px] rounded-full bg-sky/15 blur-[140px]" />
      </div>
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 style={{ fontFamily: "var(--font-display)" }} className="text-[44px] font-semibold leading-[1.04] tracking-[-0.025em] sm:text-[64px]">
          End every document<br />
          <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-sky-2">with confidence.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[15.5px] leading-relaxed text-ink-muted">
          Free for individuals. Pay only when your team needs the audit trail to scale.
        </p>

        <form className="mx-auto mt-9 grid max-w-md gap-3 sm:grid-cols-[1fr_auto]">
          <input type="email" required placeholder="you@firm.com" className="rounded-md border border-rule-stronger bg-bg-2 px-5 py-3.5 text-[14.5px] outline-none focus:border-sky" />
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-md bg-sky px-6 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_0_22px_rgba(14,165,233,0.35)] hover:bg-sky-2">
            Get started <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </form>
      </div>
    </section>
  );
}
