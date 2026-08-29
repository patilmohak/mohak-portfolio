import { useState } from 'react';
import { 
  ArrowDown, 
  ArrowUpRight, 
  Mail, 
  Terminal, 
  Code2, 
  Sparkles, 
  CheckCircle2, 
  Copy, 
  Check
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';

export function Hero() {
  const [activeTab, setActiveTab] = useState<'profile' | 'stack' | 'terminal'>('profile');
  const [copied, setCopied] = useState(false);

  const codeSnippets = {
    profile: `// mohak.config.ts
export const developer = {
  name: "Mohak Patil",
  status: "CS & Engineering Student",
  focus: "Full-Stack Development",
  philosophy: "Build real applications, learn deeply",
  currentWork: ["WarrantyVault", "TrekVerse", "RailTrack"],
  availableFor: ["Learning", "Building", "Collaborations"]
};`,
    stack: `// stack.json
{
  "frontend": ["React", "JavaScript", "HTML5", "CSS3", "Tailwind"],
  "backend": ["Node.js", "Express.js", "REST APIs"],
  "database": ["MongoDB", "MySQL"],
  "languages": ["C", "C++", "Java", "Python", "JavaScript"],
  "tooling": ["Git", "GitHub", "VS Code", "Data Structures"]
}`,
    terminal: `$ npx mohak-patil --status
⚡ Systems Online: Mohak Patil
→ Discipline: Computer Science & Engineering
→ Specialization: MERN Stack & Scalable Web Apps
→ Active Projects: 3 Production Concepts Loaded
→ Build Status: PASSING [2026-Ready]
$ Ready for opportunities...`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const getSocialIcon = (name: string) => {
    switch (name) {
      case 'GitHub': return <GithubIcon className="w-4 h-4" />;
      case 'LinkedIn': return <LinkedinIcon className="w-4 h-4" />;
      case 'Instagram': return <InstagramIcon className="w-4 h-4" />;
      case 'Email': return <Mail className="w-4 h-4" />;
      default: return <ArrowUpRight className="w-4 h-4" />;
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden"
    >
      {/* Ambient background glow & grid lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-teal-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-[400px] h-[300px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Oversized Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Status Indicator */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-teal-950/40 border border-teal-500/20 text-xs font-mono text-teal-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400"></span>
              </span>
              <span>{PORTFOLIO_DATA.personal.statusText}</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
                Mohak <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">Patil</span>
              </h1>
              <div className="flex flex-wrap items-center gap-2 font-mono text-sm sm:text-base text-slate-300">
                <span className="text-teal-400 font-semibold">Computer Science & Engineering Student</span>
                <span className="text-slate-600 hidden sm:inline">•</span>
                <span className="text-cyan-300">Full-Stack Developer</span>
              </div>
            </div>

            {/* Short Intro */}
            <p className="text-base sm:text-lg text-slate-300 max-w-xl font-normal leading-relaxed">
              {PORTFOLIO_DATA.personal.heroIntro}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 text-black font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-teal-500/20 hover:shadow-teal-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#0c1017] hover:bg-[#131a26] text-slate-200 hover:text-white font-semibold text-sm border border-white/10 hover:border-teal-500/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Social Links Bar with Config Tooltips */}
            <div className="pt-4 border-t border-white/5 w-full">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-mono text-slate-400 mr-2">Connect:</span>
                {PORTFOLIO_DATA.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target={social.url.startsWith('http') ? '_blank' : undefined}
                    rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="p-2.5 rounded-lg bg-[#0c1017] border border-white/5 text-slate-400 hover:text-teal-300 hover:border-teal-500/30 hover:bg-teal-500/5 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                    aria-label={`${social.name} (${social.display})`}
                    title={`${social.name}: ${social.placeholderNotice}`}
                  >
                    {getSocialIcon(social.name)}
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: High-Tech Interactive Code Console Visual */}
          <div className="lg:col-span-5 relative">
            
            {/* Console Frame */}
            <div className="rounded-2xl bg-[#090d14] border border-white/10 shadow-2xl shadow-black/80 overflow-hidden relative group">
              
              {/* Terminal Window Header */}
              <div className="px-4 py-3 bg-[#0e131d] border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-xs font-mono text-slate-400 ml-2 flex items-center gap-1">
                    <Terminal className="w-3 h-3 text-teal-400" />
                    developer.env
                  </span>
                </div>
                
                <button
                  type="button"
                  onClick={handleCopy}
                  className="text-slate-400 hover:text-white p-1 rounded hover:bg-white/5 transition-colors text-xs flex items-center gap-1"
                  title="Copy code snippet"
                  aria-label="Copy snippet"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-[10px] text-emerald-400 font-mono">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-mono">Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-white/5 bg-[#0b0f17] text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setActiveTab('profile')}
                  className={`px-4 py-2.5 flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'profile'
                      ? 'border-teal-400 text-teal-300 bg-teal-500/5 font-semibold'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  mohak.config.ts
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('stack')}
                  className={`px-4 py-2.5 flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'stack'
                      ? 'border-teal-400 text-teal-300 bg-teal-500/5 font-semibold'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  stack.json
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('terminal')}
                  className={`px-4 py-2.5 flex items-center gap-1.5 border-b-2 transition-colors cursor-pointer ${
                    activeTab === 'terminal'
                      ? 'border-teal-400 text-teal-300 bg-teal-500/5 font-semibold'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  terminal.sh
                </button>
              </div>

              {/* Code Display Area */}
              <div className="p-5 font-mono text-xs leading-relaxed overflow-x-auto min-h-[260px] bg-[#070a0f]/90 text-slate-300">
                <pre className="selection:bg-teal-500/30 selection:text-white">
                  <code>{codeSnippets[activeTab]}</code>
                </pre>
              </div>

              {/* Console Footer Live Status */}
              <div className="px-4 py-2 bg-[#0c1017] border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  MERN & Systems Ready
                </span>
                <span className="text-teal-400/90 font-medium">UTF-8 // TypeScript</span>
              </div>
            </div>

            {/* Floating Glassmorphic Pill */}
            <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 p-3 rounded-xl bg-[#0c1017]/90 border border-teal-500/20 backdrop-blur-xl shadow-xl shadow-black/50">
              <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="text-xs font-mono">
                <div className="text-white font-semibold flex items-center gap-1">
                  Full-Stack Architecture
                  <CheckCircle2 className="w-3 h-3 text-teal-400" />
                </div>
                <div className="text-slate-400 text-[11px]">Real-World Applications</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
