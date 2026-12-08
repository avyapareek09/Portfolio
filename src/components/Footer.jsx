import { ArrowUp } from 'lucide-react';
import { siteMeta } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-[#2A3152] bg-[#0B0D17] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-3 text-sm text-[#A1ABC7]">
          <span className="font-serif text-xl text-[#F4F6FC]">
            {siteMeta.brandWordmark}
          </span>
          <span aria-hidden="true" className="text-[#2A3152]">
            |
          </span>
          <span>
            &copy; {new Date().getFullYear()} {siteMeta.fullName}
          </span>
          <span aria-hidden="true" className="hidden text-[#2A3152] sm:inline">
            ·
          </span>
          <span className="hidden sm:inline">{siteMeta.educationNote}</span>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase text-[#A1ABC7] transition-colors hover:text-[#C4B0FF]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
