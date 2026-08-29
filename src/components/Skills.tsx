import { useState } from 'react';
import { 
  Terminal, 
  Code, 
  FileCode, 
  FileCode2, 
  Braces, 
  Globe, 
  Palette, 
  Atom, 
  Server, 
  Workflow, 
  Database, 
  Table, 
  Binary, 
  GitBranch, 
  FolderGit2, 
  Network, 
  Laptop, 
  Zap 
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { SkillItem } from '../data/portfolioData';

type SkillCategory = 'All' | 'Programming' | 'Web Development' | 'Database' | 'Other';

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const categories: SkillCategory[] = ['All', 'Programming', 'Web Development', 'Database', 'Other'];

  const filteredSkills = selectedCategory === 'All'
    ? PORTFOLIO_DATA.skills
    : PORTFOLIO_DATA.skills.filter(s => s.category === selectedCategory);

  const getSkillIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal': return <Terminal className="w-5 h-5 text-teal-400" />;
      case 'Code': return <Code className="w-5 h-5 text-cyan-400" />;
      case 'FileCode': return <FileCode className="w-5 h-5 text-amber-400" />;
      case 'FileCode2': return <FileCode2 className="w-5 h-5 text-yellow-400" />;
      case 'Braces': return <Braces className="w-5 h-5 text-yellow-300" />;
      case 'Globe': return <Globe className="w-5 h-5 text-orange-400" />;
      case 'Palette': return <Palette className="w-5 h-5 text-blue-400" />;
      case 'Atom': return <Atom className="w-5 h-5 text-cyan-300" />;
      case 'Server': return <Server className="w-5 h-5 text-emerald-400" />;
      case 'Workflow': return <Workflow className="w-5 h-5 text-slate-300" />;
      case 'Database': return <Database className="w-5 h-5 text-emerald-500" />;
      case 'Table': return <Table className="w-5 h-5 text-sky-400" />;
      case 'Binary': return <Binary className="w-5 h-5 text-teal-300" />;
      case 'GitBranch': return <GitBranch className="w-5 h-5 text-orange-400" />;
      case 'FolderGit2': return <FolderGit2 className="w-5 h-5 text-purple-400" />;
      case 'Network': return <Network className="w-5 h-5 text-indigo-400" />;
      case 'Laptop': return <Laptop className="w-5 h-5 text-blue-400" />;
      default: return <Zap className="w-5 h-5 text-teal-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-500/10 border border-teal-500/20 text-xs font-mono text-teal-400 uppercase tracking-widest mb-3">
            <span>03 // Technical Toolkit</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Skills & Technologies
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-2xl">
            A comprehensive foundation in languages, full-stack frameworks, database systems, and core computer science tools.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Skill categories">
          {categories.map((cat) => {
            const count = cat === 'All' 
              ? PORTFOLIO_DATA.skills.length 
              : PORTFOLIO_DATA.skills.filter(s => s.category === cat).length;
            const isSelected = selectedCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                  isSelected
                    ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-sm shadow-teal-500/10 font-semibold'
                    : 'bg-[#0a0e16] text-slate-400 hover:text-slate-200 border border-white/5 hover:border-white/10'
                }`}
              >
                <span>{cat}</span>
                <span className={`px-1.5 py-0.2 rounded text-[10px] ${
                  isSelected ? 'bg-teal-400 text-black font-bold' : 'bg-white/5 text-slate-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredSkills.map((skill: SkillItem, idx) => (
            <div
              key={`${skill.name}-${idx}`}
              className="p-5 rounded-xl bg-[#0a0e16] border border-white/5 hover:border-teal-500/30 transition-all duration-200 hover:-translate-y-0.5 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-lg bg-[#07090e] border border-white/5 group-hover:border-teal-500/20 group-hover:bg-teal-500/5 transition-colors">
                    {getSkillIcon(skill.iconName)}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
                    {skill.category}
                  </span>
                </div>

                <h3 className="font-bold text-white text-base group-hover:text-teal-300 transition-colors mb-1.5">
                  {skill.name}
                </h3>

                <p className="text-slate-400 text-xs leading-relaxed">
                  {skill.description}
                </p>
              </div>

              {/* Micro Status Dot */}
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span>Active Knowledge</span>
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80 group-hover:shadow-[0_0_8px_#14b8a6] transition-all" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
