import { Award, CheckCircle2, ExternalLink } from 'lucide-react';
import { certifications } from '../data/portfolioData';
import { Reveal, SectionHeading } from './MotionPrimitives';

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-b border-[#E8DED0] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="certifications-heading"
            eyebrow="Certifications"
            title="Verified learning & professional credentials."
            subtitle="Verified certificates of completion earned through practical job simulations."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <Reveal key={cert.id} delay={index * 0.06}>
              <article
                className={`flex h-full flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                  cert.verified
                    ? 'border-[#DDD0BE] bg-[#E8DED0]/40'
                    : 'border-dashed border-[#DDD0BE] bg-[#E8DED0]/20'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#C96B4B]">
                      <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{cert.issuer}</span>
                    </span>
                    <span className="rounded-full border border-[#DDD0BE] bg-[#F3EFE7] px-3 py-1 text-[11px] font-medium text-[#77736B]">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl leading-snug text-[#262522]">
                    {cert.title}
                  </h3>

                  {cert.verified ? (
                    <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#C96B4B]/12 px-3 py-1 text-xs font-semibold text-[#B1583A]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{cert.status}</span>
                    </p>
                  ) : (
                    <p className="mt-2.5 inline-block rounded-md border border-dashed border-[#C96B4B]/45 bg-[#F3EFE7] px-2.5 py-1 text-xs font-medium text-[#77736B]">
                      {cert.status}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-[#77736B]">
                    {cert.note}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E8DED0] pt-4">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C96B4B] hover:underline"
                    >
                      <span>{cert.credentialLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs font-medium text-[#77736B]">
                      {cert.credentialLabel}
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
