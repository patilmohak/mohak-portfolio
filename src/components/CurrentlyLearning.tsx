import { Lightbulb } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { LearningItem } from '../data/portfolioData';

export function CurrentlyLearning() {
  return (
    <section id="learning" className="py-24 relative overflow-hidden border-t border-white/5">
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-500/10 border border-teal-500/20 text-xs font-mono text-teal-400 uppercase tracking-widest mb-3">
            <span>05 // Continuous Growth</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Currently Learning & Improving
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-2xl">
            Software engineering is an ongoing journey of refinement. Here are the specialized technical areas I am currently deepening.
          </p>
        </div>

        {/* 9 Learning Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PORTFOLIO_DATA.currentlyLearning.map((item: LearningItem, index) => (
            <div
              key={item.id}
              className="p-5 rounded-xl bg-[#0a0e16] border border-white/5 hover:border-teal-500/30 transition-all duration-200 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-white/5 border border-white/5">
                    {item.category}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-bold text-white text-base group-hover:text-teal-300 transition-colors mb-1.5 flex items-center gap-2">
                  <span>{item.title}</span>
                </h3>

                <p className="text-slate-300 text-xs leading-relaxed">
                  {item.focus}
                </p>
              </div>

              {/* Progress Pulse Indicator */}
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                  Active Focus
                </span>
                <span className="text-[10px] text-teal-400/70 font-mono">In Progress</span>
              </div>
            </div>
          ))}
        </div>

        {/* Callout Info */}
        <div className="mt-8 p-4 rounded-xl bg-[#090d15] border border-white/5 flex items-center gap-3 text-xs text-slate-400">
          <Lightbulb className="w-4 h-4 text-teal-400 shrink-0" />
          <span>
            This continuous learning roadmap updates dynamically from <code className="font-mono text-teal-300">src/data/portfolioData.ts</code> as new milestones are conquered.
          </span>
        </div>

      </div>
    </section>
  );
}
