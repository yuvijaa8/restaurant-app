import {useState, useEffect} from 'react';
import {Menu, X, Phone} from 'lucide-react';
import {RESTAURANT_INFO} from '../data/restaurant';

const NAV_LINKS = [
  {label: 'Cuisines', href: '#cuisines'},
  {label: 'Online Menu', href: '#online-menu'},
  {label: 'Location', href: '#location'},
  {label: 'Visit Planner', href: '#visit-planner'},
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E4E0D8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-xl sm:text-[22px] font-medium tracking-tight text-[#171614] whitespace-nowrap shrink-0"
        >
          {RESTAURANT_INFO.name}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#171614] hover:underline underline-offset-4 decoration-[#8C6D3F] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-sm font-medium bg-[#1E3A2F] text-[#FAF9F6] rounded-md hover:bg-[#152B22] transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#171614] hover:bg-[#F2F0EB] transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible mobile drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E4E0D8] bg-[#FAF9F6] px-5 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#E4E0D8]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3.5 min-h-[44px] text-base font-medium text-[#171614] hover:text-[#1E3A2F] transition-colors"
                >
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href={RESTAURANT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full py-3 min-h-[44px] text-sm font-medium border border-[#171614]/20 text-[#171614] rounded-md hover:bg-[#F2F0EB] transition-colors"
              >
                Get Directions to Hotel KSR Grand
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
