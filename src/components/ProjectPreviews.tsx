import { 
  ShieldCheck, 
  MapPin, 
  Train, 
  Compass, 
  Radio, 
  FileText, 
  AlertCircle 
} from 'lucide-react';

interface PreviewProps {
  type: 'warranty' | 'trek' | 'railway';
}

export function ProjectPreview({ type }: PreviewProps) {
  if (type === 'warranty') {
    return (
      <div className="w-full aspect-[16/10] bg-[#070b12] rounded-t-2xl p-4 sm:p-5 flex flex-col justify-between border-b border-white/5 relative overflow-hidden group-hover:border-teal-500/20 transition-colors">
        {/* Glow backdrop */}
        <div className="absolute top-0 right-0 w-44 h-44 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Top Mini UI Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/5 z-10">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-teal-500/20 text-teal-400">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <span className="font-mono text-xs text-slate-200 font-semibold tracking-wide">
              WarrantyVault // Vault Dashboard
            </span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Active Sync
          </span>
        </div>

        {/* Mockup Card Content */}
        <div className="space-y-2.5 my-auto py-2 z-10">
          {/* Item 1: Active */}
          <div className="p-2.5 rounded-lg bg-[#0e1420] border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded bg-teal-500/10 flex items-center justify-center text-teal-400 text-xs font-mono">
                <FileText className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-xs font-medium text-white">Dell UltraSharp 27" 4K</div>
                <div className="text-[10px] text-slate-400 font-mono">Inv #WV-8842 • Electronics</div>
              </div>
            </div>
            <div className="text-right">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-teal-500/20 text-teal-300 border border-teal-500/30">
                242 Days Left
              </span>
              <div className="text-[9px] text-slate-400 font-mono mt-0.5">Exp: Nov 2026</div>
            </div>
          </div>

          {/* Item 2: Expiring Soon */}
          <div className="p-2.5 rounded-lg bg-[#0e1420] border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded bg-amber-500/10 flex items-center justify-center text-amber-400 text-xs font-mono">
                <AlertCircle className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-xs font-medium text-white">Mechanical Keyboard MX</div>
                <div className="text-[10px] text-slate-400 font-mono">Inv #WV-7419 • Peripherals</div>
              </div>
            </div>
            <div className="text-right">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/20 text-amber-300 border border-amber-500/30">
                14 Days Left
              </span>
              <div className="text-[9px] text-slate-400 font-mono mt-0.5">Expiring Soon</div>
            </div>
          </div>
        </div>

        {/* Bottom Metrics Bar */}
        <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400 z-10">
          <span>MongoDB // Express API</span>
          <span className="text-teal-400">9 Active Warranties</span>
        </div>
      </div>
    );
  }

  if (type === 'trek') {
    return (
      <div className="w-full aspect-[16/10] bg-[#070b12] rounded-t-2xl p-4 sm:p-5 flex flex-col justify-between border-b border-white/5 relative overflow-hidden group-hover:border-cyan-500/20 transition-colors">
        {/* Glow backdrop */}
        <div className="absolute top-0 right-0 w-44 h-44 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Top Mini UI Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/5 z-10">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-cyan-500/20 text-cyan-400">
              <Compass className="w-3.5 h-3.5" />
            </div>
            <span className="font-mono text-xs text-slate-200 font-semibold tracking-wide">
              TrekVerse // Offline Topo Nav
            </span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 flex items-center gap-1">
            <Radio className="w-2.5 h-2.5 animate-pulse" />
            GPS Locked
          </span>
        </div>

        {/* Mockup Map & Elevation Graphic */}
        <div className="my-auto py-2 z-10 space-y-2">
          {/* Waypoint Info Card */}
          <div className="p-2.5 rounded-lg bg-[#0e1420] border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-white">Raigad Fort Trail • Maharashtra</div>
                <div className="text-[10px] font-mono text-slate-400">Elev: 820m • 18.235° N, 73.442° E</div>
              </div>
            </div>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
              Offline Mode
            </span>
          </div>

          {/* SVG Elevation Profile Curve */}
          <div className="h-14 w-full bg-[#06090e] rounded-lg p-2 border border-white/5 flex flex-col justify-end relative">
            <svg className="w-full h-10 overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 40">
              <defs>
                <linearGradient id="trekGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d="M0 35 Q 20 28, 35 15 T 65 8 T 85 22 T 100 12 L 100 40 L 0 40 Z"
                fill="url(#trekGrad)"
              />
              <path
                d="M0 35 Q 20 28, 35 15 T 65 8 T 85 22 T 100 12"
                fill="none"
                stroke="#06b6d4"
                strokeWidth="2"
              />
              <circle cx="65" cy="8" r="3" fill="#38bdf8" className="animate-pulse" />
            </svg>
            <div className="flex justify-between text-[9px] font-mono text-slate-400 mt-1">
              <span>Base: Pachad (140m)</span>
              <span>Summit: Maha Darwaja (820m)</span>
            </div>
          </div>
        </div>

        {/* Bottom Metrics Bar */}
        <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400 z-10">
          <span>GPX Cached Locally</span>
          <span className="text-cyan-400">GeoJSON Layer Active</span>
        </div>
      </div>
    );
  }

  // Railway Preview
  return (
    <div className="w-full aspect-[16/10] bg-[#070b12] rounded-t-2xl p-4 sm:p-5 flex flex-col justify-between border-b border-white/5 relative overflow-hidden group-hover:border-blue-500/20 transition-colors">
      {/* Glow backdrop */}
      <div className="absolute top-0 right-0 w-44 h-44 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Top Mini UI Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/5 z-10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-blue-500/20 text-blue-400">
            <Train className="w-3.5 h-3.5" />
          </div>
          <span className="font-mono text-xs text-slate-200 font-semibold tracking-wide">
            RailTrack // Corridor Monitor
          </span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
          Live Route
        </span>
      </div>

      {/* Mockup Train corridor & status */}
      <div className="my-auto py-2 z-10 space-y-2.5">
        {/* Train Card */}
        <div className="p-2.5 rounded-lg bg-[#0e1420] border border-white/5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white">#12124 Deccan Queen</span>
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300">
                On Time
              </span>
            </div>
            <div className="text-[10px] font-mono text-slate-400 mt-0.5">
              Pune Jn (PUNE) → CSMT Mumbai
            </div>
          </div>
          <div className="text-right text-[10px] font-mono">
            <div className="text-blue-300 font-semibold">Speed: 84 km/h</div>
            <div className="text-slate-400">Next: Lonavala</div>
          </div>
        </div>

        {/* Station Node Progress Track */}
        <div className="p-2.5 rounded-lg bg-[#06090e] border border-white/5 flex items-center justify-between relative">
          <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-0.5 bg-slate-800 -z-0" />
          <div className="flex flex-col items-center z-10">
            <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-slate-900" />
            <span className="text-[8px] font-mono text-slate-400 mt-1">PUNE</span>
          </div>
          <div className="flex flex-col items-center z-10">
            <div className="w-3.5 h-3.5 rounded-full bg-blue-500 border-2 border-slate-900 animate-pulse" />
            <span className="text-[8px] font-mono text-blue-400 mt-1 font-semibold">LNL</span>
          </div>
          <div className="flex flex-col items-center z-10">
            <div className="w-3.5 h-3.5 rounded-full bg-slate-700 border-2 border-slate-900" />
            <span className="text-[8px] font-mono text-slate-400 mt-1">KYN</span>
          </div>
          <div className="flex flex-col items-center z-10">
            <div className="w-3.5 h-3.5 rounded-full bg-slate-700 border-2 border-slate-900" />
            <span className="text-[8px] font-mono text-slate-400 mt-1">CSMT</span>
          </div>
        </div>
      </div>

      {/* Bottom Metrics Bar */}
      <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400 z-10">
        <span>Leaflet Engine // JWT Auth</span>
        <span className="text-blue-400">Station Nodes Mapped</span>
      </div>
    </div>
  );
}
