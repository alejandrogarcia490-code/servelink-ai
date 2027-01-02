import { useState } from "react";
import { recordDispatchEvent, recordZipSearch } from "../utils/metricsStore";

const ZIP_RATES: Record<string, { routine: number; rush: number; sameDay: number }> = {
  default: { routine: 75, rush: 135, sameDay: 195 },
};

export function ClientZipMatcher() {
  const [zip, setZip] = useState("33131");
  const [urgency, setUrgency] = useState<"routine" | "rush" | "sameDay">("routine");
  const [pdfFiles, setPdfFiles] = useState<{ name: string; pages: number; url: string }[]>([]);
  const totalPages = pdfFiles.reduce((acc, f) => acc + f.pages, 0);
  const extraPages = Math.max(0, totalPages - 25);
  const printFee = Number((extraPages * 0.25).toFixed(2));
  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 12);
    const parsed: { name: string; pages: number; url: string }[] = [];
    for (const file of files) {
      const buf = await file.arrayBuffer();
      const text = new TextDecoder("latin1").decode(buf);
      const matches = text.match(/\/Type\s*\/Page[^s]/g);
      const pages = matches && matches.length > 0 ? matches.length : Math.max(1, Math.round(file.size / 45000));
      const url = URL.createObjectURL(file);
      parsed.push({ name: file.name, pages, url });
    }
    setPdfFiles((prev) => [...prev, ...parsed].slice(0, 12));
    e.target.value = "";
  };
  const [dispatched, setDispatched] = useState(false);

  const validZip = /^\d{5}$/.test(zip.trim());
  const rates = ZIP_RATES[zip.trim()] || ZIP_RATES.default;
  const activePrice = rates[urgency];

  return (
    <section className="space-y-8">
      <div className="bg-[#090D16] text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-extrabold">
            <span>⚡ Direct Legal Process Serving Dispatch • South Florida • Live Tracking</span>
            <span>•</span>
            <span>Independently Verified Servers</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Direct Process Server Assignment for Summonses, Subpoenas, Writs & All Court Documents.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
            Enter your South Florida service ZIP code for an instant upfront quote on summonses, subpoenas, writs, eviction notices, and all litigation documents. Your serve is automatically assigned to a vetted local process server active in that exact venue—with live GPS diligence updates from first attempt to court-ready return.
          </p>
        </div>

        <div className="mt-7 bg-white text-slate-900 rounded-2xl p-5 sm:p-6 shadow-lg space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-4">
              <label className="block text-[11px] font-black uppercase tracking-wider text-slate-500 mb-1">
                Service ZIP Code
              </label>
              <input
                type="text"
                maxLength={5}
                value={zip}
                onChange={(e) => {
                  const nextZip = e.target.value.replace(/\D/g, "");
                  setZip(nextZip);
                  setDispatched(false);
                  if (nextZip.length === 5) recordZipSearch(nextZip);
                }}
                placeholder="e.g. 33131"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base font-extrabold text-slate-900 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="md:col-span-8">
              <label className="block text-[11px] font-black uppercase tracking-wider text-slate-500 mb-1">
                Turnaround Priority
              </label>
              <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1.5 rounded-xl">
                {[
                  { key: "routine", label: "Routine (72h)" },
                  { key: "rush", label: "Rush (24h)" },
                  { key: "sameDay", label: "Same-Day" },
                ].map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => {
                      setUrgency(t.key as any);
                      setDispatched(false);
                    }}
                    className={"py-2.5 px-2 rounded-lg text-xs font-extrabold cursor-pointer transition-all " + (urgency === t.key ? "bg-blue-600 text-white shadow-xs" : "text-slate-700 hover:text-slate-950")}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {validZip && (
            <div className="pt-4 border-t border-slate-200 space-y-3">

            <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                    Step 2: Drop Court Documents for Auto Page-Count (PDF Reader)
                  </div>
                  <p className="text-xs text-slate-600">
                    Upload up to 12 PDFs (summonses, subpoenas, writs, eviction notices). First 25 pages printed free; $0.25/page thereafter.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2"><button type="button" onClick={() => setPdfFiles((prev) => [...prev, { name: "Sample_Summons_and_Complaint.pdf", pages: 32, url: "#" }].slice(0, 12))} className="rounded-lg border border-slate-300 bg-white text-slate-800 px-3 py-1.5 text-xs font-bold hover:bg-slate-100 cursor-pointer">+ Test Sample PDF (32 pgs)</button><label className="rounded-lg bg-slate-900 text-white px-3 py-1.5 text-xs font-bold hover:bg-slate-800 cursor-pointer">
                  + Upload PDF Packet
                  <input type="file" accept="application/pdf" multiple onChange={handlePdfUpload} className="hidden" />
                </label></div>
              </div>
              {pdfFiles.length > 0 && (
                <div className="pt-3 mt-2 border-t border-slate-200 space-y-2 text-xs">
                  <div className="font-extrabold text-emerald-700 uppercase tracking-wider">
                    ✓ {pdfFiles.length} {pdfFiles.length === 1 ? "Document" : "Documents"} Loaded ({totalPages} Total Pages)
                  </div>
                  {pdfFiles.map((f, idx) => (
                    <div key={idx} className="flex flex-wrap items-center justify-between gap-2 bg-white px-3 py-2 rounded-lg border border-slate-300 shadow-xs">
                      <span className="font-bold text-slate-900 truncate max-w-xs">{f.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-slate-600">{f.pages} {f.pages === 1 ? "page" : "pages"}</span>
                        <a
                          href={f.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline font-extrabold"
                        >
                          View PDF
                        </a>
                        <button
                          type="button"
                          onClick={() => setPdfFiles((prev) => prev.filter((_, i) => i !== idx))}
                          className="text-rose-600 hover:text-rose-800 font-bold cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="flex flex-wrap items-center justify-between pt-2 border-t border-slate-200 font-extrabold text-slate-950">
                    <span>Total Packet: {totalPages} pages ({extraPages} over 25 free)</span>
                    <span className="text-emerald-700">
                      Printing Overage: ${printFee.toFixed(2)} • Est. Total w/ Printing: ${((rates[urgency] || 0) + printFee).toFixed(2)}
                    </span>
                  </div>
                </div>
              )}
                  <div className="flex flex-wrap items-center justify-between pt-1 font-bold text-slate-900">
                    <span>Total Packet: {totalPages} pages ({extraPages} over 25 free)</span>
                    <span className="text-emerald-700">
                      Printing Overage: ${printFee.toFixed(2)} • Est. Total w/ Printing: ${((rates[urgency] || 0) + printFee).toFixed(2)}
                    </span>
                  </div>
                </div>
              )}
            </div>
  
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-extrabold text-emerald-700">
                    ✓ Independently Verified Servers Active in ZIP {zip}
                  </div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl sm:text-4xl font-black text-slate-900">${activePrice}</span>
                    <span className="text-xs font-bold text-slate-500">All-inclusive upfront serve rate • Direct local dispatch</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setDispatched(true);
                    recordDispatchEvent(zip, urgency, activePrice);
                  }}
                  className={"px-6 py-3.5 rounded-xl text-sm font-black cursor-pointer transition-all shadow-sm " + (dispatched ? "bg-emerald-600 text-white" : "bg-blue-600 hover:bg-blue-500 text-white")}
                >
                  {dispatched ? "✓ Broadcasted to Local Servers in " + zip : "Dispatch to Local Server Now →"}
                </button>
              </div>

              {!dispatched && urgency !== "routine" && (
                <div className="rounded-xl bg-blue-50/80 border border-blue-200 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-slate-700 font-semibold">
                    {urgency === "sameDay"
                      ? `Not an emergency? Step down priority to save up to $${rates.sameDay - rates.routine}:`
                      : `Flexible on timing? Switch to Routine (72h) and save $${rates.rush - rates.routine}:`}
                  </span>
                  <div className="flex items-center gap-2">
                    {urgency === "sameDay" && (
                      <button
                        type="button"
                        onClick={() => setUrgency("rush")}
                        className="px-2.5 py-1 rounded-lg bg-white border border-blue-300 text-blue-700 font-extrabold hover:bg-blue-100 cursor-pointer"
                      >
                        Rush (24h) • ${rates.rush}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setUrgency("routine")}
                      className="px-2.5 py-1 rounded-lg bg-blue-600 text-white font-extrabold hover:bg-blue-500 cursor-pointer"
                    >
                      Routine (72h) • ${rates.routine}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-1.5">
          <div className="text-xs font-black uppercase text-blue-600">1. 1-Click Upfront Quote</div>
          <div className="text-base font-black text-slate-900">No Waiting for Callbacks</div>
          <p className="text-xs text-slate-600">See your exact Routine, Rush, or Same-Day serve price immediately by ZIP code—or switch priority speed anytime.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-1.5">
          <div className="text-xs font-black uppercase text-emerald-600">2. Direct Legal Process Serving Dispatch • South Florida</div>
          <div className="text-base font-black text-slate-900">Fastest Local Acceptance</div>
          <p className="text-xs text-slate-600">Your order alerts all independently verified servers covering that ZIP code simultaneously. The first server to tap Accept locks the job.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-1.5">
          <div className="text-xs font-black uppercase text-slate-800">3. Verified Proof of Delivery</div>
          <div className="text-base font-black text-slate-900">Court-Ready Return & Diligence Proof</div>
          <p className="text-xs text-slate-600">Download notarized, Florida-statute-compliant Returns of Service, GPS-stamped attempt logs, and unified matter-number receipts—ready for immediate court e-filing.</p>
        </div>
      </div>
    </section>
  );
}
