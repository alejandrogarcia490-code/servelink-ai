import { useState } from "react";

const TIER_RATES = {
  routine: { label: "Routine (72h)", typicalLabel: "$15–$30", typicalPayout: 20, serveLinkFull: 75, pctMore: 275 },
  rush: { label: "Rush (24h)", typicalLabel: "$30–$40", typicalPayout: 35, serveLinkFull: 135, pctMore: 286 },
  sameDay: { label: "Same-Day", typicalLabel: "$45–$55", typicalPayout: 50, serveLinkFull: 195, pctMore: 290 },
};

export function ServerOnboarding() {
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
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            You do the driving, the knocking, and the waiting. Keep what you actually earn.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            You do the legwork—now keep <strong>100% of the fee</strong> on every single job you knock out, from sunup to sundown. Nobody understands the grind of process serving like the person out in the field. You&apos;re on the road before dawn and still knocking on doors long after dark—tracking down evasive subjects, facing hostile defendants, making repeated attempts, and questioning neighbors, while forwarding companies demand private-investigator-style results on process-server pay. At the same time, every mile, tank of gas, toll, printed page, vehicle repair, annual license fee, and certification exam comes straight out of your own wallet. Stop handing the lion&apos;s share of your fee to companies that never step foot on a porch—claim your ZIP-code zones, set your own prices, and keep <strong>every single dollar</strong>.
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
    </section>
  );
}
