const resourceGroups = [
  {
    title: "TDL API References",
    items: [
      {
        name: "Function and Action Catalog",
        description: "Look up built-in actions, system formulas, and value fetching patterns with inline examples.",
        url: "https://help.tallysolutions.com/tdl-reference/tdl-language-reference/",
      },
      {
        name: "Collection Schema Explorer",
        description: "Search Tally data objects, filters, and aggregation capabilities across modules.",
        url: "https://help.tallysolutions.com/tdl-reference/collection/",
      },
    ],
  },
  {
    title: "Testing & Deployment",
    items: [
      {
        name: "TDL TestBench Scripts",
        description: "Automate regression flows and ledger mutation checks before shipping updates.",
        url: "https://help.tallysolutions.com/tdl-reference/testing/",
      },
      {
        name: "Distribution & Control Centre",
        description: "Package solutions, sign builds, and distribute through the Control Centre network.",
        url: "https://help.tallysolutions.com/tdl-reference/control-centre/",
      },
    ],
  },
  {
    title: "Community Playbooks",
    items: [
      {
        name: "Automation Recipes",
        description: "Ready-to-use automation flows for sales, inventory, and compliance scenarios.",
        url: "https://tallysolutions.com/resources/",
      },
      {
        name: "TDL Partner Forum",
        description: "Discuss tips, share packages, and collaborate with Tally developer ecosystem.",
        url: "https://tallysolutions.com/partners/",
      },
    ],
  },
];

export function ResourceSection() {
  return (
    <section id="resources" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-4">
            <h2 className="text-3xl font-semibold text-slate-900">Curated resources to deepen your TDL expertise.</h2>
            <p className="text-slate-600">
              Blend documentation, automation scripts, and community knowledge directly into your delivery pipelines.
            </p>
          </div>
          <a
            href="mailto:tdlstudio@partnerhub.io"
            className="h-fit rounded-full border border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 transition hover:border-primary hover:text-primary"
          >
            Request Partner Access
          </a>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {resourceGroups.map((group) => (
            <article
              key={group.title}
              className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-6"
            >
              <h3 className="text-lg font-semibold text-slate-800">{group.title}</h3>
              <ul className="space-y-4 text-sm text-slate-600">
                {group.items.map((item) => (
                  <li key={item.name} className="space-y-1">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:text-primary-dark"
                    >
                      <span className="font-semibold">{item.name}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                    <p>{item.description}</p>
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
