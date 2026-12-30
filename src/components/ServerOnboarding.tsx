import { useState } from "react";

export function ServerOnboarding() {
  const [monthlyJobs, setMonthlyJobs] = useState(25);
  const avgForwardingCut = 35; // Typical $35/job middleman skim
  const annualSaved = monthlyJobs * avgForwardingCut * 12;

  return (
    <section className="space-y-8">
      {/* Server Hero */}
      <div className="bg-[#090D16] text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-extrabold">
            <span>💰 Keep 100% of Your Serve Fees</span>
            <span>•</span>
            <span>$0 Per-Job Commission</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            You do the driving, the knocking, and the waiting. Keep what you actually earn.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            You take the risks at the front door, deal with evasive servees, and put the miles on your car—yet someone behind a desk takes the lion's share. ServeLink AI puts independent servers back in control—claim your local ZIP codes, accept jobs first, and keep <strong>every dollar of your serve fee</strong>.
          </p>
        </div>

        {/* Interactive Take-Home Difference Calculator */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="text-xs font-black uppercase tracking-wider text-emerald-400">100% Fee Retention Calculator</div>
          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-slate-300">Monthly Jobs Won via ServeLink</span>
              <span className="text-white font-black">{monthlyJobs} jobs / mo</span>
            </div>
            <input
              type="range"
              min={5}
              max={100}
              value={monthlyJobs}
              onChange={(e) => setMonthlyJobs(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>
          <div className="rounded-xl bg-slate-950 p-4 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Estimated Annual Income Kept When Zero Commission Is Taken:</div>
            <div className="text-3xl font-black text-emerald-400">+${annualSaved.toLocaleString()}/yr</div>
            <div className="text-[11px] text-slate-400">Pays for your monthly ZIP territory plan in 1–2 serves.</div>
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
            <li>✓ Set your own custom rates &amp; turnaround rules</li>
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
