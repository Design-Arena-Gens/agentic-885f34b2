import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-24 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
            Tally Prime TDL Toolkit
          </span>
          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">
            Design, document, and ship Tally Prime extensions faster than ever.
          </h1>
          <p className="max-w-2xl text-lg text-slate-600">
            Consolidate specs, templates, and validation workflows for TDL in one
            web studio. Prototype ledger automations, test field controls, and
            share install-ready packages with users instantly.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="#playground"
              className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md shadow-primary/30 transition hover:bg-primary-dark"
            >
              Launch Interactive Playground
            </Link>
            <Link
              href="#templates"
              className="rounded-lg border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-primary hover:text-primary"
            >
              Browse Ready Templates
            </Link>
          </div>
          <dl className="grid gap-6 text-sm text-slate-500 sm:grid-cols-3">
            <div>
              <dt className="font-semibold text-slate-700">TDL Patterns</dt>
              <dd>Voucher events, collection filters, system formulae</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-700">Guided Workflows</dt>
              <dd>Signature templates, debugging traces, delivery checklists</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-700">Team Sharing</dt>
              <dd>Version notes, export to Git, zipped packages</dd>
            </div>
          </dl>
        </div>
        <div className="flex flex-1 justify-center">
          <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-slate-950 p-6 text-slate-100 shadow-xl shadow-primary/20">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Live Snippet Preview
            </p>
            <pre className="overflow-x-auto rounded-lg bg-slate-900/60 p-4 text-sm leading-6 text-primary-light">
{`[#Menu: GatewayOfTally]
  Title       : "Gateway of Tally"
  Add         : Item : Before : @@locQuit : @@MyTDLMenu

[#Menu: @@MyTDLMenu]
  Title       : "Automation Toolkit"
  Item        : @@MyVoucher : Call : CreateAutoVoucher

[Function: CreateAutoVoucher]
  Variable    : LedgerName   : String
  01          : SET : LedgerName : "Sales Ledger"
  02          : INSERT VOUCHER : Sale : @@AddNewVoucher
`}
            </pre>
            <div className="mt-6 space-y-2 text-xs text-slate-400">
              <p>✓ Validated syntax</p>
              <p>✓ Generated annotations</p>
              <p>✓ Deployment checklist</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
