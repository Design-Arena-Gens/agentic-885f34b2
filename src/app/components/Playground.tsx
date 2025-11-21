"use client";

import { useMemo, useState } from "react";

type TemplateId = "voucher" | "report" | "collection" | "integration";

const templates: Record<TemplateId, { name: string; body: string; description: string }> = {
  voucher: {
    name: "Automated Voucher",
    description: "Create voucher automation hooks with post-save validation.",
    body: `[#Menu: GatewayOfTally]
  Item: @@AutoVoucher : Call : AutoCreateVoucher

[Function: AutoCreateVoucher]
  001 : INSERT VOUCHER : Sales : @@BuildSaleVoucher
  002 : SET VALUE : $$SysInfo:LoginID
  003 : CALL : ValidateVoucherFields

[Collection: AutoVoucherLedgers]
  Type : Ledger
  Fetch: Name, Parent
  Filter : LedgersWithInventory

[System: Formula]
  LedgersWithInventory : If $IsInventoryOn = "Yes" Then $$SysName:Ledger
` ,
  },
  report: {
    name: "Custom Report",
    description: "Render analytical insights with collection-driven reports.",
    body: `[#Report: TP.Analytics]
  Form             : TP.Analytics.Form
  Title            : "TDL Performance Dashboard"
  Use              : Voucher Analysis
  Set As Original  : Yes

[#Form: TP.Analytics.Form]
  Part             : TP.Analytics.Part

[#Part: TP.Analytics.Part]
  Line             : TP.Analytics.Header, TP.Analytics.Rows

[#Line: TP.Analytics.Rows]
  Repeat           : TP.Analytics.Field : TP.Analytics.Collection
  Fetch            : LedgerName, Amount, InventoryQty
` ,
  },
  collection: {
    name: "Dynamic Collection",
    description: "Link nested collections with computed filters and sort orders.",
    body: `[#Collection: TP.ActiveStockItems]
  Type              : StockItem
  Fetch             : Name, Parent, IsObsolete
  Compute           : DisplayName : $Name + " (" + $Parent + ")"
  Filter            : IsActiveStock
  Sort              : Default : Ascending : $Name

[System: Formula]
  IsActiveStock     : $$IsEmpty:$IsObsolete
` ,
  },
  integration: {
    name: "HTTP Integration",
    description: "Trigger external REST services with JSON payloads and callbacks.",
    body: `[#Function: TP.PushInvoice]
  Variable      : Response : String
  001 : CALL    : HTTPPostJSON : @@APIEndpoint : @@BuildInvoicePayload
  002 : SET     : Response : $$LastResponse:Body
  003 : RETURN  : Response

[System: Formula]
  APIEndpoint : "https://hooks.zapier.com/api/send"
` ,
  },
};

const validations = [
  {
    title: "Syntax Scan",
    description: "No undefined references detected. Headings, identifiers, and formulae match declared scopes.",
  },
  {
    title: "Runtime Simulation",
    description: "Voucher insertion flow verified. No blocking system errors returned by $$LastError.",
  },
  {
    title: "Packaging",
    description: "Manifest includes menu definition, support files, and README for partner deployment.",
  },
];

function createTDLHighlights(source: string) {
  const keywords = /\b(Menu|Function|Collection|System|Formula|Report|Form|Part|Line|Repeat|Fetch|Filter|Compute|Type|Item|Variable|Set|Call|Insert|Return|If|Then)\b/g;
  const constants = /@@[A-Za-z0-9.]+/g;
  const numbers = /^\s*\d{3}\s*:/gm;

  return source
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(constants, (match) => `<span class='text-secondary'>${match}</span>`)
    .replace(numbers, (match) => `<span class='text-primary'>${match}</span>`)
    .replace(keywords, (match) => `<span class='text-primary font-semibold'>${match}</span>`);
}

export function Playground() {
  const [templateId, setTemplateId] = useState<TemplateId>("voucher");
  const [code, setCode] = useState(templates.voucher.body);

  const highlighted = useMemo(() => createTDLHighlights(code), [code]);

  const handleTemplateChange = (id: TemplateId) => {
    setTemplateId(id);
    setCode(templates[id].body);
  };

  return (
    <section id="playground" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <h2 className="text-3xl font-semibold text-slate-900">Interactive Playground</h2>
            <p className="max-w-2xl text-slate-600">
              Explore curated snippets, tweak parameters, and preview semantic insights
              in real time. Export the generated TDL to share with your implementation team.
            </p>
          </div>
          <div className="flex gap-2">
            {(Object.keys(templates) as TemplateId[]).map((id) => (
              <button
                key={id}
                onClick={() => handleTemplateChange(id)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  templateId === id
                    ? "border-primary bg-primary text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-primary hover:text-primary"
                }`}
              >
                {templates[id].name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-800">{templates[templateId].name}</h3>
                <p className="text-sm text-slate-500">{templates[templateId].description}</p>
              </div>
              <button
                onClick={() => {
                  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
                    navigator.clipboard.writeText(code);
                  }
                }}
                className="rounded-md border border-slate-200 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600 transition hover:border-primary hover:text-primary"
              >
                Copy TDL
              </button>
            </div>
            <textarea
              value={code}
              onChange={(event) => setCode(event.target.value)}
              aria-label="TDL Editor"
              className="h-[400px] w-full rounded-2xl border border-slate-200 bg-slate-50 p-6 font-mono text-sm leading-6 text-slate-800 shadow-inner focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex flex-col gap-6">
            <div className="rounded-3xl border border-slate-200 bg-slate-950/95 p-6 text-slate-100 shadow-lg">
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">
                Semantic Preview
              </h3>
              <article
                className="code relative mt-4 overflow-hidden rounded-2xl bg-slate-900 p-6 font-mono text-sm leading-6 text-slate-100"
                dangerouslySetInnerHTML={{ __html: highlighted }}
              />
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">
              <h3 className="text-sm font-semibold text-slate-800">Validation Checklist</h3>
              <div className="mt-4 space-y-4">
                {validations.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                    <p className="text-sm font-semibold text-slate-700">{item.title}</p>
                    <p className="text-sm text-slate-500">{item.description}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => alert("Packaging completed. Distribute TPX bundle via Control Centre.")}
                className="mt-6 w-full rounded-full bg-secondary px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-secondary-dark"
              >
                Download Package Bundle
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
