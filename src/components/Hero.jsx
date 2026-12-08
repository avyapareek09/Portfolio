import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight, GraduationCap } from 'lucide-react';
import { heroContent, projects, siteMeta } from '../data/portfolioData';

export default function Hero() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle vertical parallax on the sculptural artwork; disabled for reduced motion
  const artworkY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-headline"
      className="relative overflow-hidden border-b border-[#E8DED0] pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E8DED0] bg-[#E8DED0]/50 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#262522]">
              <GraduationCap className="h-3.5 w-3.5 text-[#C96B4B]" aria-hidden="true" />
              <span>{siteMeta.educationNote}</span>
            </div>

            <h1
              id="hero-headline"
              className="font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[#262522] sm:text-5xl lg:text-[3.5rem]"
            >
              {heroContent.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#77736B] sm:text-lg">
              {heroContent.introduction}
            </p>

            <p className="mt-4 text-xs font-semibold tracking-[0.12em] uppercase text-[#77736B]">
              {siteMeta.positioning}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={heroContent.primaryCta.href}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#262522] px-6 py-3.5 text-sm font-semibold text-[#F3EFE7] transition-all duration-200 hover:bg-[#C96B4B]"
              >
                <span>{heroContent.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={heroContent.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-[#262522]/25 bg-transparent px-6 py-3.5 text-sm font-semibold text-[#262522] transition-colors duration-200 hover:border-[#C96B4B] hover:bg-[#E8DED0]/60"
              >
                <span>{heroContent.secondaryCta.label}</span>
              </a>
            </div>
          </div>

          {/* Warm Contemporary Sculptural Artwork Column */}
          <div className="min-w-0 lg:col-span-5">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: artworkY }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              <div className="relative overflow-hidden rounded-2xl border border-[#E8DED0] bg-[#E8DED0]/45 shadow-[0_20px_50px_rgba(38,37,34,0.06)]">
                {!imageFailed ? (
                  <img
                    src={heroContent.artwork.src}
                    alt={heroContent.artwork.alt}
                    onError={() => setImageFailed(true)}
                    className="aspect-[4/5] w-full object-cover object-center"
                  />
                ) : (
                  /* Geometric SVG fallback matching the terracotta & warm sand art direction */
                  <svg
                    viewBox="0 0 400 500"
                    role="img"
                    aria-label={heroContent.artwork.alt}
                    className="aspect-[4/5] w-full bg-[#F3EFE7]"
                  >
                    <rect width="400" height="500" fill="#F3EFE7" />
                    <path
                      d="M90 390 L90 225 A110 110 0 0 1 310 225 L310 390 Z"
                      fill="#E8DED0"
                    />
                    <circle cx="240" cy="215" r="76" fill="#C96B4B" />
                    <circle
                      cx="155"
                      cy="295"
                      r="58"
                      fill="#F3EFE7"
                      fillOpacity="0.65"
                      stroke="#DDD0BE"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="60"
                      y1="390"
                      x2="340"
                      y2="390"
                      stroke="#262522"
                      strokeOpacity="0.2"
                      strokeWidth="1.5"
                    />
                  </svg>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Selected Work Quick Visual Index on Home */}
        <div className="mt-14 border-t border-[#E8DED0] pt-8 sm:mt-16">
          <div className="mb-5 flex items-center justify-between gap-4">
            <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#77736B]">
              Selected Work Preview
            </span>
            <a
              href="#projects"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#C96B4B] transition-opacity hover:opacity-80"
            >
              <span>View full case studies</span>
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {projects.map((project) => (
              <a
                key={project.id}
                href={`#${project.id}`}
                className="group flex flex-col justify-between rounded-xl border border-[#E8DED0] bg-[#E8DED0]/30 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C96B4B]/50 hover:bg-[#E8DED0]/65"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#77736B]">
                    <span className="font-semibold tracking-wider text-[#C96B4B]">
                      {project.number}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#77736B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#C96B4B]"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="mt-2 font-serif text-lg leading-snug text-[#262522]">
                    {project.title}
                  </h2>
                </div>
                <p className="mt-3 text-xs font-medium text-[#77736B]">
                  {project.tools.join(' · ')}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
