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

  // Subtle vertical parallax on the cosmic artwork; disabled for reduced motion
  const artworkY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-headline"
      className="relative overflow-hidden border-b border-[#2A3152] pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#2A3152] bg-[#14182B]/90 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#F4F6FC]">
              <GraduationCap className="h-3.5 w-3.5 text-[#C4B0FF]" aria-hidden="true" />
              <span>{siteMeta.educationNote}</span>
            </div>

            <h1
              id="hero-headline"
              className="font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[#F4F6FC] sm:text-5xl lg:text-[3.5rem]"
            >
              {heroContent.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#A1ABC7] sm:text-lg">
              {heroContent.introduction}
            </p>

            <p className="mt-4 text-xs font-semibold tracking-[0.12em] uppercase text-[#C4B0FF]">
              {siteMeta.positioning}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={heroContent.primaryCta.href}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#9D7BFF] px-6 py-3.5 text-sm font-semibold text-[#0B0D17] transition-all duration-200 hover:bg-[#B69BFF]"
              >
                <span>{heroContent.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={heroContent.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-[#2A3152] bg-[#14182B]/75 px-6 py-3.5 text-sm font-semibold text-[#F4F6FC] transition-colors duration-200 hover:border-[#9D7BFF] hover:bg-[#1B213A]"
              >
                <span>{heroContent.secondaryCta.label}</span>
              </a>
            </div>
          </div>

          {/* Galaxy Sculptural Artwork Column */}
          <div className="min-w-0 lg:col-span-5">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: artworkY }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              <div className="relative overflow-hidden rounded-2xl border border-[#2A3152] bg-[#14182B] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                {!imageFailed ? (
                  <img
                    src={heroContent.artwork.src}
                    alt={heroContent.artwork.alt}
                    onError={() => setImageFailed(true)}
                    className="aspect-[4/5] w-full object-cover object-center"
                  />
                ) : (
                  /* Cosmic SVG fallback matching the galaxy palette */
                  <svg
                    viewBox="0 0 400 500"
                    role="img"
                    aria-label={heroContent.artwork.alt}
                    className="aspect-[4/5] w-full bg-[#0B0D17]"
                  >
                    <rect width="400" height="500" fill="#0B0D17" />
                    <path
                      d="M90 390 L90 225 A110 110 0 0 1 310 225 L310 390 Z"
                      fill="#1B213A"
                    />
                    <circle cx="240" cy="215" r="76" fill="#9D7BFF" />
                    <circle
                      cx="155"
                      cy="295"
                      r="58"
                      fill="#F4F6FC"
                      fillOpacity="0.14"
                      stroke="#2A3152"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="60"
                      y1="390"
                      x2="340"
                      y2="390"
                      stroke="#F4F6FC"
                      strokeOpacity="0.18"
                      strokeWidth="1.5"
                    />
                  </svg>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Selected Work Quick Visual Index on Home */}
        <div className="mt-14 border-t border-[#2A3152] pt-8 sm:mt-16">
          <div className="mb-5 flex items-center justify-between gap-4">
            <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#A1ABC7]">
              Selected Work Preview
            </span>
            <a
              href="#projects"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#C4B0FF] transition-opacity hover:opacity-80"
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
                className="group flex flex-col justify-between rounded-xl border border-[#2A3152] bg-[#14182B]/75 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9D7BFF]/65 hover:bg-[#1B213A]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#A1ABC7]">
                    <span className="font-semibold tracking-wider text-[#C4B0FF]">
                      {project.number}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#A1ABC7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#C4B0FF]"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="mt-2 font-serif text-lg leading-snug text-[#F4F6FC]">
                    {project.title}
                  </h2>
                </div>
                <p className="mt-3 text-xs font-medium text-[#A1ABC7]">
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
