import { useState } from "react";

export function ServerOnboarding() {
  const [monthlyJobs, setMonthlyJobs] = useState(25);
  const fullRate = 85;
  const typicalForwarderPayout = 50;
  const annualServeLink = monthlyJobs * fullRate * 12;
  const annualForwarder = monthlyJobs * typicalForwarderPayout * 12;
  const annualExtraKept = annualServeLink - annualForwarder;

  return (
    <section className="space-y-8">
      {/* Server Hero */}
      <div className="bg-[#090D16] text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-extrabold">
            <span>💰 Keep 100% of Your Serve Fees</span>
            <span>•</span>
            <span>No Exclusivity — Keep Your Current Agencies</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            You do the driving, the knocking, and the waiting. Keep what you actually earn.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            You take the risks at the front door, deal with evasive servees, and put the miles on your car—yet someone behind a desk takes the lion's share. ServeLink AI puts independent servers back in control—claim your local ZIP codes, accept jobs first, and keep <strong>every dollar of your serve fee</strong>.
          </p>
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 px-4 py-3 text-xs sm:text-sm text-emerald-300 font-bold">
            ✓ Total Win-Win: Keep working with all your existing agencies and law firm clients—use ServeLink AI to add direct, zero-commission serves right along your daily route.
          </div>
        </div>

        {/* Option B: Visual Stacked Income Bar Comparison */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-400">Annual Take-Home Visual</span>
            <span className="text-[11px] font-bold text-slate-400">Tap monthly serves:</span>
          </div>

          {/* Quick-Tap Volume Buttons */}
          <div className="grid grid-cols-4 gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            {[10, 25, 50, 100].map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => setMonthlyJobs(count)}
                className={"py-2 rounded-lg text-xs font-black cursor-pointer transition-all " + (monthlyJobs === count ? "bg-emerald-500 text-slate-950 shadow-xs" : "text-slate-300 hover:text-white")}
              >
                {count}/mo
              </button>
            ))}
          </div>

          {/* Visual Vertical Stacked Bars */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            {/* Left Bar: Typical Forwarding */}
            <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5 flex flex-col justify-between">
              <div className="text-[11px] font-bold text-slate-400 text-center mb-2">Typical Forwarding</div>
              <div className="h-36 w-full bg-slate-900 rounded-lg border border-dashed border-slate-700 flex flex-col justify-end overflow-hidden relative">
                <div className="flex-1 flex items-center justify-center text-[10px] font-bold text-slate-500 px-2 text-center">
                  Shaved Off Before It Reaches You
                </div>
                <div className="h-[58%] w-full bg-slate-600 flex flex-col items-center justify-center p-1">
                  <span className="text-xs font-black text-white">${annualForwarder.toLocaleString()}</span>
                  <span className="text-[10px] text-slate-200">Per Year</span>
                </div>
              </div>
            </div>

            {/* Right Bar: ServeLink AI (100% Kept) */}
            <div className="rounded-xl bg-emerald-950/40 border border-emerald-500/40 p-3.5 flex flex-col justify-between">
              <div className="text-[11px] font-extrabold text-emerald-300 text-center mb-2">ServeLink AI (100%)</div>
              <div className="h-36 w-full bg-emerald-500 rounded-lg shadow-inner flex flex-col items-center justify-center p-2 text-slate-950">
                <span className="text-base font-black">${annualServeLink.toLocaleString()}</span>
                <span className="text-[11px] font-extrabold">100% Kept / Yr</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-slate-950 p-3.5 border border-emerald-500/30 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-bold text-slate-400">Extra Income Staying With You</div>
              <div className="text-2xl font-black text-emerald-400">+${annualExtraKept.toLocaleString()}/yr</div>
            </div>
            <div className="text-right text-[11px] text-slate-400 max-w-[120px]">
              Pays for your territory in 1–2 serves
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

        <div className="rounded-2xl border-2 border-emerald-500 bg-white p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold">Multi-ZIP / Agency Coverage</span>
            <span className="text-3xl font-black text-slate-900">$149<span className="text-sm font-bold text-slate-500">/mo</span></span>
          </div>
          <h3 className="text-xl font-black text-slate-900">Up to 20 ZIP Codes + Tax Pack</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>✓ County-wide coverage across up to 20 ZIP codes</li>
            <li>✓ Keep 100% of every serve fee—zero per-job commission</li>
            <li>✓ Includes Year-End CPA Tax &amp; 1099 Accounting Export Pack</li>
            <li>✓ Priority multi-server team dispatch routing</li>
          </ul>
          <button type="button" className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-extrabold cursor-pointer">
            Claim Agency Territory →
          </button>
        </div>
      </div>
    </section>
  );
}
