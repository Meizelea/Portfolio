import { useState } from 'react';
import { ArrowDown, ArrowRight, Plus } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';
import { ProjectDetailModal } from './ProjectDetailModal';

interface WorkViewProps {
  onGoToInfo: () => void;
}

export function WorkView({ onGoToInfo }: WorkViewProps) {
  const { profile, projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="pb-20">
      {/* Hero macOS Window Section (Perry Wang Screenshot 1) */}
      <section className="mx-auto max-w-[1040px] px-4 pt-8 pb-16 sm:px-8 sm:pt-12 sm:pb-24">
        <div className="pw-hero-window relative overflow-hidden rounded-t-[22px]">
          {/* Window Chrome Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-b from-white/[0.09] to-white/[0.02] px-5 py-3.5">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <button
              type="button"
              onClick={onGoToInfo}
              className="text-neutral-500 transition-colors hover:text-white"
              title="View Info & Credentials"
              aria-label="Open Info & Credentials"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          {/* Hero Inner Content */}
          <div className="px-6 pt-16 pb-14 sm:px-14 sm:pt-24 sm:pb-20">
            <h1 className="pw-glow-text max-w-3xl text-[clamp(2.25rem,5.4vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#f5f5f7]">
              {profile.headlinePrefix.split('\n').map((line, i) => (
                <span key={i} className="block">
                  {line}
                  {i === profile.headlinePrefix.split('\n').length - 1 && (
                    <>
                      {' '}
                      <span className="pw-serif-gradient text-[1.08em]">
                        {profile.headlineAccent}
                      </span>
                    </>
                  )}
                </span>
              ))}
            </h1>

            <div className="mt-14 flex flex-col items-start justify-between gap-8 sm:mt-20 sm:flex-row sm:items-end">
              <a
                href="#work-showcase"
                aria-label="Scroll to projects"
                className="order-2 mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full text-neutral-400 transition-colors hover:text-white sm:order-1 sm:mx-0"
              >
                <ArrowDown className="h-6 w-6 stroke-[1.5]" />
              </a>

              <div className="order-1 space-y-1 text-left sm:order-2 sm:ml-auto sm:max-w-md sm:text-left">
                <p className="text-[15px] font-medium text-[#f2f2f2] sm:text-base">
                  {profile.heroSublinePrimary}
                </p>
                <p className="text-[14px] text-[#8e8e93] sm:text-[15px]">
                  {profile.heroSublineSecondary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Showcase Cards (Perry Wang Screenshots 2-5) */}
      <section id="work-showcase" className="mx-auto max-w-[1040px] space-y-10 px-4 sm:space-y-14 sm:px-8">
        {projects.map((project) => (
          <article
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="pw-showcase-card group cursor-pointer rounded-[24px] p-6 transition-all duration-300 hover:border-white/25 sm:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-medium tracking-tight text-[#f4f4f6] sm:text-2xl">
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-[#8e8e93] sm:text-[15px]">
                  <span className="text-[#d4d4d8]">{project.role},</span>{' '}
                  <span>{project.contextLabel}</span> — {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedProject(project);
                }}
                aria-label={`Inspect ${project.title}`}
                className="shrink-0 rounded-full p-2 text-[#8e8e93] transition-all group-hover:translate-x-1 group-hover:text-white"
              >
                <ArrowRight className="h-5 w-5 stroke-[1.6]" />
              </button>
            </div>

            <div className="mt-8 transition-transform duration-300 group-hover:-translate-y-1 sm:mt-10">
              <ProjectMockup kind={project.mockup} />
            </div>
          </article>
        ))}

        {/* Seamless transition card to Info view */}
        <div className="pw-showcase-card flex flex-col items-start justify-between gap-6 rounded-[24px] p-7 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8e8e93]">
              Education · Certifications · Skills · Contact
            </p>
            <h2 className="mt-1.5 text-xl font-medium text-white sm:text-2xl">
              Explore my full background &amp; credentials
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              onGoToInfo();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#101010]"
          >
            <span>Open Info</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
