import { ArrowUp, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getSocialIcon = (name: string) => {
    switch (name) {
      case 'GitHub': return <GithubIcon className="w-4 h-4" />;
      case 'LinkedIn': return <LinkedinIcon className="w-4 h-4" />;
      case 'Instagram': return <InstagramIcon className="w-4 h-4" />;
      case 'Email': return <Mail className="w-4 h-4" />;
      default: return <Mail className="w-4 h-4" />;
    }
  };

  return (
    <footer className="relative bg-[#05070b] border-t border-white/5 py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          
          {/* Brand & Motto */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-300 font-mono font-bold text-xs">
                MP
              </span>
              <span className="font-bold text-lg text-white tracking-tight">
                {PORTFOLIO_DATA.personal.name}
              </span>
            </div>
            <p className="text-xs font-mono text-teal-400/80">
              "Building. Learning. Improving."
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {PORTFOLIO_DATA.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.url.startsWith('http') ? '_blank' : undefined}
                rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="p-2.5 rounded-xl bg-[#090d15] border border-white/5 text-slate-400 hover:text-teal-300 hover:border-teal-500/30 hover:bg-teal-500/5 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                aria-label={social.name}
                title={`${social.name}: ${social.placeholderNotice}`}
              >
                {getSocialIcon(social.name)}
              </a>
            ))}
          </div>

          {/* Back to Top */}
          <div>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#090d15] hover:bg-white/5 border border-white/10 hover:border-teal-500/30 text-slate-300 hover:text-white text-xs font-mono transition-all cursor-pointer group"
              aria-label="Scroll back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-teal-400 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

        </div>

        {/* Dynamic Copyright Year & Info */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.personal.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <span>Designed & Engineered for High Performance</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
