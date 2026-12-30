import { useState } from "react";

const SAMPLE_SERVERS = [
  { id: "s1", name: "Preferred Process Servers Inc.", badge: "Certified 11th & 17th Circuit", zipPrefix: "33", rating: "5.0", responseTime: "4 min avg", routine: 75, rush: 125, sameDay: 175 },
  { id: "s2", name: "South Florida Legal Logistics", badge: "FAPPS & NAPPS Verified", zipPrefix: "33", rating: "4.9", responseTime: "7 min avg", routine: 80, rush: 130, sameDay: 185 },
  { id: "s3", name: "Metro Courthouse Runners", badge: "Bonded & Insured", zipPrefix: "33", rating: "4.9", responseTime: "9 min avg", routine: 75, rush: 120, sameDay: 170 },
];

export function ClientZipMatcher() {
  const [zip, setZip] = useState("33131");
  const [urgency, setUrgency] = useState<"routine" | "rush" | "sameDay">("routine");
  const [dispatchedId, setDispatchedId] = useState<string | null>(null);

  const validZip = /^\d{5}$/.test(zip.trim());

  return (
    <section className="space-y-8">
      {/* Obsidian Hero */}
      <div className="bg-[#090D16] text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-extrabold">
            <span>⚡ Zero Agency Markup</span>
            <span>•</span>
            <span>Instant Upfront Rates</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Direct ZIP-code matching with verified local process servers.
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl">
            Enter the service ZIP code below to see verified local servers, transparent upfront pricing, and simultaneous first-to-accept dispatch—without middleman forwarding delays.
          </p>
        </div>

        {/* Instant Quote & ZIP Search Bar */}
        <div className="mt-7 bg-white text-slate-900 rounded-2xl p-4 sm:p-5 shadow-lg grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-4">
            <label className="block text-[11px] font-black uppercase tracking-wider text-slate-500 mb-1">
              Service ZIP Code
            </label>
            <input
              type="text"
              maxLength={5}
              value={zip}
              onChange={(e) => { setZip(e.target.value.replace(/\D/g, "")); setDispatchedId(null); }}
              placeholder="e.g. 33131"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base font-extrabold text-slate-900 focus:outline-none focus:border-blue-600"
            />
          </div>

          <div className="md:col-span-5">
            <label className="block text-[11px] font-black uppercase tracking-wider text-slate-500 mb-1">
              Turnaround Priority
            </label>
            <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
              {[
                { key: "routine", label: "Routine (72h)" },
                { key: "rush", label: "Rush (24h)" },
                { key: "sameDay", label: "Same-Day" },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setUrgency(t.key as any)}
                  className={"py-2 px-2 rounded-lg text-xs font-extrabold cursor-pointer transition-all " + (urgency === t.key ? "bg-blue-600 text-white shadow-xs" : "text-slate-700 hover:text-slate-950")}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 text-white text-center text-xs font-black">
              {validZip ? `${SAMPLE_SERVERS.length} Active Servers in ${zip}` : "Enter 5-Digit ZIP"}
            </div>
          </div>
        </div>
      </div>

      {/* Matched Local Servers List */}
      {validZip && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">
              Verified Local Servers Covering ZIP <span className="text-blue-600">{zip}</span>
            </h2>
            <span className="text-xs font-bold text-slate-500">100% of fee goes directly to your server</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SAMPLE_SERVERS.map((srv) => {
              const rate = srv[urgency];
              const isDispatched = dispatchedId === srv.id;
              return (
                <div key={srv.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-extrabold">
                        ✓ {srv.badge}
                      </span>
                      <span className="text-xs font-black text-slate-700">★ {srv.rating}</span>
                    </div>
                    <h3 className="text-base font-black text-slate-900">{srv.name}</h3>
                    <div className="text-xs text-slate-500">⚡ Avg. accept speed: <strong className="text-slate-800">{srv.responseTime}</strong></div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-bold uppercase text-slate-400">Upfront Rate</div>
                      <div className="text-2xl font-black text-slate-900">${rate}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDispatchedId(srv.id)}
                      className={"px-4 py-2.5 rounded-xl text-xs font-extrabold cursor-pointer transition-colors " + (isDispatched ? "bg-emerald-600 text-white" : "bg-blue-600 hover:bg-blue-500 text-white")}
                    >
                      {isDispatched ? "✓ Dispatch Ready" : "Dispatch Now →"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
