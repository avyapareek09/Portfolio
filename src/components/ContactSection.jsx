import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { contactContent } from '../data/portfolioData';
import { Reveal, SectionHeading } from './MotionPrimitives';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(contactContent.email);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = contactContent.email;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="rounded-3xl border border-[#E8DED0] bg-[#E8DED0]/45 p-8 sm:p-12 lg:p-14">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="min-w-0 lg:col-span-7">
                <SectionHeading
                  id="contact-heading"
                  eyebrow={contactContent.eyebrow}
                  title={contactContent.headline}
                  subtitle={contactContent.supportingCopy}
                />

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${contactContent.email}`}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#262522] px-6 py-3.5 text-sm font-semibold text-[#F3EFE7] transition-colors duration-200 hover:bg-[#C96B4B]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{contactContent.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className="inline-flex items-center gap-2 rounded-full border border-[#262522]/20 bg-[#F3EFE7] px-5 py-3.5 text-sm font-semibold text-[#262522] transition-colors duration-200 hover:border-[#C96B4B] hover:text-[#C96B4B]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#C96B4B]" aria-hidden="true" />
                        <span>Email copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Verified Social Links / Placeholders */}
              <div className="min-w-0 lg:col-span-5">
                <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#77736B]">
                  Profiles
                </h3>
                <div className="mt-3 space-y-3">
                  {contactContent.socialLinks.map((profile) =>
                    profile.url ? (
                      <a
                        key={profile.platform}
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-[#DDD0BE] bg-[#F3EFE7] px-4 py-3.5 text-sm font-semibold text-[#262522] transition-colors hover:border-[#C96B4B] hover:text-[#C96B4B]"
                      >
                        <span>{profile.platform}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <div
                        key={profile.platform}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-[#C96B4B]/45 bg-[#F3EFE7]/85 px-4 py-3.5"
                      >
                        <span className="text-sm font-semibold text-[#262522]">
                          {profile.platform}
                        </span>
                        <span className="text-xs font-medium text-[#77736B]">
                          {profile.placeholder}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
