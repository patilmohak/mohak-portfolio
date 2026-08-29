import { Terminal, Globe, Layers, Rocket, CheckCircle2, Milestone } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { JourneyMilestone } from '../data/portfolioData';

export function Journey() {
  const getMilestoneIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal': return <Terminal className="w-5 h-5 text-teal-400" />;
      case 'Globe': return <Globe className="w-5 h-5 text-cyan-400" />;
      case 'Layers': return <Layers className="w-5 h-5 text-emerald-400" />;
      case 'Rocket': return <Rocket className="w-5 h-5 text-teal-300" />;
      default: return <Milestone className="w-5 h-5 text-teal-400" />;
    }
  };

  return (
    <section id="journey" className="py-24 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-500/10 border border-teal-500/20 text-xs font-mono text-teal-400 uppercase tracking-widest mb-3">
            <span>06 // Evolution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Developer Journey
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-2xl">
            A progressive path from foundational computational logic to architecting robust, real-world full-stack systems.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 sm:pl-8 border-l border-white/10 space-y-12 ml-2 sm:ml-4">
          
          {PORTFOLIO_DATA.journey.map((item: JourneyMilestone) => (
            <div key={item.id} className="relative group">
              
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-[#07090e] border-2 border-teal-500/50 flex items-center justify-center group-hover:border-teal-400 group-hover:scale-110 transition-all shadow-[0_0_12px_rgba(20,184,166,0.3)]">
                <div className="w-2 h-2 rounded-full bg-teal-400" />
              </div>

              {/* Timeline Content Card */}
              <div className="p-6 sm:p-7 rounded-2xl bg-[#0a0e16] border border-white/5 hover:border-teal-500/30 transition-all duration-300">
                
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-white/5 border border-white/5 group-hover:bg-teal-500/10 transition-colors">
                      {getMilestoneIcon(item.iconName)}
                    </div>
                    <div>
                      <span className="text-xs font-mono text-teal-400 uppercase tracking-wider block">
                        {item.phase}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-teal-300 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Narrative Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Highlights */}
                <div className="pt-3 border-t border-white/5 flex flex-wrap gap-2">
                  {item.highlights.map((highlight, hIdx) => (
                    <span
                      key={hIdx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#07090e] border border-white/5 text-xs font-mono text-slate-300"
                    >
                      <CheckCircle2 className="w-3 h-3 text-teal-400" />
                      <span>{highlight}</span>
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
