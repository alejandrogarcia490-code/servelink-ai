import { useState } from "react";

const TIER_RATES = {
  routine: { label: "Routine (72h)", typicalLabel: "$15–$30", typicalPayout: 20, serveLinkFull: 75, pctMore: 275 },
  rush: { label: "Rush (24h)", typicalLabel: "$30–$40", typicalPayout: 35, serveLinkFull: 135, pctMore: 286 },
  sameDay: { label: "Same-Day", typicalLabel: "$45–$55", typicalPayout: 50, serveLinkFull: 195, pctMore: 290 },
};

export function ServerOnboarding() {
  const [claimedZips, setClaimedZips] = useState<string[]>(["33130", "33131", "33139", "33149", "33301", "33401", "33040"]);
  const [newZipInput, setNewZipInput] = useState("");
  const [customRoutine, setCustomRoutine] = useState("65");
  const [customRush, setCustomRush] = useState("130");
  const [customSameDay, setCustomSameDay] = useState("195");
  const [customPrintPerPage, setCustomPrintPerPage] = useState("0.15");
  const [customSurveillance, setCustomSurveillance] = useState("85");
  const [customExtraAttempt, setCustomExtraAttempt] = useState("45");
  const [paymentLink, setPaymentLink] = useState("");
  const [routingPriority, setRoutingPriority] = useState<"primary" | "overflow">("primary");
  const [rateSaved, setRateSaved] = useState(false);

  const handleAddZip = () => {
    const clean = newZipInput.replace(/\D/g, "").slice(0, 5);
    if (clean.length === 5 && !claimedZips.includes(clean)) {
      setClaimedZips([...claimedZips, clean]);
      setNewZipInput("");
      setRateSaved(false);
    }
  };
  const [tier, setTier] = useState<"routine" | "rush" | "sameDay">("routine");
  const current = TIER_RATES[tier];
  const extraPerServe = current.serveLinkFull - current.typicalPayout;
  const typicalPct = Math.round((current.typicalPayout / current.serveLinkFull) * 100);

  return (
    <section className="space-y-8">
      {/* Server Hero */}
      <div className="bg-[#090D16] text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-extrabold">
            <span>★ Keep What You Deserve</span>
            <span>•</span>
            <span>No Exclusivity — Keep Your Current Agencies</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">Your Territory. Your Rates. <span className="text-amber-400">100% of Every Service Fee</span> in Your Pocket.</h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Real process serving isn&apos;t a desk job—it&apos;s early mornings before sunrise, late nights knocking on residential doors, evasive subjects, hostile defendants, repeated attempts, and talking to neighbors to get the job done. Yet forwarding companies routinely demand private-investigator-style legwork while paying you a fraction of what they bill the client—leaving you to cover the gas, tolls, vehicle wear and tear, printing, annual license fees, and certification exams on your own. <strong>ServeLink AI</strong> puts you back in the driver&apos;s seat: claim your ZIP-code zones, set your own rates, and get hired directly by law firms and clients so you keep <strong>100% of what you earn</strong> on every serve.
          </p>
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-4 py-3 text-xs sm:text-sm text-amber-300 font-bold">
            ✓ Total Win-Win: Keep working with all your existing forwarding companies and law firm clients—use ServeLink AI to add direct, direct, 100%-payout serves right along your daily route.
          </div>
        </div>

        {/* Per-Serve Gold Vertical Bar Comparison with Approximate % Increase */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-amber-400">Per-Serve Take-Home</span>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-black">
              ~{current.pctMore}% More Per Serve
            </span>
          </div>

          {/* Priority Tabs: Routine / Rush / Same-Day */}
          <div className="grid grid-cols-3 gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            {(["routine", "rush", "sameDay"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTier(key)}
                className={"py-2 rounded-lg text-xs font-black cursor-pointer transition-all " + (tier === key ? "bg-amber-400 text-slate-950 shadow-xs" : "text-slate-300 hover:text-white")}
              >
                {TIER_RATES[key].label}
              </button>
            ))}
          </div>

          {/* Side-by-Side Vertical Bars (Muted Slate vs. Warm Gold) */}
          <div className="grid grid-cols-2 gap-4 pt-1">
            {/* Left Vertical Bar */}
            <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5 flex flex-col justify-between">
              <div className="text-[11px] font-bold text-slate-400 text-center mb-2">Typical Forwarding Pay</div>
              <div className="h-44 w-full bg-slate-900 rounded-lg border border-dashed border-slate-700 flex flex-col justify-end overflow-hidden">
                <div className="flex-1 flex items-center justify-center text-[10px] font-bold text-slate-500 px-2 text-center">
                  Kept by Agency (~{100 - typicalPct}%)
                </div>
                <div
                  style={{ height: typicalPct + "%" }}
                  className="w-full bg-slate-600 flex flex-col items-center justify-center p-1 transition-all duration-300"
                >
                  <span className="text-xs sm:text-sm font-black text-white">{current.typicalLabel}</span>
                  <span className="text-[9px] text-slate-200">Avg. Paid to You</span>
                </div>
              </div>
            </div>

            {/* Right Vertical Bar: Warm Gold (Earned Value) */}
            <div className="rounded-xl bg-amber-950/30 border border-amber-400/50 p-3.5 flex flex-col justify-between">
              <div className="text-[11px] font-extrabold text-amber-300 text-center mb-2">ServeLink AI (100%)</div>
              <div className="h-44 w-full bg-gradient-to-t from-amber-500 to-amber-300 rounded-lg shadow-lg flex flex-col items-center justify-center p-2 text-slate-950">
                <span className="text-2xl sm:text-3xl font-black">${current.serveLinkFull}</span>
                <span className="text-[11px] font-extrabold uppercase tracking-wide mt-0.5">100% Yours</span>
                <span className="mt-1.5 px-2 py-0.5 rounded-full bg-slate-950/15 text-[10px] font-black">
                  ~{current.pctMore}% More Pay
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-slate-950 p-3.5 border border-amber-400/30 flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-bold text-slate-400">Extra Kept on Just ONE {current.label}</div>
              <div className="text-xl sm:text-2xl font-black text-amber-400">+${extraPerServe}/serve <span className="text-xs font-extrabold text-amber-300">(~{current.pctMore}% more)</span></div>
            </div>
            <div className="text-right text-[11px] text-slate-400 max-w-[130px]">
              Covers annual license, bond &amp; exam fees fast
            </div>
          </div>
        </div>
      </div>

      {/* Territory Subscription Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-extrabold">Solo Server Territory</span>
            <span className="text-3xl font-black text-slate-900">$89<span className="text-sm font-bold text-slate-500">/mo</span></span>
          </div>
          <h3 className="text-xl font-black text-slate-900">Up to 5 Primary ZIP Codes</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>✓ Instant SMS &amp; email alerts for all jobs in your 5 ZIPs</li>
            <li>✓ Keep 100% of Routine, Rush &amp; Same-Day fees</li>
            <li>✓ No exclusivity — keep working for any agency you want</li>
            <li>✓ Live YTD revenue tracker on your dashboard</li>
          </ul>
          <button type="button" className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-extrabold cursor-pointer">
            Claim Solo ZIP Codes →
          </button>
        </div>

        <div className="rounded-2xl border-2 border-amber-400 bg-white p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-extrabold">Multi-ZIP / Agency Coverage</span>
            <span className="text-3xl font-black text-slate-900">$149<span className="text-sm font-bold text-slate-500">/mo</span></span>
          </div>
          <h3 className="text-xl font-black text-slate-900">Up to 20 ZIP Codes + Tax Pack</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>✓ County-wide coverage across up to 20 ZIP codes</li>
            <li>✓ Keep 100% of every serve fee—zero per-job forwarding split</li>
            <li>✓ Includes Year-End CPA Tax &amp; 1099 Accounting Export Pack</li>
            <li>✓ Priority multi-server team dispatch routing</li>
          </ul>
          <button type="button" className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-extrabold cursor-pointer">
            Claim Agency Territory →
          </button>
        </div>
      </div>
    
      {/* Interactive Custom Rate Card, Claimed ZIP Zones & Direct Payment Link Builder */}
      <div className="rounded-3xl bg-white text-slate-900 p-6 sm:p-8 shadow-xl border border-slate-200 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <span className="inline-block text-xs font-black uppercase tracking-wider text-amber-600">
              Your Territory • Your Pricing Rules
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-950 mt-0.5">
              My Custom Rate Card, Claimed ZIP Zones &amp; Direct Payment Link
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Set your exact fees across South Florida and connect your own payment link—clients pay you 100% directly.
            </p>
          </div>
          <span className="rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 text-xs font-extrabold">
            100% Direct-to-Server Payout
          </span>
        </div>

        {/* Claimed ZIP-Code Zones */}
        <div className="space-y-2.5">
          <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
            1. Claimed South Florida Service ZIP Codes ({claimedZips.length} Active)
          </label>
          <div className="flex flex-wrap gap-2">
            {claimedZips.map((z) => (
              <span
                key={z}
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 text-white px-3 py-1 text-xs font-bold"
              >
                {z}
                <button
                  type="button"
                  onClick={() => {
                    setClaimedZips(claimedZips.filter((item) => item !== z));
                    setRateSaved(false);
                  }}
                  className="text-amber-400 hover:text-amber-300 font-black cursor-pointer"
                  title="Remove ZIP"
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <input
              type="text"
              inputMode="numeric"
              maxLength={5}
              value={newZipInput}
              onChange={(e) => setNewZipInput(e.target.value)}
              placeholder="Add 5-digit ZIP (e.g. 33156)"
              className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold w-48"
            />
            <button
              type="button"
              onClick={handleAddZip}
              className="rounded-xl bg-slate-900 text-white px-4 py-2 text-xs font-bold hover:bg-slate-800 cursor-pointer"
            >
              + Add ZIP Zone
            </button>
          </div>
        </div>

        {/* Service Speed & Add-On Rate Inputs */}
        <div className="space-y-2.5">
          <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
            2. Your Custom Service &amp; Add-On Rates (USD)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="font-bold text-slate-700">Routine (1st Attempt ≤ 72h)</div>
              <div className="mt-1 flex items-center gap-1">
                <span className="font-black text-slate-500">$</span>
                <input
                  type="number"
                  value={customRoutine}
                  onChange={(e) => {
                    setCustomRoutine(e.target.value);
                    setRateSaved(false);
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-extrabold text-sm"
                />
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="font-bold text-slate-700">Rush (1st Attempt ≤ 24h)</div>
              <div className="mt-1 flex items-center gap-1">
                <span className="font-black text-slate-500">$</span>
                <input
                  type="number"
                  value={customRush}
                  onChange={(e) => {
                    setCustomRush(e.target.value);
                    setRateSaved(false);
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-extrabold text-sm"
                />
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="font-bold text-slate-700">Same-Day (1st Attempt Same Day)</div>
              <div className="mt-1 flex items-center gap-1">
                <span className="font-black text-slate-500">$</span>
                <input
                  type="number"
                  value={customSameDay}
                  onChange={(e) => {
                    setCustomSameDay(e.target.value);
                    setRateSaved(false);
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-extrabold text-sm"
                />
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="font-bold text-slate-700">Printing (Per Page Over 50 Free)</div>
              <div className="mt-1 flex items-center gap-1">
                <span className="font-black text-slate-500">$</span>
                <input
                  type="number"
                  step="0.05"
                  value={customPrintPerPage}
                  onChange={(e) => {
                    setCustomPrintPerPage(e.target.value);
                    setRateSaved(false);
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-extrabold text-sm"
                />
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="font-bold text-slate-700">Surveillance / Waiting (Per Hr)</div>
              <div className="mt-1 flex items-center gap-1">
                <span className="font-black text-slate-500">$</span>
                <input
                  type="number"
                  value={customSurveillance}
                  onChange={(e) => {
                    setCustomSurveillance(e.target.value);
                    setRateSaved(false);
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-extrabold text-sm"
                />
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="font-bold text-slate-700">Extra Attempt / Additional Address</div>
              <div className="mt-1 flex items-center gap-1">
                <span className="font-black text-slate-500">$</span>
                <input
                  type="number"
                  value={customExtraAttempt}
                  onChange={(e) => {
                    setCustomExtraAttempt(e.target.value);
                    setRateSaved(false);
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-extrabold text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Direct Payment Link & Routing Priority */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1">
              3. Your Direct Client Payment Link (PayLegal, Stripe, etc.)
            </label>
            <input
              type="url"
              value={paymentLink}
              onChange={(e) => {
                setPaymentLink(e.target.value);
                setRateSaved(false);
              }}
              placeholder="https://paylegal.com"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs sm:text-sm font-semibold"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              ServeLink AI never touches your serve fees—clients pay your link directly.
            </p>
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1">
              4. Zone Dispatch Priority Mode
            </label>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  setRoutingPriority("primary");
                  setRateSaved(false);
                }}
                className={`rounded-xl border-2 p-2.5 text-left font-bold cursor-pointer ${
                  routingPriority === "primary"
                    ? "border-slate-950 bg-slate-900 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-800"
                }`}
              >
                <div>Standard Member</div>
                <div className="text-[11px] font-normal opacity-80">First pick in claimed ZIPs</div>
              </button>
              <button
                type="button"
                onClick={() => {
                  setRoutingPriority("overflow");
                  setRateSaved(false);
                }}
                className={`rounded-xl border-2 p-2.5 text-left font-bold cursor-pointer ${
                  routingPriority === "overflow"
                    ? "border-amber-500 bg-amber-50 text-amber-950"
                    : "border-slate-200 bg-slate-50 text-slate-800"
                }`}
              >
                <div>Last-Resort Overflow</div>
                <div className="text-[11px] font-normal opacity-80">Covers unclaimed ZIPs only</div>
              </button>
            </div>
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
          <div className="text-xs text-slate-600">
            Active Summary: <strong>${customRoutine}</strong> Routine / <strong>${customRush}</strong> Rush /{" "}
            <strong>${customSameDay}</strong> Same-Day across <strong>{claimedZips.length} ZIPs</strong>
          </div>
          <button
            type="button"
            onClick={() => setRateSaved(true)}
            className="rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm px-6 py-2.5 shadow cursor-pointer"
          >
            Save My Rate Card &amp; ZIP Zones
          </button>
        </div>

        {rateSaved && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-3.5 text-xs text-emerald-950">
            <strong>Rate Card &amp; Zones Saved!</strong> Your custom rates (<strong>${customRoutine}</strong> Routine,{" "}
            <strong>${customRush}</strong> Rush, <strong>${customSameDay}</strong> Same-Day,{" "}
            <strong>${customPrintPerPage}/pg</strong> over 50 pages) and <strong>{claimedZips.length} South Florida ZIP zones</strong>{" "}
            are locked in under <strong>{routingPriority === "primary" ? "Standard Member Priority" : "Last-Resort Overflow Coverage"}</strong>.
          </div>
        )}
      </div>
  
</section>
  );
}
