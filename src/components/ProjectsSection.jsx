import { useState } from 'react';
import { Database, ExternalLink, FolderGit2 } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { Reveal, SectionHeading } from './MotionPrimitives';

function CaseStudyDetailRow({ label, value }) {
  if (!value) return null;

  return (
    <div className="border-t border-[#2A3152] py-3.5 first:border-t-0 first:pt-0 last:pb-0">
      <dt className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A1ABC7]">
        {label}
      </dt>
      <dd className="mt-1 text-sm leading-relaxed text-[#F4F6FC]/90">
        {value}
      </dd>
    </div>
  );
}

function ProjectVisualFrame({ project }) {
  const gallery =
    Array.isArray(project.screenshots) && project.screenshots.length > 0
      ? project.screenshots
      : project.screenshot?.src
        ? [{ label: 'Preview', src: project.screenshot.src, alt: project.screenshot.alt }]
        : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const currentShot = gallery[activeIndex] || null;

  return (
    <div className="mt-6">
      {gallery.length > 1 ? (
        <div
          className="mb-2.5 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label={`${project.title} screenshots`}
        >
          {gallery.map((shot, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={shot.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#9D7BFF] text-[#0B0D17]'
                    : 'border border-[#2A3152] bg-[#14182B] text-[#A1ABC7] hover:border-[#9D7BFF] hover:text-[#F4F6FC]'
                }`}
              >
                {shot.label}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-xl border border-[#2A3152] bg-[#0B0D17]">
        {currentShot ? (
          <img
            src={currentShot.src}
            alt={currentShot.alt}
            loading="lazy"
            className="aspect-[16/10] w-full bg-white object-contain p-2 transition-transform duration-500 hover:scale-[1.015]"
          />
        ) : (
          <div className="flex aspect-[16/10] flex-col justify-between bg-[#1B213A]/55 p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#C4B0FF]">
                <Database className="h-4 w-4" aria-hidden="true" />
                <span>Relational Database Architecture</span>
              </span>
              <span className="rounded-full border border-[#2A3152] bg-[#0B0D17]/80 px-2.5 py-0.5 text-[11px] font-medium text-[#A1ABC7]">
                MySQL · SQL
              </span>
            </div>

            <div className="my-auto grid gap-2.5 pt-4 sm:grid-cols-3">
              {(project.overviewPoints || []).map((point) => (
                <div
                  key={point.label}
                  className="rounded-lg border border-[#2A3152] bg-[#14182B] p-3"
                >
                  <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-[#A1ABC7]">
                    {point.label}
                  </p>
                  <p className="mt-1 text-xs font-semibold leading-snug text-[#F4F6FC]">
                    {point.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#2A3152] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="Selected Projects"
            title="Practical work in analytics, reporting & relational databases."
            subtitle="Case studies highlighting project goals, tools, and visual outputs across business intelligence and relational database management."
          />
        </Reveal>

        <div className="space-y-12 sm:space-y-16">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <article
                id={project.id}
                aria-labelledby={`${project.id}-title`}
                className="scroll-mt-24 rounded-2xl border border-[#2A3152] bg-[#14182B]/75 p-6 sm:p-8 lg:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Left: Visual Frame & Overview */}
                  <div className="min-w-0 lg:col-span-6">
                    <div className="mb-3 flex flex-wrap items-center gap-3">
                      <span className="font-serif text-lg text-[#C4B0FF]">
                        {project.number}
                      </span>
                      <span aria-hidden="true" className="h-3 w-px bg-[#2A3152]" />
                      <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#A1ABC7]">
                        {project.status}
                      </span>
                    </div>

                    <h3
                      id={`${project.id}-title`}
                      className="font-serif text-2xl leading-snug text-[#F4F6FC] sm:text-3xl"
                    >
                      {project.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-[#A1ABC7]">
                      {project.summary}
                    </p>

                    <ul
                      className="mt-4 flex flex-wrap gap-2"
                      aria-label={`Tools used in ${project.title}`}
                    >
                      {project.tools.map((tool) => (
                        <li
                          key={tool}
                          className="rounded-full border border-[#2A3152] bg-[#0B0D17]/80 px-3 py-1 text-xs font-medium text-[#F4F6FC]"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>

                    <ProjectVisualFrame project={project} />
                  </div>

                  {/* Right: Structured Case Study Breakdown */}
                  <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
                    <dl className="rounded-xl border border-[#2A3152] bg-[#0B0D17]/85 p-5 sm:p-6">
                      <CaseStudyDetailRow
                        label="Project Goal"
                        value={project.goal}
                      />
                      <CaseStudyDetailRow
                        label="Data / Scope"
                        value={project.dataInput}
                      />
                      <CaseStudyDetailRow
                        label="Key Components"
                        value={project.highlights}
                      />
                      <CaseStudyDetailRow
                        label="Tools Applied"
                        value={project.tools.join(' · ')}
                      />
                    </dl>

                    {project.links?.repoUrl ? (
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          href={project.links.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#9D7BFF] px-5 py-2.5 text-xs font-semibold text-[#0B0D17] transition-colors hover:bg-[#B69BFF]"
                        >
                          <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                          <span>{project.links.repoLabel}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
