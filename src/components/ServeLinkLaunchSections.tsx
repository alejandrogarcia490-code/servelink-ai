import React, { useState } from "react";

interface Props {
  mode: string;
  setMode: (mode: any) => void;
}

export default function ServeLinkLaunchSections({ mode, setMode }: Props) {
  const [caseTab, setCaseTab] = useState<"active" | "history">("active");
  const [caseQuery, setCaseQuery] = useState("");
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showCallback, setShowCallback] = useState(false);
  const [callbackSent, setCallbackSent] = useState(false);
  const [onboardSubmitted, setOnboardSubmitted] = useState(false);
  const [sigName, setSigName] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [accountType, setAccountType] = useState<"solo" | "company">("solo");
  const [companyAttested, setCompanyAttested] = useState(false);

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
                ? "100% free portal access for law firms & paralegals — instant ZIP-code routing with upfront court-ready rates."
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
        <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
              For Law Firms, Counsel &amp; Litigation Paralegals • 100% Free Portal Access
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              Eliminate Single-Source Bottlenecks Across Your Litigation Docket
            </h2>
            <p className="mt-3 text-slate-700 text-sm sm:text-base leading-relaxed">
              Time-sensitive summonses, subpoenas, writs, eviction notices, complaints, and all litigation documents cannot afford single-point delays. ServeLink AI connects your firm directly to an active, multi-server bench of vetted South Florida process servers across Miami-Dade, Broward, Palm Beach, and Monroe counties—so every filing is <strong>Automatically Assigned to a Vetted Local Server</strong> in that exact ZIP code.
            </p>

            {/* 3 Legal-Focused Steps for Law Firms */}
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
                <div className="text-xs font-extrabold text-emerald-700 uppercase">Step 1 • Instant Intake</div>
                <h3 className="font-bold text-slate-950 mt-1">Drop Pleadings &amp; Lock Upfront Rates</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Upload your summonses, subpoenas, writs, eviction notices, or any litigation packet for automatic page counting, ZIP-code rate verification, and instant matter-number logging.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
                <div className="text-xs font-extrabold text-emerald-700 uppercase">Step 2 • Statutory Execution</div>
                <h3 className="font-bold text-slate-950 mt-1">Direct Assignment to Vetted Field Counsel Support</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Your pleading is routed immediately to a credentialed local server active in the target venue—with live GPS attempt diligence and direct phone access.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
                <div className="text-xs font-extrabold text-emerald-700 uppercase">Step 3 • Court-Ready Proof</div>
                <h3 className="font-bold text-slate-950 mt-1">Archived Return of Service &amp; Unified Ledger</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Download notarized, Florida-statute-compliant Returns of Service, GPS-stamped attempt logs, and unified matter-number billing records in one click—eliminating status-chasing phone calls and keeping every file ready for court hearings and e-filing.</p>
              </div>
            </div>
          </div>

          {/* Self-Serve Law Firm Active Jobs & History Portal */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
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
          <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">
              How ServeLink AI Works for Independent Servers &amp; Local Companies
            </span>
            <h2 className="text-2xl font-extrabold text-slate-950">
              Three Simple Steps to Direct Jobs &amp; 100% Fee Retention
            </h2>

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
                  Law firms submit serves by ZIP code and jobs are automatically assigned to a vetted local server—no bidding wars or fee splits.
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

          {/* Membership Tiers — Flat $10 Auto-Pay Discount Landing on $59 / $89 / $125 */}
          <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm">
            <div className="mb-6">
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-2">
                Save $10/Mo Across Every Plan With Auto-Pay
              </span>
              <h2 className="text-2xl font-extrabold text-slate-950">
                Simple Flat Membership Tiers — Keep 100% of Every Serve
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Every tier includes a live <strong>Open &amp; Closed Jobs + Real-Time 100% Earnings Dashboard</strong> and a flat <strong>$10/month Auto-Pay discount</strong>.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Solo Server: $69 -> $59 with Auto-Pay */}
              <div className="rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-950">Solo Server</h3>
                  <p className="text-xs text-slate-500 mt-1">Independent servers claiming local ZIP codes</p>
                  <div className="mt-4">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold text-slate-950">$59</span>
                      <span className="text-sm font-semibold text-slate-600">/mo with Auto-Pay</span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Regularly <span className="line-through">$69/mo</span> • <strong>Save $10/mo</strong>
                    </div>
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

              {/* Pro Server: $99 -> $89 with Auto-Pay */}
              <div className="rounded-2xl border-2 border-amber-400 bg-amber-50/30 p-6 flex flex-col justify-between relative">
                <span className="absolute -top-3 right-4 rounded-full bg-amber-400 text-slate-950 text-xs font-extrabold px-3 py-0.5 uppercase">
                  Most Popular
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-950">Pro Server + Tax Tally</h3>
                  <p className="text-xs text-slate-500 mt-1">Full-time servers wanting deadline alerts &amp; 1-click tax prep</p>
                  <div className="mt-4">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold text-slate-950">$89</span>
                      <span className="text-sm font-semibold text-slate-600">/mo with Auto-Pay</span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Regularly <span className="line-through">$99/mo</span> • <strong>Save $10/mo</strong>
                    </div>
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

              {/* Multi-Zone Partner: $135 -> $125 with Auto-Pay */}
              <div className="rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-950">Multi-Zone Partner</h3>
                  <p className="text-xs text-slate-500 mt-1">Veteran servers &amp; local process serving companies</p>
                  <div className="mt-4">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold text-slate-950">$125</span>
                      <span className="text-sm font-semibold text-slate-600">/mo with Auto-Pay</span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Regularly <span className="line-through">$135/mo</span> • <strong>Save $10/mo</strong>
                    </div>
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
                  if (agreed && sigName.trim() && (accountType === "solo" || companyAttested)) setOnboardSubmitted(true);
                }}
                className="space-y-3 text-xs"
              >
                
                <div>
                  <label className="block font-bold text-slate-800 mb-1">Provider Account Type *</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setAccountType("solo")}
                      className={`py-2 px-3 rounded-lg border font-bold cursor-pointer ${accountType === "solo" ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-700 border-slate-300"}`}
                    >
                      Independent Solo Server
                    </button>
                    <button
                      type="button"
                      onClick={() => setAccountType("company")}
                      className={`py-2 px-3 rounded-lg border font-bold cursor-pointer ${accountType === "company" ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-700 border-slate-300"}`}
                    >
                      Process Serving Company
                    </button>
                  </div>
                </div>
  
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
                      I agree to the <strong>ServeLink AI Independent Provider Participation, Hold Harmless &amp; Network Rules Agreement</strong>: I operate as an independent business and will execute all assigned serves directly without transferring, assigning, or subcontracting any job to an unapproved third party. If I ever pass or assign a job to another individual, I assume 100% personal and legal liability for their actions, licensing validity, and any defective-service claims, and immediately forfeit my ServeLink AI account. I also agree to post timely portal updates, return client calls promptly, release ServeLink AI from fieldwork liability, and accept immediate suspension/ban without refund for violations.
                    </span>
                  </label>
                </div>
                
                {accountType === "company" && (
                  <div className="rounded-xl bg-amber-50 border border-amber-300 p-3 text-amber-950">
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={companyAttested}
                        onChange={(e) => setCompanyAttested(e.target.checked)}
                        className="mt-0.5"
                      />
                      <span>
                        <strong>Mandatory Company Staff Vetting Attestation:</strong> As an authorized representative of this process serving company, I formally attest that every field server assigned under our ServeLink AI account is directly supervised by our agency, holds an active judicial circuit license/appointment and surety bond in good standing, and has passed background vetting. Our company assumes full legal and vicarious responsibility for all staff actions.
                      </span>
                    </label>
                  </div>
                )}
  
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
