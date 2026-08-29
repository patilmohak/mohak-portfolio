import { useEffect } from 'react';
import { 
  X, 
  ExternalLink, 
  CheckCircle2, 
  Layers 
} from 'lucide-react';
import type { Project } from '../data/portfolioData';
import { ProjectPreview } from './ProjectPreviews';
import { GithubIcon } from './Icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl bg-[#090d15] border border-white/10 shadow-2xl shadow-black/90 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 cursor-pointer"
          aria-label="Close project modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Top Preview */}
        <div className="w-full">
          <ProjectPreview type={project.previewType} />
        </div>

        {/* Modal Content Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
          
          {/* Header Info */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-teal-500/10 text-teal-300 border border-teal-500/20">
                {project.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-white/5 text-slate-400 border border-white/5">
                {project.status}
              </span>
            </div>

            <h3 id="modal-project-title" className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {project.title}
            </h3>
            <p className="text-teal-400 font-mono text-sm mt-1">
              {project.subtitle}
            </p>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">Overview</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              {project.longDescription}
            </p>
          </div>

          {/* Architecture */}
          <div className="p-4 rounded-xl bg-[#0e1420] border border-white/5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 font-semibold">
              <Layers className="w-4 h-4" />
              <span>System Architecture</span>
            </div>
            <p className="text-xs text-slate-300 font-mono">
              {project.architecture}
            </p>
          </div>

          {/* Key Highlights */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">Key Capabilities & Features</h4>
            <ul className="grid grid-cols-1 gap-2.5">
              {project.keyHighlights.map((highlight, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies Used */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">Technology Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-[#07090e] border border-white/10 text-xs font-mono text-teal-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links & Config Notice */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a
                href={project.githubUrl}
                target={project.githubUrl.startsWith('http') ? '_blank' : undefined}
                rel={project.githubUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (project.githubUrl === '#' || !project.githubUrl.startsWith('http')) {
                    e.preventDefault();
                    alert(`GitHub repository link for "${project.title}" is currently a configurable placeholder in src/data/portfolioData.ts.`);
                  }
                }}
                className="px-4 py-2.5 rounded-xl bg-[#0e1420] hover:bg-[#151e30] border border-white/10 text-slate-200 hover:text-white text-xs font-mono flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Source Repository</span>
              </a>

              <a
                href={project.liveDemoUrl}
                target={project.liveDemoUrl.startsWith('http') ? '_blank' : undefined}
                rel={project.liveDemoUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (project.liveDemoUrl === '#' || !project.liveDemoUrl.startsWith('http')) {
                    e.preventDefault();
                    alert(`Live Demo link for "${project.title}" is currently a configurable placeholder in src/data/portfolioData.ts.`);
                  }
                }}
                className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-black font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Live Deployment</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="text-[11px] font-mono text-slate-500 text-right">
              Editable in portfolioData.ts
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
