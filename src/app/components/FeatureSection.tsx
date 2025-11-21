const features = [
  {
    title: "Blueprint Library",
    description:
      "Jumpstart projects with modular templates for gateway menus, vouchers, reports, and collections aligned with latest TDL schema.",
    bullets: [
      "TDL 2.1 reference updates",
      "Parameterised naming helpers",
      "Ledger, inventory, and GST packs",
    ],
  },
  {
    title: "Compiler-grade Validation",
    description:
      "Instantly catch unresolved variables, field mismatches, and syntax conflicts before deploying to Tally Prime.",
    bullets: [
      "Step-by-step runtime simulation",
      "Cross dependency introspection",
      "Exportable validation logs",
    ],
  },
  {
    title: "Team-centric Delivery",
    description:
      "Generate documentation, bundle media assets, and track change logs ready for partner distribution.",
    bullets: [
      "Semantic version tagging",
      "Automated installation scripts",
      "Granular capability matrix",
    ],
  },
];

export function FeatureSection() {
  return (
    <section id="templates" className="bg-slate-950 py-24 text-slate-100">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl space-y-4">
          <h2 className="text-3xl font-semibold">Everything your TDL delivery playbook needs.</h2>
          <p className="text-slate-400">
            Consolidate reusable blueprint packs, validation flows, and audit-ready
            documentation within a single workspace.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="flex flex-col gap-6 rounded-3xl border border-white/5 bg-white/5 p-8 backdrop-blur"
            >
              <header className="space-y-2">
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="text-sm text-slate-300">{feature.description}</p>
              </header>
              <ul className="mt-auto space-y-2 text-sm text-slate-300">
                {feature.bullets.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-secondary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
