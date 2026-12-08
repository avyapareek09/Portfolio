import { ArrowDown, ArrowRight, Database, Globe, Layers, Server, Sparkles } from 'lucide-react';
import { apiShowcase } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';

const stepIcons = [Globe, Layers, Server, Database, Sparkles];

export default function ApiConceptSection() {
  return (
    <section
      id="api-concept"
      aria-labelledby="api-concept-heading"
      className="border-b border-[#2A3152] bg-[#14182B]/40 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="rounded-2xl border border-[#2A3152] bg-[#14182B]/85 p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="mb-2 flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-[#9D7BFF]"
                  />
                  <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C4B0FF]">
                    {apiShowcase.eyebrow}
                  </span>
                </div>
                <h2
                  id="api-concept-heading"
                  className="font-serif text-2xl leading-snug text-[#F4F6FC] sm:text-[1.75rem]"
                >
                  {apiShowcase.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1ABC7]">
                  {apiShowcase.description}
                </p>
              </div>

              <span className="rounded-full border border-[#2A3152] bg-[#0B0D17]/80 px-3 py-1 text-xs font-medium text-[#A1ABC7]">
                {apiShowcase.badge}
              </span>
            </div>

            {/* Educational Architecture Flow */}
            <div className="mt-7">
              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-5 md:gap-3">
                {apiShowcase.flowSteps.map((step, index) => {
                  const Icon = stepIcons[index] || Layers;
                  const isLast = index === apiShowcase.flowSteps.length - 1;
                  return (
                    <div
                      key={step.label}
                      className="flex flex-col items-center gap-2 md:flex-row md:items-center"
                    >
                      <div className="flex w-full min-w-0 flex-col rounded-xl border border-[#2A3152] bg-[#1B213A]/65 p-3.5">
                        <div className="flex items-center gap-2 text-[#C4B0FF]">
                          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span className="text-xs font-bold tracking-wide text-[#F4F6FC]">
                            {step.label}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-snug text-[#A1ABC7]">
                          {step.detail}
                        </p>
                      </div>
                      {!isLast ? (
                        <>
                          <ArrowDown
                            className="h-4 w-4 shrink-0 text-[#9D7BFF]/80 md:hidden"
                            aria-hidden="true"
                          />
                          <ArrowRight
                            className="hidden h-4 w-4 shrink-0 text-[#9D7BFF]/80 md:block"
                            aria-hidden="true"
                          />
                        </>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* HTTP Methods & Compact JSON Example */}
            <div className="mt-6 grid gap-6 border-t border-[#2A3152] pt-6 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-5">
                <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#A1ABC7]">
                  Core REST Operations
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {apiShowcase.methods.map((method) => (
                    <div
                      key={method.verb}
                      className="rounded-lg border border-[#2A3152] bg-[#0B0D17]/75 px-3 py-2"
                    >
                      <span className="font-mono text-xs font-bold text-[#C4B0FF]">
                        {method.verb}
                      </span>
                      <p className="mt-0.5 text-xs text-[#A1ABC7]">
                        {method.purpose}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:col-span-7">
                <div className="min-w-0 rounded-lg border border-[#2A3152] bg-[#0B0D17]/80 p-3.5">
                  <p className="mb-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#A1ABC7]">
                    Sample Request (Conceptual)
                  </p>
                  <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#F4F6FC]">
                    <code>{apiShowcase.sampleRequest}</code>
                  </pre>
                </div>

                <div className="min-w-0 rounded-lg border border-[#2A3152] bg-[#0B0D17]/80 p-3.5">
                  <p className="mb-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#A1ABC7]">
                    Sample JSON Response
                  </p>
                  <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#F4F6FC]">
                    <code>{apiShowcase.sampleResponse}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
