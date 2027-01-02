import React, { useState } from "react";

interface ZipRate {
  county: string;
  city: string;
  routine: number;
  rush: number;
  sameDay: number;
}

const SOUTH_FLORIDA_ZIPS: Record<string, ZipRate> = {
  "33130": { county: "Miami-Dade", city: "Miami / Brickell", routine: 65, rush: 130, sameDay: 195 },
  "33131": { county: "Miami-Dade", city: "Downtown Miami", routine: 65, rush: 130, sameDay: 195 },
  "33139": { county: "Miami-Dade", city: "Miami Beach / South Beach", routine: 85, rush: 170, sameDay: 255 },
  "33149": { county: "Miami-Dade", city: "Key Biscayne", routine: 95, rush: 190, sameDay: 285 },
  "33156": { county: "Miami-Dade", city: "Pinecrest / Kendall", routine: 65, rush: 130, sameDay: 195 },
  "33301": { county: "Broward", city: "Fort Lauderdale", routine: 65, rush: 130, sameDay: 195 },
  "33324": { county: "Broward", city: "Plantation", routine: 65, rush: 130, sameDay: 195 },
  "33021": { county: "Broward", city: "Hollywood", routine: 65, rush: 130, sameDay: 195 },
  "33401": { county: "Palm Beach", city: "West Palm Beach", routine: 70, rush: 140, sameDay: 210 },
  "33432": { county: "Palm Beach", city: "Boca Raton", routine: 70, rush: 140, sameDay: 210 },
  "33040": { county: "Monroe", city: "Key West", routine: 85, rush: 170, sameDay: 255 },
};

export function ClientZipMatcher() {
  const [serviceAddress, setServiceAddress] = useState("");
  const [urgency, setUrgency] = useState<"routine" | "rush" | "sameDay">("routine");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [dispatched, setDispatched] = useState(false);
  const [pdfFiles, setPdfFiles] = useState<{ name: string; pages: number; url: string }[]>([]);

  // Extract 5-digit ZIP code from either a full street address or standalone ZIP input
  const zipMatch = serviceAddress.match(/\b(33[0-4]\d{2})\b/) || serviceAddress.match(/\b(\d{5})\b/);
  const extractedZip = zipMatch ? zipMatch[1] : "";
  const isSouthFloridaZip =
    extractedZip.length === 5 &&
    (extractedZip.startsWith("330") ||
      extractedZip.startsWith("331") ||
      extractedZip.startsWith("332") ||
      extractedZip.startsWith("333") ||
      extractedZip.startsWith("334"));

  const rates: ZipRate =
    (extractedZip && SOUTH_FLORIDA_ZIPS[extractedZip]) || {
      county: extractedZip.startsWith("334")
        ? "Palm Beach"
        : extractedZip.startsWith("333")
        ? "Broward"
        : extractedZip.startsWith("330")
        ? "Monroe / South Dade"
        : "South Florida",
      city: extractedZip ? `ZIP ${extractedZip}` : "Enter Address / ZIP for Exact Zone Rate",
      routine: 65,
      rush: 130,
      sameDay: 195,
    };

  const totalPages = pdfFiles.reduce((acc, f) => acc + f.pages, 0);
  const extraPages = Math.max(0, totalPages - 50);
  const printFee = Number((extraPages * 0.15).toFixed(2));
  const totalQuote = Number(((rates[urgency] || 0) + printFee).toFixed(2));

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

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-slate-950 text-white p-6 sm:p-10 shadow-xl border border-slate-800 space-y-6">
        <div className="space-y-2">
          <span className="inline-block rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
            Direct Legal Process Serving Dispatch • South Florida
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            Direct Process Server Assignment for Summonses, Subpoenas, Writs &amp; All Court Documents.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            Enter your complete South Florida service address (or ZIP code) for an instant upfront quote on summonses, subpoenas, writs, eviction notices, and all litigation documents. Your serve is automatically assigned to a vetted local process server active in that exact venue—with live GPS diligence updates from first attempt to court-ready return.
          </p>
        </div>

        {/* Complete Dispatch & Quote Card (Always Visible) */}
        <div className="rounded-2xl bg-white text-slate-900 p-5 sm:p-6 shadow-lg space-y-5">
          {/* Step 1: Complete Service Address */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
                Step 1: Complete Service Street Address (Preferred) or ZIP Code *
              </label>
              {extractedZip && isSouthFloridaZip && (
                <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  ✓ {rates.city} ({rates.county} County) Detected
                </span>
              )}
            </div>
            <input
              type="text"
              value={serviceAddress}
              onChange={(e) => {
                setServiceAddress(e.target.value);
                setDispatched(false);
              }}
              placeholder="e.g. 1450 Brickell Ave, Suite 1900, Miami, FL 33131 (or enter 5-digit ZIP)"
              className="w-full rounded-xl border-2 border-slate-300 focus:border-slate-900 focus:outline-none px-4 py-3 text-base font-bold"
            />
            {extractedZip.length === 5 && !isSouthFloridaZip && (
              <p className="mt-2 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                Note: ServeLink AI is currently launching in South Florida (Miami-Dade, Broward, Palm Beach &amp; Monroe counties, ZIPs 330xx–334xx). Statewide &amp; nationwide expansion coming soon!
              </p>
            )}
          </div>

          {/* Step 2: PDF Auto-Reader & Page Counter (Always Visible) */}
          <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Step 2: Drop Court Documents for Auto Page-Count (PDF Reader)
                </div>
                <p className="text-xs text-slate-600">
                  Upload up to 12 PDFs (summonses, subpoenas, writs, eviction notices). First 50 pages printed free; $0.15/page thereafter.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setPdfFiles((prev) =>
                      [...prev, { name: "Sample_Summons_and_Complaint.pdf", pages: 62, url: "#" }].slice(0, 12)
                    )
                  }
                  className="rounded-lg border border-slate-300 bg-white text-slate-800 px-3 py-1.5 text-xs font-bold hover:bg-slate-100 cursor-pointer"
                >
                  + Test Sample PDF (62 pgs)
                </button>
                <label className="rounded-lg bg-slate-900 text-white px-3 py-1.5 text-xs font-bold hover:bg-slate-800 cursor-pointer">
                  + Upload PDF Packet
                  <input type="file" accept="application/pdf" multiple onChange={handlePdfUpload} className="hidden" />
                </label>
              </div>
            </div>

            {pdfFiles.length > 0 && (
              <div className="pt-3 mt-2 border-t border-slate-200 space-y-2 text-xs">
                <div className="font-extrabold text-emerald-700 uppercase tracking-wider">
                  ✓ {pdfFiles.length} {pdfFiles.length === 1 ? "Document" : "Documents"} Loaded ({totalPages} Total Pages)
                </div>
                {pdfFiles.map((f, idx) => (
                  <div
                    key={idx}
                    className="flex flex-wrap items-center justify-between gap-2 bg-white px-3 py-2 rounded-lg border border-slate-300"
                  >
                    <span className="font-bold text-slate-900 truncate max-w-xs">{f.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-slate-600">
                        {f.pages} {f.pages === 1 ? "page" : "pages"}
                      </span>
                      {f.url !== "#" && (
                        <a
                          href={f.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline font-extrabold"
                        >
                          View PDF
                        </a>
                      )}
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
                  <span>
                    Total Packet: {totalPages} pages ({extraPages} over 50 free)
                  </span>
                  <span className="text-emerald-700">Printing Overage: ${printFee.toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Step 3: Priority Service Type Buttons with Exact 1st-Attempt Timeframes */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
              Step 3: Select Service Priority &amp; 1st-Attempt Window *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(
                [
                  {
                    key: "routine",
                    label: "Routine Service",
                    window: "1st Attempt within 72 Hours",
                    price: rates.routine,
                  },
                  {
                    key: "rush",
                    label: "Rush Service",
                    window: "1st Attempt within 24 Hours",
                    price: rates.rush,
                  },
                  {
                    key: "sameDay",
                    label: "Same-Day / Immediate",
                    window: "1st Attempt Same Day",
                    price: rates.sameDay,
                  },
                ] as const
              ).map((tier) => (
                <button
                  key={tier.key}
                  type="button"
                  onClick={() => setUrgency(tier.key)}
                  className={`rounded-xl border-2 p-3.5 text-left transition cursor-pointer ${
                    urgency === tier.key
                      ? "border-slate-950 bg-slate-900 text-white shadow-md"
                      : "border-slate-200 bg-white text-slate-900 hover:border-slate-400"
                  }`}
                >
                  <div className="text-xs font-black uppercase tracking-wide">{tier.label}</div>
                  <div
                    className={`text-xs font-bold mt-1 ${
                      urgency === tier.key ? "text-amber-400" : "text-emerald-700"
                    }`}
                  >
                    {tier.window}
                  </div>
                  <div className="text-2xl font-black mt-1.5">${tier.price}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Special Instructions / Service & Pricing Factors */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5">
              Step 4: Special Instructions or Factors Affecting Service / Pricing (Optional)
            </label>
            <textarea
              rows={2}
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="Enter gate codes, best hours to attempt, multiple defendants at same address, stakeout/waiting time requests, evasive subject details, or rush hearing deadlines..."
              className="w-full rounded-xl border-2 border-slate-300 focus:border-slate-900 focus:outline-none px-4 py-2.5 text-xs sm:text-sm"
            />
          </div>

          {/* Upfront Quote Total & Direct Assignment Button */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-100 p-4 border border-slate-200">
            <div>
              <div className="text-xs font-bold uppercase text-slate-500">
                {rates.city} ({rates.county}) • Per-Address Upfront Quote
              </div>
              <div className="text-2xl font-black text-slate-950">
                ${totalQuote.toFixed(2)}{" "}
                <span className="text-xs font-semibold text-slate-600">
                  (Base ${rates[urgency]} + ${printFee.toFixed(2)} printing)
                </span>
              </div>
              {specialInstructions.trim() && (
                <div className="text-xs text-amber-800 font-semibold mt-0.5">
                  * Special instructions attached — any additional time/surveillance or multi-serve adjustments confirmed prior to billing.
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => setDispatched(true)}
              className="rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm px-6 py-3 shadow cursor-pointer"
            >
              Assign Local Server Now →
            </button>
          </div>

          {dispatched && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-4 text-xs text-emerald-950 space-y-1">
              <div>
                <strong>Serve Queued for Direct Assignment!</strong> A vetted {rates.county} process server for{" "}
                <strong>{serviceAddress.trim() || "your target address"}</strong> is being assigned now under{" "}
                <strong>
                  {urgency === "routine"
                    ? "Routine Service (1st Attempt within 72 Hours)"
                    : urgency === "rush"
                    ? "Rush Service (1st Attempt within 24 Hours)"
                    : "Same-Day / Immediate (1st Attempt Same Day)"}
                </strong>
                .
              </div>
              {specialInstructions.trim() && (
                <div>
                  <strong>Attached Instructions:</strong> {specialInstructions.trim()}
                </div>
              )}
              <div>
                Live GPS diligence updates will be sent from <strong>service@servelinkai.com</strong>.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3 Law Firm Value Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-1.5">
          <div className="text-xs font-black uppercase text-blue-600">1. 1-Click Upfront Quote</div>
          <div className="text-base font-black text-slate-900">No Waiting for Callbacks</div>
          <p className="text-xs text-slate-600">
            See your exact Routine, Rush, or Same-Day service price immediately by address or ZIP code—or switch priority speed anytime.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-1.5">
          <div className="text-xs font-black uppercase text-emerald-600">2. Direct Local Dispatch • South Florida</div>
          <div className="text-base font-black text-slate-900">Fastest Local Acceptance</div>
          <p className="text-xs text-slate-600">
            Automatically assigned to a vetted local process server active in the target venue—with live GPS attempt tracking.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-1.5">
          <div className="text-xs font-black uppercase text-amber-600">3. Verified Proof of Delivery</div>
          <div className="text-base font-black text-slate-900">Court-Ready Return &amp; Diligence Proof</div>
          <p className="text-xs text-slate-600">
            Download notarized, Florida-statute-compliant Returns of Service, GPS-stamped attempt logs, and unified matter-number receipts—ready for immediate court e-filing.
          </p>
        </div>
      </div>
    </section>
  );
}
