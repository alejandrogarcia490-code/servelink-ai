import { useState } from "react";
import { loadPulseMetrics } from "../utils/metricsStore";

export function FounderPulse({ onClose }: { onClose: () => void }) {
  const [pin, setPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [copiedMarketing, setCopiedMarketing] = useState(false);

  const metrics = loadPulseMetrics();
  const now = Date.now();
  const sevenDaysMs = 7 * 86400000;

  const thisWeekJobs = metrics.dispatches.filter((d) => now - new Date(d.createdAt).getTime() <= sevenDaysMs);
  const lastWeekJobs = metrics.dispatches.filter((d) => {
    const age = now - new Date(d.createdAt).getTime();
    return age > sevenDaysMs && age <= sevenDaysMs * 2;
  });

  const jobDelta = thisWeekJobs.length - lastWeekJobs.length;
  const trendLabel =
    jobDelta > 0
      ? `↑ Growing (+${jobDelta} vs. last week)`
      : jobDelta < 0
      ? `↓ Slowing (${jobDelta} vs. last week)`
      : "→ Steady (Same as last week)";
  const trendColor =
    jobDelta > 0
      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
      : jobDelta < 0
      ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
      : "bg-slate-800 text-slate-300 border-slate-700";

  const totalClientCharged = metrics.dispatches.reduce((sum, d) => sum + d.clientCharged, 0);
  const totalServerPaid = metrics.dispatches.reduce((sum, d) => sum + d.serverPaid, 0);
  const monthlyRecurringSubs = metrics.serverClaims.reduce((sum, s) => sum + s.monthlyFee, 0);
  const avgAcceptMin =
    metrics.dispatches.length > 0
      ? Math.round(metrics.dispatches.reduce((s, d) => s + d.acceptMinutes, 0) / metrics.dispatches.length)
      : 5;

  const unservedHotspots = Array.from(
    new Set(metrics.searches.filter((s) => !s.hasCoverage).map((s) => s.zip))
  );

  const marketingBlurb = `ServeLink AI Update: Independent South Florida process servers have kept 100% of $${totalServerPaid.toLocaleString()} in direct serve fees with an average job acceptance speed of ${avgAcceptMin} minutes. Claim your local ZIP codes at servelinkai.com.`;

  const exportLedgerCsv = () => {
    const headers = ["Job Code", "Date", "ZIP", "Priority", "Accepting Server", "Declines/Passes", "Client Charged ($)", "Server Paid ($)", "Platform Cut ($)", "Status"];
    const rows = metrics.dispatches.map((d) => [
      d.jobCode,
      new Date(d.createdAt).toLocaleDateString(),
      d.zip,
      d.urgency,
      `"${d.serverName}"`,
      d.declinesBeforeAccept,
      d.clientCharged.toFixed(2),
      d.serverPaid.toFixed(2),
      (d.clientCharged - d.serverPaid).toFixed(2),
      d.payoutStatus,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ServeLink_Fee_Payout_Ledger_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  if (!unlocked) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-[#090D16] border border-slate-800 p-6 text-white space-y-4 shadow-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-amber-400">Founder's Pulse Access</span>
            <button type="button" onClick={onClose} className="text-xs font-bold text-slate-400 hover:text-white cursor-pointer">Close ✕</button>
          </div>
          <h2 className="text-xl font-black">Enter Founder Admin Passcode</h2>
          <p className="text-xs text-slate-400">Private marketing scorecard, live client-charged vs. server-paid ledger, and recruitment hotspots.</p>
          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && pin.trim().toUpperCase() === "PPS-ADMIN-2026") setUnlocked(true); }}
            placeholder="Enter passcode (PPS-ADMIN-2026)"
            className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-amber-400"
          />
          <button
            type="button"
            onClick={() => { if (pin.trim().toUpperCase() === "PPS-ADMIN-2026") setUnlocked(true); }}
            className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-black cursor-pointer"
          >
            Unlock Founder's Pulse →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 overflow-y-auto p-4">
      <div className="max-w-5xl mx-auto rounded-3xl bg-[#090D16] border border-slate-800 text-white p-6 sm:p-8 space-y-6 shadow-2xl my-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-amber-400">ServeLink AI • Founder's Pulse</div>
            <h2 className="text-2xl font-black mt-0.5">Growth, Fee Ledger &amp; Marketing Scorecard</h2>
          </div>
          <div className="flex items-center gap-2.5">
            <span className={"px-3 py-1 rounded-full text-xs font-black border " + trendColor}>
              {trendLabel}
            </span>
            <button type="button" onClick={onClose} className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-extrabold cursor-pointer">
              Close ✕
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-1">
            <div className="text-[11px] font-bold uppercase text-slate-400">Jobs This Week</div>
            <div className="text-3xl font-black text-white">{thisWeekJobs.length}</div>
            <div className="text-xs text-slate-400">Last week: {lastWeekJobs.length} jobs</div>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-1">
            <div className="text-[11px] font-bold uppercase text-slate-400">Your Monthly Subscriptions</div>
            <div className="text-3xl font-black text-emerald-400">${monthlyRecurringSubs}/mo</div>
            <div className="text-xs text-slate-400">{metrics.serverClaims.length} active servers</div>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-1">
            <div className="text-[11px] font-bold uppercase text-slate-400">Client Charged vs. Server Paid</div>
            <div className="text-2xl font-black text-amber-400">${totalClientCharged} / ${totalServerPaid}</div>
            <div className="text-xs text-emerald-400 font-bold">100% Paid to Servers ($0 cut)</div>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-1">
            <div className="text-[11px] font-bold uppercase text-slate-400">Avg. Accept Speed</div>
            <div className="text-3xl font-black text-blue-400">{avgAcceptMin} min</div>
            <div className="text-xs text-slate-400">Proof of speed for law firms</div>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-emerald-400">Live Fee &amp; Payout Ledger</div>
              <div className="text-xs text-slate-400">Exact audit of client charges, server passes/declines, and direct server payouts</div>
            </div>
            <button
              type="button"
              onClick={exportLedgerCsv}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-extrabold text-white cursor-pointer"
            >
              ⬇ Export CSV Ledger
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                  <th className="py-2 pr-3">Job</th>
                  <th className="py-2 pr-3">ZIP &amp; Tier</th>
                  <th className="py-2 pr-3">Accepting Server</th>
                  <th className="py-2 pr-3">Passes</th>
                  <th className="py-2 pr-3">Client Charged</th>
                  <th className="py-2 pr-3">Paid to Server</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {metrics.dispatches.map((d) => (
                  <tr key={d.id}>
                    <td className="py-2.5 pr-3 font-black text-white">{d.jobCode}</td>
                    <td className="py-2.5 pr-3 text-slate-300">
                      {d.zip} • <span className="capitalize">{d.urgency}</span>
                    </td>
                    <td className="py-2.5 pr-3 text-slate-300">{d.serverName}</td>
                    <td className="py-2.5 pr-3 text-slate-400">{d.declinesBeforeAccept}</td>
                    <td className="py-2.5 pr-3 font-bold text-white">${d.clientCharged.toFixed(2)}</td>
                    <td className="py-2.5 pr-3 font-black text-amber-400">${d.serverPaid.toFixed(2)} (100%)</td>
                    <td className="py-2.5">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[10px] font-extrabold">
                        ✓ {d.payoutStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-3">
            <div className="text-xs font-black uppercase tracking-wider text-rose-400">
              🎯 Server Recruitment Hotspots (Searched ZIPs Needing Coverage)
            </div>
            <p className="text-xs text-slate-400">
              Clients looked up rates in these ZIP codes where no subscribing server is assigned yet—target these areas first:
            </p>
            <div className="flex flex-wrap gap-2">
              {unservedHotspots.length > 0 ? (
                unservedHotspots.map((z) => (
                  <span key={z} className="px-3 py-1 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-black">
                    ZIP {z} • Needs Server
                  </span>
                ))
              ) : (
                <span className="text-xs text-emerald-400 font-bold">✓ All searched ZIPs currently have active coverage!</span>
              )}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-3">
            <div className="text-xs font-black uppercase tracking-wider text-amber-400">
              📣 One-Click Marketing Proof Snippet
            </div>
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs text-slate-300">
              {marketingBlurb}
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400">Weekly digest target: servenow@preferredprocessservers.net</span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(marketingBlurb);
                  setCopiedMarketing(true);
                  setTimeout(() => setCopiedMarketing(false), 2500);
                }}
                className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black cursor-pointer shrink-0"
              >
                {copiedMarketing ? "✓ Copied!" : "Copy Marketing Post"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
