import React, { useState } from "react";

interface Props {
  mode: string;
  setMode: (mode: any) => void;
}

export default function ServeLinkLaunchSections({ mode, setMode }: Props) {
  const [autoPay, setAutoPay] = useState(true);
  const [caseTab, setCaseTab] = useState<"active" | "history">("active");
  const [caseQuery, setCaseQuery] = useState("");
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showCallback, setShowCallback] = useState(false);
  const [callbackSent, setCallbackSent] = useState(false);
  const [onboardSubmitted, setOnboardSubmitted] = useState(false);
  const [sigName, setSigName] = useState("");
  const [agreed, setAgreed] = useState(false);

  const isClient = mode === "client";

  const sampleCases = [
    {
      id: "2027-CA-00418",
      servee: "Marcus Vance",
      zip: "33130 (Miami-Dade)",
      status: "Active",
      badge: "ATTEMPT IN PROGRESS",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-300",
      server: "Carlos M. • (305) 555-0194",
      note: "Attempt #1 logged 7:15 AM — Vehicle in driveway, gated entry verified via GPS.",
    },
    {
      id: "2027-CC-01192",
      servee: "Elena Rostova",
      zip: "33301 (Broward)",
      status: "Active",
      badge: "ASSIGNED",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-300",
      server: "David R. • (954) 555-0148",
      note: "Routine residential serve assigned; first attempt scheduled tonight before 8:30 PM.",
    },
    {
      id: "2027-CA-00109",
      servee: "Apex Holdings LLC",
      zip: "33401 (Palm Beach)",
      status: "History",
      badge: "SERVED",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      server: "Tamara K. • (561) 555-0172",
      note: "Served Registered Agent 2:40 PM • Return of Service PDF & GPS timestamp archived.",
    },
  ];

  const filteredCases = sampleCases.filter((c) => {
    const matchesTab = caseTab === "active" ? c.status === "Active" : c.status === "History";
    const matchesQuery =
      !caseQuery.trim() ||
      c.id.toLowerCase().includes(caseQuery.toLowerCase()) ||
      c.servee.toLowerCase().includes(caseQuery.toLowerCase()) ||
      c.zip.toLowerCase().includes(caseQuery.toLowerCase());
    return matchesTab && matchesQuery;
  });

  return (
    <div className="mt-10 space-y-10 text-slate-800">
      {/* Shared South Florida Launch Banner */}
      <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 shadow-lg border border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold uppercase tracking-wider px-3 py-1 mb-2">
              Now Launching in South Florida
            </span>
            <h2 className="text-xl sm:text-2xl font-bold">
              Live Across Miami-Dade, Broward, Palm Beach &amp; Monroe Counties
            </h2>
            <p className="text-slate-300 text-sm mt-1">
              {isClient
                ? "100% free for law firms & paralegals — direct local dispatch with zero markups."
                : "Phased expansion across Florida and nationwide rolling out next. Claim your ZIP codes early before your area fills up."}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMode("client")}
              className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${
                isClient ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-white hover:bg-slate-700"
              }`}
            >
              Law Firm / Client View
            </button>
            <button
              type="button"
              onClick={() => setMode("server")}
              className={`px-4 py-2 rounded-xl text-sm font-bold cursor-pointer ${
                !isClient ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-white hover:bg-slate-700"
              }`}
            >
              Process Server View
            </button>
          </div>
        </div>
      </div>

      {/* ================= CLIENT / LAW FIRM ONLY VIEW ================= */}
      {isClient && (
        <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
            For Law Firms &amp; Paralegals • 100% Free to Use
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
            Never Rely on Just One Process Server or Service Company Again
          </h2>
          <p className="mt-3 text-slate-700 text-sm sm:text-base leading-relaxed">
            Every job submitted on ServeLink AI is <strong>Automatically Assigned to a Local Vetted Server or Service Company</strong> active in that exact ZIP code across Miami-Dade, Broward, Palm Beach, and Monroe counties—giving your firm instant backup coverage, <strong>1-Click PDF Drop &amp; Auto Page-Count Quoting</strong>, <strong>One Unified Case-Number Ledger</strong>, and <strong>GPS-Timestamped Attempt Logs</strong>.
          </p>

          {/* Self-Serve Law Firm Active Jobs & History Portal */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="font-bold text-slate-950 text-base">
                  Self-Serve Law Firm Portal: My Cases &amp; Active Serves (24/7 Lookup)
                </h3>
                <p className="text-xs text-slate-500">
                  Paralegals can inspect live attempts, server phone numbers, GPS timestamps, and signed Returns of Service anytime.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCaseTab("active")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    caseTab === "active" ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-700"
                  }`}
                >
                  Active Jobs (2)
                </button>
                <button
                  type="button"
                  onClick={() => setCaseTab("history")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    caseTab === "history" ? "bg-slate-900 text-white" : "bg-white border border-slate-200 text-slate-700"
                  }`}
                >
                  Completed History (1)
                </button>
              </div>
            </div>

            <input
              type="text"
              value={caseQuery}
              onChange={(e) => setCaseQuery(e.target.value)}
              placeholder="Search by Case Number (e.g. 2027-CA-00418), Servee Name, or ZIP Code..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm mb-4"
            />

            <div className="space-y-3">
              {filteredCases.map((item) => (
                <div key={item.id} className="rounded-xl bg-white border border-slate-200 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-bold text-sm text-slate-950">
                      Case #{item.id} — {item.servee} <span className="text-slate-500 font-normal">({item.zip})</span>
                    </div>
                    <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full border ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1.5">{item.note}</p>
                  <div className="mt-2 text-xs font-semibold text-slate-800">
                    Assigned Provider: {item.server}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= PROCESS SERVER ONLY VIEW ================= */}
      {!isClient && (
        <>
          {/* Final Locked-In Founder's Cut Hero Pitch */}
          <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">
              100% Fee Retention • Zero Commission Cuts
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 leading-tight">
              Finally—process servers can keep 100% of the fee on every single job you knock out, from sunup to sundown.
            </h2>
            <p className="mt-4 text-slate-700 leading-relaxed text-base">
              Nobody understands the grind of process serving like the person out in the field. You&apos;re on the road before dawn and still knocking on doors long after dark—tracking down evasive subjects, facing hostile defendants, making repeated attempts, and questioning neighbors, while forwarding companies demand private-investigator-style results on process-server pay. At the same time, every mile, tank of gas, toll, printed page, vehicle repair, annual license fee, and certification exam comes straight out of your own wallet.
            </p>
            <p className="mt-4 text-slate-900 font-semibold leading-relaxed text-base">
              Why keep handing the lion&apos;s share of the fee to companies that never step foot on a porch while you do all the heavy lifting? With <span className="text-amber-600 font-bold">ServeLink AI</span>, you claim your ZIP-code zones, set your own prices, and get hired directly by law firms and clients—giving every serve 100% effort because you keep 100% of the pay.
            </p>

            {/* 3 Steps + Zero Restrictions + 60-Day Protection */}
            <div className="grid md:grid-cols-3 gap-4 mt-8">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
                <div className="text-xs font-extrabold text-amber-600 uppercase">Step 1</div>
                <h3 className="font-bold text-slate-950 mt-1">Claim Your ZIP Zones &amp; Set Rates</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Set your own Routine, Rush, Same-Day, printing, extra attempt, and surveillance charges. You set the price—never us.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
                <div className="text-xs font-extrabold text-amber-600 uppercase">Step 2</div>
                <h3 className="font-bold text-slate-950 mt-1">Receive Direct Jobs Automatically</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Law firms submit serves by ZIP code and jobs are automatically assigned to a vetted local server—no bidding wars.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
                <div className="text-xs font-extrabold text-amber-600 uppercase">Step 3</div>
                <h3 className="font-bold text-slate-950 mt-1">Serve &amp; Keep 100% of Your Fee</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Log GPS attempt updates, complete the serve, and collect 100% of your service fee paid directly by the client.
                </p>
              </div>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
                <h4 className="font-bold text-emerald-950 text-sm">
                  Zero Restrictions — Keep All Your Existing Work
                </h4>
                <p className="text-xs text-emerald-800 mt-1">
                  You are NEVER restricted from continuing to work with the forwarding companies and law firm clients you already have. ServeLink AI is 100% non-exclusive.
                </p>
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
                <h4 className="font-bold text-amber-950 text-sm">
                  60 Days of Zero-Risk Protection
                </h4>
                <p className="text-xs text-amber-900 mt-1">
                  Start with a <strong>30-Day Free Trial (No Credit Card Required)</strong>, plus a <strong>30-Day First-Month Money-Back Guarantee</strong> once you continue as a paid Member.
                </p>
              </div>
            </div>
          </section>

          {/* Membership Tiers ($59 / $89 / $125 Final With Auto-Pay) */}
          <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-950">
                  Simple Flat Membership Tiers — Keep 100% of Every Serve
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Includes a live <strong>Open &amp; Closed Jobs + Real-Time 100% Earnings Dashboard</strong> on every plan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAutoPay(!autoPay)}
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-4 py-2 text-xs font-bold cursor-pointer"
              >
                <span>{autoPay ? "Auto-Pay Discount Active (Save up to $10/mo)" : "Showing Standard Monthly Rates"}</span>
                <span className="rounded-full bg-amber-400 text-slate-950 px-2 py-0.5">Toggle</span>
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-950">Solo Server</h3>
                  <p className="text-xs text-slate-500 mt-1">Independent servers claiming local ZIP codes</p>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-slate-950">${autoPay ? "59" : "64"}</span>
                    <span className="text-sm text-slate-500">/mo</span>
                    {autoPay && (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        $64/mo without Auto-Pay
                      </span>
                    )}
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    <li>✓ Primary local ZIP-code zones</li>
                    <li>✓ Custom Routine, Rush &amp; Same-Day rate card</li>
                    <li>✓ Automatic ZIP-code job assignment</li>
                    <li>✓ Open &amp; Closed Jobs + Live Earnings tracker</li>
                    <li>✓ Keep 100% of every service fee</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOnboarding(true)}
                  className="mt-6 w-full rounded-xl bg-slate-900 text-white py-2.5 text-sm font-bold hover:bg-slate-800 cursor-pointer"
                >
                  Start 30-Day Free Trial
                </button>
              </div>

              <div className="rounded-2xl border-2 border-amber-400 bg-amber-50/30 p-6 flex flex-col justify-between relative">
                <span className="absolute -top-3 right-4 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold px-3 py-0.5 uppercase">
                  Most Popular
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-950">Pro Server + Tax Tally</h3>
                  <p className="text-xs text-slate-500 mt-1">Full-time servers wanting deadline alerts &amp; 1-click tax prep</p>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-slate-950">${autoPay ? "89" : "99"}</span>
                    <span className="text-sm text-slate-500">/mo</span>
                    {autoPay && (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        $99/mo without Auto-Pay
                      </span>
                    )}
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    <li>✓ Everything in Solo Server + expanded ZIPs</li>
                    <li>✓ <strong>Smart Court-Date &amp; Subpoena Cutoff Reminders</strong> (5-day witness rule, attempt windows &amp; calendar/ServeQuote Pro sync)</li>
                    <li>✓ <strong>1-Click Year-End Tax Tally</strong> (tracks gross fees, mileage, tolls, printing &amp; expenses)</li>
                    <li>✓ Priority zone rotation</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOnboarding(true)}
                  className="mt-6 w-full rounded-xl bg-amber-400 text-slate-950 py-2.5 text-sm font-extrabold hover:bg-amber-300 cursor-pointer"
                >
                  Claim Zones — 30 Days Free
                </button>
              </div>

              <div className="rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-950">Multi-Zone Partner</h3>
                  <p className="text-xs text-slate-500 mt-1">Veteran servers &amp; local process serving companies</p>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-slate-950">${autoPay ? "125" : "135"}</span>
                    <span className="text-sm text-slate-500">/mo</span>
                    {autoPay && (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        $135/mo without Auto-Pay
                      </span>
                    )}
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    <li>✓ Maximum multi-ZIP &amp; multi-county slots</li>
                    <li>✓ Verified Veteran / Local Agency badge</li>
                    <li>✓ Smart Court-Date &amp; Subpoena Reminders</li>
                    <li>✓ 1-Click Year-End Tax Tally</li>
                    <li>✓ Direct execution with your licensed staff</li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOnboarding(true)}
                  className="mt-6 w-full rounded-xl bg-slate-900 text-white py-2.5 text-sm font-bold hover:bg-slate-800 cursor-pointer"
                >
                  Apply as Multi-Zone Partner
                </button>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase text-slate-500">Optional Add-On • Self-Setup Is Always Free</span>
                <h4 className="font-bold text-slate-950 text-sm mt-0.5">
                  One-Time $99 White-Glove Onboarding Setup
                </h4>
                <p className="text-xs text-slate-600">
                  Want us to configure everything for you? We map your South Florida ZIP codes, program your Routine/Rush/Same-Day &amp; surveillance rate card, and connect your direct payment link in one call.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowOnboarding(true)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                Add During Sign-Up ($99)
              </button>
            </div>
          </section>
        </>
      )}

      {/* Shared Human Support Box + Network Standards + Legal Disclaimers */}
      <section className="rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h3 className="font-bold text-slate-950 text-base">
              Need a Human? Priority Support &amp; Direct Legal Intake
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Platform &amp; Onboarding Help: <strong>support@servelinkai.com</strong> • Automated Case Alerts: <strong>service@servelinkai.com</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setCallbackSent(false);
              setShowCallback(true);
            }}
            className="rounded-xl bg-slate-900 text-white px-4 py-2.5 text-xs font-bold hover:bg-slate-800 cursor-pointer"
          >
            Request a Priority Callback
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 text-xs text-slate-600 leading-relaxed">
          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider mb-1">
              Network Standards &amp; Zero-Tolerance Removal Policy
            </h4>
            <p>
              All servers and local service companies must provide timely GPS/field attempt updates, answer or promptly return client phone calls, and execute serves directly with their own licensed staff (zero re-brokering). ServeLink AI reserves the right to immediately suspend or permanently ban any account without refund that ignores client calls, fails to post timely updates, lets credentials expire, or harms clients or ServeLink AI&apos;s reputation.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider mb-1">
              Platform Role &amp; Legal Disclaimer (Technology Facilitator)
            </h4>
            <p>
              ServeLink AI is strictly an independent software dispatch and routing platform—not a law firm, private investigation agency, or process serving employer. All providers operate as independent businesses solely responsible for their own appointments, licenses, surety bonds, taxes, safety, and compliance with Florida Statutes Chapter 48. ServeLink AI assumes no liability for the actions, omissions, field conduct, or service validity of any independent provider or client.
            </p>
          </div>
        </div>
      </section>

      {/* Server Vetting & Onboarding Modal */}
      {showOnboarding && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 my-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-extrabold text-slate-950">Claim Your Zones &amp; Get Vetted</h3>
              <button
                type="button"
                onClick={() => setShowOnboarding(false)}
                className="text-slate-500 hover:text-slate-900 font-bold text-sm cursor-pointer"
              >
                Close ✕
              </button>
            </div>

            {onboardSubmitted ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900">
                <strong>Application Received!</strong> Our South Florida vetting team (<strong>support@servelinkai.com</strong>) is verifying your license and surety bond to activate your 30-day free trial.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (agreed && sigName.trim()) setOnboardSubmitted(true);
                }}
                className="space-y-3 text-xs"
              >
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Full Legal Name / Service Company Name *</label>
                  <input required type="text" className="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="e.g. John Doe / Apex Legal Process" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-slate-800 mb-1">Process Server License / Circuit ID *</label>
                    <input required type="text" className="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="e.g. 11th Circuit #1234" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-800 mb-1">License Expiration Date *</label>
                    <input required type="date" className="w-full rounded-lg border border-slate-300 px-3 py-2" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-slate-800 mb-1">Upload Surety Bond Certificate *</label>
                    <input required type="file" className="w-full rounded-lg border border-slate-300 px-2 py-1.5" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-800 mb-1">Upload Driver&apos;s License *</label>
                    <input required type="file" className="w-full rounded-lg border border-slate-300 px-2 py-1.5" />
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Optional Business EIN / W-9 or Insurance (No SSN Required)</label>
                  <input type="file" className="w-full rounded-lg border border-slate-300 px-2 py-1.5" />
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-slate-700">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-0.5"
                    />
                    <span>
                      I agree to the <strong>ServeLink AI Independent Provider Participation, Hold Harmless &amp; Network Rules Agreement</strong>: I operate as an independent business, will execute serves directly without re-brokering, will post timely portal updates and return client calls, release ServeLink AI from fieldwork liability, and accept immediate suspension/ban for violations.
                    </span>
                  </label>
                </div>
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Digital Signature (Type Full Legal Name) *</label>
                  <input
                    required
                    type="text"
                    value={sigName}
                    onChange={(e) => setSigName(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 font-semibold"
                    placeholder="Type your full legal name to sign"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-amber-400 text-slate-950 py-2.5 text-sm font-extrabold hover:bg-amber-300 cursor-pointer"
                >
                  Submit Vetting &amp; Start 30-Day Free Trial
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Priority Callback Modal */}
      {showCallback && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-extrabold text-slate-950">Request a Priority Callback</h3>
              <button
                type="button"
                onClick={() => setShowCallback(false)}
                className="text-slate-500 hover:text-slate-900 font-bold text-sm cursor-pointer"
              >
                Close ✕
              </button>
            </div>
            {callbackSent ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs text-emerald-900">
                <strong>Callback Queued!</strong> Our South Florida support team will call you shortly, or you can email us anytime at <strong>support@servelinkai.com</strong>.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setCallbackSent(true);
                }}
                className="space-y-3 text-xs"
              >
                <input required type="text" placeholder="Your Name / Law Firm or Agency" className="w-full rounded-lg border border-slate-300 px-3 py-2" />
                <input required type="tel" placeholder="Best Callback Phone Number" className="w-full rounded-lg border border-slate-300 px-3 py-2" />
                <input type="text" placeholder="Case Number or Question (Optional)" className="w-full rounded-lg border border-slate-300 px-3 py-2" />
                <button type="submit" className="w-full rounded-xl bg-slate-900 text-white py-2.5 font-bold cursor-pointer">
                  Send Priority Callback Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
