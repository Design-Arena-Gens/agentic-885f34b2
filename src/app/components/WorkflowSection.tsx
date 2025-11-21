const steps = [
  {
    title: "Model",
    description:
      "Define the business objective, data structures, and trigger points with interactive requirement cards.",
    action: "Capture ledger mappings & GST rules",
  },
  {
    title: "Build",
    description:
      "Author TDL with smart snippets, auto-completion, and context-sensitive documentation.",
    action: "Compose functions and menus",
  },
  {
    title: "Validate",
    description:
      "Run dry simulations, check ledger mutations, and enforce naming conventions using pipeline stages.",
    action: "Execute TestBench scripts",
  },
  {
    title: "Deliver",
    description:
      "Bundle code, documentation, and assets into partner-ready TPX packages with version notes.",
    action: "Ship release to Control Centre",
  },
];

export function WorkflowSection() {
  return (
    <section id="workflow" className="bg-slate-100 py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold text-slate-900">Structured delivery workflow built for Tally partners.</h2>
          <p className="mt-4 text-slate-600">
            Streamline each phase with guardrails, version control, and delivery checklists tailor-made for TDL projects.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <span className="absolute -top-3 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-semibold text-white shadow-lg">
                {index + 1}
              </span>
              <h3 className="text-xl font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-3 text-sm text-slate-600">{step.description}</p>
              <p className="mt-6 inline-flex rounded-full bg-secondary/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                {step.action}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
