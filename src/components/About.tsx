import { 
  Terminal, 
  Layers, 
  BrainCircuit, 
  Target, 
  ShieldCheck, 
  FolderKanban, 
  Boxes, 
  Calendar, 
  Cpu 
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function About() {
  const getStatIcon = (id: string) => {
    switch (id) {
      case 'projects': return <FolderKanban className="w-5 h-5 text-teal-400" />;
      case 'tech': return <Boxes className="w-5 h-5 text-cyan-400" />;
      case 'years': return <Calendar className="w-5 h-5 text-emerald-400" />;
      case 'focus': return <Cpu className="w-5 h-5 text-teal-300" />;
      default: return <Terminal className="w-5 h-5 text-teal-400" />;
    }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-500/10 border border-teal-500/20 text-xs font-mono text-teal-400 uppercase tracking-widest mb-3">
            <span>01 // About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Engineering Solutions with Curiosity & Purpose
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-2xl">
            A developer mindset rooted in curiosity, fundamentals, and building tangible software.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Abstract Generative Identity Graphic (No photo required) */}
          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl bg-[#0a0e16] border border-white/10 relative overflow-hidden shadow-xl shadow-black/50 group">
              {/* Subtle background ambient mesh */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

              {/* Stylized Tech Badge / Graphic */}
              <div className="w-full aspect-square rounded-xl bg-[#06080d] border border-white/5 p-6 flex flex-col justify-between relative overflow-hidden">
                
                {/* Visual Top Bar */}
                <div className="flex items-center justify-between z-10">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                    <span>DEV_IDENTITY_SYS</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/10">
                    2026.1
                  </span>
                </div>

                {/* Abstract Geometric Monogram & Circuit Nodes */}
                <div className="my-auto flex flex-col items-center justify-center relative py-6">
                  {/* Outer Orbit Rings */}
                  <div className="w-40 h-40 rounded-full border border-teal-500/20 flex items-center justify-center relative animate-[spin_30s_linear_infinite]">
                    <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-teal-400 shadow-[0_0_10px_#14b8a6]" />
                    <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cyan-400" />
                    
                    {/* Inner Orbit */}
                    <div className="w-28 h-28 rounded-full border border-cyan-500/20 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500/20 to-cyan-500/10 border border-teal-500/40 flex items-center justify-center text-teal-300 font-mono font-bold text-2xl shadow-inner">
                        MP
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 text-center space-y-1">
                    <div className="font-bold text-white tracking-wide text-lg">
                      {PORTFOLIO_DATA.personal.name}
                    </div>
                    <div className="text-xs font-mono text-teal-400">
                      Computer Science & Engineering
                    </div>
                  </div>
                </div>

                {/* Bottom Spec Details */}
                <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-2 text-xs font-mono z-10">
                  <div>
                    <div className="text-slate-400 text-[10px] uppercase">Discipline</div>
                    <div className="text-slate-300 font-medium">Diploma in CSE</div>
                  </div>
                  <div>
                    <div className="text-slate-400 text-[10px] uppercase">Core Tech</div>
                    <div className="text-teal-300 font-medium">MERN & Systems</div>
                  </div>
                </div>
              </div>

              {/* Footnote on identity card */}
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Practicing clean architectural design & pragmatic software engineering</span>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Narrative & Approach */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <div className="p-5 rounded-xl bg-[#0a0e16]/80 border border-white/5 relative">
                <div className="flex items-center gap-2 text-xs font-mono text-teal-300 mb-2 font-semibold">
                  <BrainCircuit className="w-4 h-4" />
                  <span>Who I Am</span>
                </div>
                <p>
                  {PORTFOLIO_DATA.personal.about.bio}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#0a0e16]/80 border border-white/5 relative">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 mb-2 font-semibold">
                  <Layers className="w-4 h-4" />
                  <span>Approach & Philosophy</span>
                </div>
                <p>
                  {PORTFOLIO_DATA.personal.about.learningApproach}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#0a0e16]/80 border border-white/5 relative">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-300 mb-2 font-semibold">
                  <Target className="w-4 h-4" />
                  <span>The Engineering Goal</span>
                </div>
                <p>
                  {PORTFOLIO_DATA.personal.about.futureGoal}
                </p>
              </div>
            </div>

            {/* Statistics Cards (Editable placeholder values, clearly marked and configurable) */}
            <div className="pt-2">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {PORTFOLIO_DATA.personal.stats.map((stat) => (
                  <div
                    key={stat.id}
                    className="p-4 rounded-xl bg-[#0c1017] border border-white/5 hover:border-teal-500/30 transition-all group"
                  >
                    <div className="p-2 rounded-lg bg-white/5 w-fit mb-3 group-hover:bg-teal-500/10 transition-colors">
                      {getStatIcon(stat.id)}
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight group-hover:text-teal-300 transition-colors">
                      {stat.value}
                    </div>
                    <div className="text-xs font-semibold text-slate-300 mt-1">
                      {stat.label}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 leading-tight">
                      {stat.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
