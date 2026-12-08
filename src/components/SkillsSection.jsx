import { BarChart3, Code2, Database, GitBranch } from 'lucide-react';
import { skillGroups } from '../data/portfolioData';
import { Reveal, SectionHeading } from './MotionPrimitives';

const categoryIcons = {
  'Data Analytics': BarChart3,
  Programming: Code2,
  Database: Database,
  'Backend & Development Concepts': GitBranch,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#2A3152] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow="Skills & Tools"
            title="Foundational capabilities across data, code & databases."
            subtitle="Presented honestly without inflated scores. Tools applied in completed projects are distinguished from technologies currently being learned."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, idx) => {
            const Icon = categoryIcons[group.category] || Code2;
            return (
              <Reveal key={group.category} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-[#2A3152] bg-[#14182B]/80 p-6 sm:p-7">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2A3152] bg-[#1B213A] text-[#C4B0FF]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-[#F4F6FC]">
                        {group.category}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#A1ABC7]">
                        {group.summary}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-6 divide-y divide-[#2A3152] border-t border-[#2A3152]">
                    {group.items.map((skill) => {
                      const isProjectUsed = skill.stage === 'Used in project';
                      return (
                        <li
                          key={skill.name}
                          className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                        >
                          <span className="font-semibold text-[#F4F6FC]">
                            {skill.name}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-[#A1ABC7]">
                              {skill.level}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                                isProjectUsed
                                  ? 'bg-[#9D7BFF]/18 text-[#C4B0FF]'
                                  : 'border border-[#2A3152] bg-[#0B0D17]/60 text-[#A1ABC7]'
                              }`}
                            >
                              {skill.stage}
                            </span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
