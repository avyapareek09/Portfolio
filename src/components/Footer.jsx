import { ArrowUp } from 'lucide-react';
import { siteMeta } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-[#E8DED0] bg-[#F3EFE7] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-3 text-sm text-[#77736B]">
          <span className="font-serif text-xl text-[#262522]">
            {siteMeta.brandWordmark}
            <span className="text-[#C96B4B]">.</span>
          </span>
          <span aria-hidden="true" className="text-[#DDD0BE]">
            |
          </span>
          <span>
            &copy; {new Date().getFullYear()} {siteMeta.fullName}
          </span>
          <span aria-hidden="true" className="hidden text-[#DDD0BE] sm:inline">
            ·
          </span>
          <span className="hidden sm:inline">{siteMeta.educationNote}</span>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase text-[#77736B] transition-colors hover:text-[#C96B4B]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
