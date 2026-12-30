
interface NavbarProps {
  mode: "client" | "server";
  setMode: (m: "client" | "server") => void;
}

export function Navbar({ mode, setMode }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#090D16] text-white border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center font-black text-lg tracking-tighter shadow-md">
            SL
          </div>
          <div>
            <div className="font-black text-base tracking-tight leading-none">
              ServeLink <span className="text-emerald-400">AI</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">Direct ZIP-Code Process Server Dispatch</div>
          </div>
        </div>

        {/* Dual Audience Switcher */}
        <div className="inline-flex rounded-xl bg-slate-900 p-1 border border-slate-800">
          <button
            type="button"
            onClick={() => setMode("client")}
            className={"px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer " + (mode === "client" ? "bg-blue-600 text-white shadow-sm" : "text-slate-300 hover:text-white")}
          >
            Law Firms &amp; Clients
          </button>
          <button
            type="button"
            onClick={() => setMode("server")}
            className={"px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer " + (mode === "server" ? "bg-emerald-500 text-slate-950 shadow-sm" : "text-slate-300 hover:text-white")}
          >
            For Process Servers (Keep 100%)
          </button>
        </div>
      </div>
    </header>
  );
}
