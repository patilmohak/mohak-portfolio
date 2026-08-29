import { Layers, Layout, Server, Cpu } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { WhatIDoItem } from '../data/portfolioData';

export function WhatIDo() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-6 h-6 text-teal-400" />;
      case 'Layout': return <Layout className="w-6 h-6 text-cyan-400" />;
      case 'Server': return <Server className="w-6 h-6 text-emerald-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-teal-300" />;
      default: return <Layers className="w-6 h-6 text-teal-400" />;
    }
  };

  return (
    <section id="what-i-do" className="py-24 relative overflow-hidden border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-500/10 border border-teal-500/20 text-xs font-mono text-teal-400 uppercase tracking-widest mb-3">
            <span>02 // Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            What I Do & Build
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-2xl">
            Bridging foundational computer science logic with modern full-stack web engineering.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PORTFOLIO_DATA.whatIDo.map((item: WhatIDoItem) => (
            <div
              key={item.id}
              className="p-8 rounded-2xl bg-[#0a0e16] border border-white/10 hover:border-teal-500/30 transition-all duration-300 group relative flex flex-col justify-between"
            >
              <div>
                {/* Icon & Index */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 group-hover:border-teal-500/20 group-hover:bg-teal-500/10 transition-colors">
                    {getIcon(item.iconName)}
                  </div>
                  <span className="font-mono text-xs text-slate-400 uppercase tracking-widest">
                    CAPABILITY_{item.id.toUpperCase()}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white group-hover:text-teal-300 transition-colors mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Technologies Badges */}
              <div className="pt-4 border-t border-white/5">
                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#07090e] border border-white/5 text-[11px] font-mono text-slate-300 group-hover:border-teal-500/20 group-hover:text-teal-200 transition-colors"
                    >
                      {tech}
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
