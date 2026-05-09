const TILES = [
  { code: "eIDAS", name: "EU electronic ID", note: "Qualified signatures · Adv signatures" },
  { code: "ESIGN", name: "US e-sign act", note: "Including UETA · cross-state" },
  { code: "21 CFR", name: "Part 11 · FDA", note: "Pharma & medical compliant" },
  { code: "SOC 2", name: "Type II · annual", note: "Audit reports under NDA" },
  { code: "HIPAA", name: "BAAs available", note: "On Business + Enterprise" },
  { code: "GDPR", name: "EU + UK", note: "Region-locked storage · DPA public" },
  { code: "ISO", name: "27001 + 27701", note: "Info-sec + privacy mgmt" },
  { code: "BYOK", name: "KMS support", note: "AWS KMS · GCP · Azure Vault" },
];

export default function ComplianceWall() {
  return (
    <section id="compliance" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-2">// compliance</span>
          <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[34px] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
            Procurement-friendly,{" "}
            <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }} className="text-emerald-2">by design.</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {TILES.map((t) => (
            <div key={t.code} className="rounded-md border border-rule bg-bg-2 p-4">
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-sky-2">{t.code}</div>
              <div className="mt-2 text-[14.5px] font-semibold tracking-tight">{t.name}</div>
              <div className="mt-0.5 text-[12px] leading-snug text-ink-muted">{t.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
