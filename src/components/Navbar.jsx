import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigationLinks, siteMeta } from '../data/portfolioData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#2A3152] bg-[#0B0D17]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="font-serif text-xl tracking-[-0.015em] text-[#F4F6FC] transition-opacity hover:opacity-80 sm:text-2xl"
          aria-label={`${siteMeta.fullName} — Back to top`}
        >
          {siteMeta.brandWordmark}
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative text-sm font-medium text-[#A1ABC7] transition-colors duration-200 hover:text-[#F4F6FC] after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#9D7BFF] after:transition-all after:duration-200 hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#2A3152] bg-[#14182B] text-[#F4F6FC] transition-colors hover:border-[#9D7BFF] hover:bg-[#1B213A] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#2A3152] bg-[#0B0D17] px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#F4F6FC] transition-colors hover:bg-[#14182B] hover:text-[#C4B0FF]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
