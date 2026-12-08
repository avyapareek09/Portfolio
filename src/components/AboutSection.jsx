import { aboutContent } from '../data/portfolioData';
import { Reveal, SectionHeading } from './MotionPrimitives';

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#2A3152] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="about-heading"
            eyebrow={aboutContent.eyebrow}
            title={aboutContent.heading}
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Introduction & Interests */}
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="space-y-5">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-[1.75] text-[#F4F6FC]/90 sm:text-[1.0625rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#A1ABC7]">
                Areas of Interest
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2.5" aria-label="Career interests">
                {aboutContent.careerInterests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-full border border-[#2A3152] bg-[#14182B] px-3.5 py-1.5 text-sm font-medium text-[#F4F6FC]"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Education Block */}
          <Reveal delay={0.08} className="min-w-0 lg:col-span-5">
            <div className="rounded-2xl border border-[#2A3152] bg-[#14182B]/85 p-6 sm:p-7">
              <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#A1ABC7]">
                Education
              </h3>

              <div className="mt-5 space-y-6">
                {aboutContent.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="relative border-l-2 border-[#9D7BFF] pl-5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-[#9D7BFF]"
                    />
                    <p className="text-xs font-semibold tracking-wide uppercase text-[#C4B0FF]">
                      {edu.timeline}
                    </p>
                    <h4 className="mt-1 font-serif text-xl leading-snug text-[#F4F6FC]">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-[#F4F6FC]/90">
                      {edu.institution}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1ABC7]">
                      {edu.notes}
                    </p>
                    <span className="mt-3 inline-block rounded-full border border-[#2A3152] bg-[#0B0D17] px-3 py-1 text-xs font-medium text-[#A1ABC7]">
                      Status: {edu.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
