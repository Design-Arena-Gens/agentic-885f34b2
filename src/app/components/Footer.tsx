export function Footer() {
  const now = new Date();
  return (
    <footer className="bg-slate-950 py-12 text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm md:flex-row md:items-center md:justify-between">
        <p>
          © {now.getFullYear()} TDL Studio. Crafted for Tally Prime partners accelerating digital transformation.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#playground" className="text-slate-300 transition hover:text-secondary">
            Playground
          </a>
          <a href="#templates" className="text-slate-300 transition hover:text-secondary">
            Templates
          </a>
          <a href="#workflow" className="text-slate-300 transition hover:text-secondary">
            Workflow
          </a>
          <a href="#resources" className="text-slate-300 transition hover:text-secondary">
            Resources
          </a>
        </div>
      </div>
    </footer>
  );
}
