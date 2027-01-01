import {MessageCircle} from 'lucide-react';
import {RESTAURANT_INFO} from '../data/restaurant';

interface FooterProps {
  onOpenMenu: () => void;
}

export function Footer({onOpenMenu}: FooterProps) {
  return (
    <footer className="border-t border-[#E4E0D8] bg-[#FAF9F6] py-12 sm:py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E4E0D8]">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-2xl font-medium text-[#171614] tracking-tight"
            >
              {RESTAURANT_INFO.name}
            </a>
            <p className="text-sm text-[#57534E] leading-[1.6] mt-3 max-w-[38ch]">
              {RESTAURANT_INFO.venue}, {RESTAURANT_INFO.street}, {RESTAURANT_INFO.cityLine}
            </p>
            <p className="text-sm text-[#57534E] mt-2 tabular-nums">
              {RESTAURANT_INFO.daysOpen} · {RESTAURANT_INFO.dailyHours}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium text-[#57534E] mb-3">On this page</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#cuisines" className="text-[#171614] hover:text-[#1E3A2F] transition-colors">
                  Cuisines
                </a>
              </li>
              <li>
                <a
                  href="#online-menu"
                  className="text-[#171614] hover:text-[#1E3A2F] transition-colors"
                >
                  Online Menu
                </a>
              </li>
              <li>
                <a
                  href={RESTAURANT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#171614] hover:text-[#1E3A2F] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp the restaurant
                </a>
              </li>
              <li>
                <a href="#location" className="text-[#171614] hover:text-[#1E3A2F] transition-colors">
                  Location &amp; Hours
                </a>
              </li>
              <li>
                <a
                  href="#visit-planner"
                  className="text-[#171614] hover:text-[#1E3A2F] transition-colors"
                >
                  Visit Planner
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium text-[#57534E] mb-3">Direct Actions</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="text-[#171614] hover:text-[#1E3A2F] transition-colors tabular-nums"
                >
                  Call {RESTAURANT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={RESTAURANT_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#171614] hover:text-[#1E3A2F] transition-colors"
                >
                  Google Maps Directions
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenMenu}
                  className="text-[#171614] hover:text-[#1E3A2F] transition-colors cursor-pointer"
                >
                  View Menu Overview
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#57534E]">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_INFO.fullName} · Hotel KSR Grand, Sandila
          </p>
          <p>
            Listing references: restaurant-guru.in · promallu.com. Confirm hours, phone, and prices
            before publishing.
          </p>
        </div>
      </div>
    </footer>
  );
}
