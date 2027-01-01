import ServeLinkLaunchSections from "./components/ServeLinkLaunchSections";
import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { ClientZipMatcher } from "./components/ClientZipMatcher";
import { ServerOnboarding } from "./components/ServerOnboarding";
import { FounderPulse } from "./components/FounderPulse";

export function App() {
  const [mode, setMode] = useState<"client" | "server">("client");
  const [showFounderPulse, setShowFounderPulse] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar mode={mode} setMode={setMode} />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {mode === "client" ? <ClientZipMatcher /> : <ServerOnboarding />}
        <ServeLinkLaunchSections mode={mode} setMode={setMode} />
      </main>
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} ServeLink AI (servelinkai.com • getservelink.com) — Direct Process Server Marketplace • <button type="button" onClick={() => setShowFounderPulse(true)} className="underline hover:text-slate-800 font-semibold cursor-pointer">Founder Pulse</button>
      </footer>
      {showFounderPulse && <FounderPulse onClose={() => setShowFounderPulse(false)} />}
    </div>
  );
}

export default App;
