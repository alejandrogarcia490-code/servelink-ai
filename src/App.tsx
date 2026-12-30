import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { ClientZipMatcher } from "./components/ClientZipMatcher";
import { ServerOnboarding } from "./components/ServerOnboarding";

export function App() {
  const [mode, setMode] = useState<"client" | "server">("client");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar mode={mode} setMode={setMode} />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {mode === "client" ? <ClientZipMatcher /> : <ServerOnboarding />}
      </main>
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} ServeLink AI (servelinkai.com • getservelink.com) — Direct Process Server Marketplace
      </footer>
    </div>
  );
}

export default App;
