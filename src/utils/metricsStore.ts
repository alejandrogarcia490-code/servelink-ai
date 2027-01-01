export interface DispatchEvent {
  id: string;
  jobCode: string;
  zip: string;
  urgency: "routine" | "rush" | "sameDay";
  serverName: string;
  clientCharged: number;
  serverPaid: number;
  declinesBeforeAccept: number;
  payoutStatus: "Paid & Settled" | "Pending Payout" | "Open Broadcast";
  createdAt: string;
  acceptMinutes: number;
}

export interface ZipSearchEvent {
  zip: string;
  hasCoverage: boolean;
  timestamp: string;
}

export interface ServerClaimEvent {
  id: string;
  name: string;
  plan: "solo" | "agency";
  monthlyFee: number;
  zips: string[];
  createdAt: string;
}

export interface PulseMetrics {
  dispatches: DispatchEvent[];
  searches: ZipSearchEvent[];
  serverClaims: ServerClaimEvent[];
}

const STORAGE_KEY = "servelink_founder_pulse_v3";

const DEFAULT_METRICS: PulseMetrics = {
  dispatches: [
    { id: "d1", jobCode: "SL-1005", zip: "33131", urgency: "rush", serverName: "Preferred Process Servers Inc.", clientCharged: 135, serverPaid: 135, declinesBeforeAccept: 0, payoutStatus: "Paid & Settled", createdAt: new Date(Date.now() - 86400000 * 1).toISOString(), acceptMinutes: 4 },
    { id: "d2", jobCode: "SL-1004", zip: "33301", urgency: "routine", serverName: "South Florida Legal Logistics", clientCharged: 75, serverPaid: 75, declinesBeforeAccept: 1, payoutStatus: "Paid & Settled", createdAt: new Date(Date.now() - 86400000 * 2).toISOString(), acceptMinutes: 6 },
    { id: "d3", jobCode: "SL-1003", zip: "33139", urgency: "sameDay", serverName: "Preferred Process Servers Inc.", clientCharged: 195, serverPaid: 195, declinesBeforeAccept: 0, payoutStatus: "Paid & Settled", createdAt: new Date(Date.now() - 86400000 * 3).toISOString(), acceptMinutes: 3 },
    { id: "d4", jobCode: "SL-1002", zip: "33157", urgency: "routine", serverName: "Metro Courthouse Runners", clientCharged: 75, serverPaid: 75, declinesBeforeAccept: 0, payoutStatus: "Paid & Settled", createdAt: new Date(Date.now() - 86400000 * 4).toISOString(), acceptMinutes: 5 },
    { id: "d5", jobCode: "SL-1001", zip: "33401", urgency: "routine", serverName: "South Florida Legal Logistics", clientCharged: 75, serverPaid: 75, declinesBeforeAccept: 2, payoutStatus: "Paid & Settled", createdAt: new Date(Date.now() - 86400000 * 9).toISOString(), acceptMinutes: 8 },
  ],
  searches: [
    { zip: "33131", hasCoverage: true, timestamp: new Date().toISOString() },
    { zip: "33040", hasCoverage: false, timestamp: new Date().toISOString() },
    { zip: "33432", hasCoverage: false, timestamp: new Date().toISOString() },
  ],
  serverClaims: [
    { id: "s1", name: "Preferred Process Servers Inc.", plan: "agency", monthlyFee: 149, zips: ["33131", "33157", "33139", "33301"], createdAt: new Date(Date.now() - 86400000 * 5).toISOString() },
    { id: "s2", name: "South Florida Legal Logistics", plan: "solo", monthlyFee: 89, zips: ["33301", "33401"], createdAt: new Date(Date.now() - 86400000 * 8).toISOString() },
  ],
};

export function loadPulseMetrics(): PulseMetrics {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return DEFAULT_METRICS;
}

export function savePulseMetrics(data: PulseMetrics) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function recordDispatchEvent(zip: string, urgency: "routine" | "rush" | "sameDay", amount: number) {
  const data = loadPulseMetrics();
  const nextNum = 1001 + data.dispatches.length;
  data.dispatches.unshift({
    id: "d-" + Date.now(),
    jobCode: "SL-" + nextNum,
    zip,
    urgency,
    serverName: "Broadcasted • Awaiting Local Accept",
    clientCharged: amount,
    serverPaid: amount,
    declinesBeforeAccept: 0,
    payoutStatus: "Open Broadcast",
    createdAt: new Date().toISOString(),
    acceptMinutes: 5,
  });
  savePulseMetrics(data);
}

export function recordServerAccept(jobId: string, serverName: string) {
  const data = loadPulseMetrics();
  data.dispatches = data.dispatches.map((d) =>
    d.id === jobId
      ? { ...d, serverName, payoutStatus: "Paid & Settled" }
      : d
  );
  savePulseMetrics(data);
}

export function recordServerPass(jobId: string) {
  const data = loadPulseMetrics();
  data.dispatches = data.dispatches.map((d) =>
    d.id === jobId
      ? { ...d, declinesBeforeAccept: d.declinesBeforeAccept + 1 }
      : d
  );
  savePulseMetrics(data);
}

export function recordZipSearch(zip: string) {
  if (!/^\d{5}$/.test(zip)) return;
  const data = loadPulseMetrics();
  const coveredZips = new Set(data.serverClaims.flatMap((s) => s.zips));
  data.searches.unshift({
    zip,
    hasCoverage: coveredZips.has(zip),
    timestamp: new Date().toISOString(),
  });
  savePulseMetrics(data);
}
