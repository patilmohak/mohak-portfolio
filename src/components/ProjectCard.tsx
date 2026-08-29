import React from 'react';
import { ExternalLink, ArrowUpRight, Maximize2 } from 'lucide-react';
import type { Project } from '../data/portfolioData';
import { ProjectPreview } from './ProjectPreviews';
import { GithubIcon } from './Icons';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const handleActionClick = (e: React.MouseEvent, type: 'github' | 'demo') => {
    e.stopPropagation();
    const url = type === 'github' ? project.githubUrl : project.liveDemoUrl;
    
    if (url === '#' || !url.startsWith('http')) {
      alert(
        `${type === 'github' ? 'GitHub' : 'Live Demo'} link for "${project.title}" is currently a placeholder.\n\nYou can set your active repository or deployment URL in src/data/portfolioData.ts.`
      );
      return;
    }

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      onClick={() => onSelect(project)}
      className="rounded-2xl bg-[#090d15] border border-white/10 hover:border-teal-500/30 transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between overflow-hidden shadow-lg shadow-black/40 cursor-pointer"
    >
      <div>
        {/* Project Preview Graphic */}
        <div className="relative overflow-hidden">
          <ProjectPreview type={project.previewType} />
          
          {/* Hover Overlay Hint */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
            <span className="px-3 py-1.5 rounded-full bg-black/80 text-teal-300 border border-teal-500/30 text-xs font-mono flex items-center gap-1.5 shadow-lg">
              <Maximize2 className="w-3.5 h-3.5" />
              View Architecture & Details
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-mono text-teal-400 font-semibold tracking-wide">
              {project.subtitle}
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
              {project.category}
            </span>
          </div>

          <h3 className="text-xl font-bold text-white group-hover:text-teal-300 transition-colors mb-2">
            {project.title}
          </h3>

          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5 mb-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded bg-[#06080e] border border-white/5 text-[11px] font-mono text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-6 py-4 border-t border-white/5 bg-[#070a10] flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* GitHub Button */}
          <button
            type="button"
            onClick={(e) => handleActionClick(e, 'github')}
            className="p-2 rounded-lg bg-[#0e1420] hover:bg-white/10 text-slate-300 hover:text-white border border-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 cursor-pointer"
            title={`View ${project.title} GitHub repo (configured in portfolioData.ts)`}
            aria-label={`View ${project.title} GitHub repo`}
          >
            <GithubIcon className="w-4 h-4" />
          </button>

          {/* Live Demo Button */}
          <button
            type="button"
            onClick={(e) => handleActionClick(e, 'demo')}
            className="p-2 rounded-lg bg-[#0e1420] hover:bg-white/10 text-slate-300 hover:text-white border border-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 cursor-pointer"
            title={`Open ${project.title} Live Demo (configured in portfolioData.ts)`}
            aria-label={`Open ${project.title} Live Demo`}
          >
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>

        {/* View Details Prompt */}
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="text-xs font-mono text-teal-400 hover:text-teal-300 flex items-center gap-1 font-medium transition-colors cursor-pointer"
        >
          <span>Deep Dive</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
