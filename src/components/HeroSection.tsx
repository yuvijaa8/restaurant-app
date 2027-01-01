import {BookOpen, Navigation, Phone} from 'lucide-react';
import {RESTAURANT_INFO} from '../data/restaurant';
import {SafeImage} from './SafeImage';

interface HeroSectionProps {
  onOpenMenu: () => void;
}

export function HeroSection({onOpenMenu}: HeroSectionProps) {
  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Balanced 2-column hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center py-2 lg:py-8">
            <p className="text-xs sm:text-sm font-medium text-[#57534E] tracking-wide mb-4">
              {RESTAURANT_INFO.venue}
              <span aria-hidden="true" className="mx-2 text-[#8C6D3F]">
                ·
              </span>
              Sandila, Uttar Pradesh
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.75rem)] leading-[1.08] tracking-tight font-normal text-[#171614] mb-5">
              A warm table for multi-cuisine dining on Lucknow Road.
            </h1>

            <p className="text-base sm:text-[17px] leading-[1.65] text-[#57534E] max-w-[46ch] mb-8">
              Serving Indian curries, clay-oven tandoori plates, wok-tossed Chinese, and relaxed
              Continental fare inside Hotel KSR Grand. Browse our menu categories below or open the
              menu overview right here on this page.
            </p>

            {/* Primary action + restrained secondary links */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-6">
              <button
                type="button"
                onClick={onOpenMenu}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-[#1E3A2F] text-[#FAF9F6] text-sm font-medium rounded-md hover:bg-[#152B22] transition-colors whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>View Online Menu</span>
              </button>

              <a
                href={RESTAURANT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] border border-[#171614]/20 text-[#171614] text-sm font-medium rounded-md hover:bg-[#F2F0EB] transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#57534E]">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-medium text-[#171614] hover:text-[#1E3A2F] hover:underline underline-offset-4 tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{RESTAURANT_INFO.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="text-[#CFC9BC]">
                /
              </span>
              <span className="tabular-nums">Listed hours: {RESTAURANT_INFO.dailyHours}</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden bg-[#E9E5DC]">
              <SafeImage
                src={RESTAURANT_INFO.heroImage}
                alt={RESTAURANT_INFO.heroImageAlt}
                fallbackTitle="The Food Story — Hotel KSR Grand"
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column unboxed hairline summary bar */}
        <div className="mt-10 sm:mt-14 pt-7 pb-7 border-y border-[#E4E0D8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8">
          <div>
            <p className="text-xs font-medium text-[#57534E] mb-1">Kitchen</p>
            <p className="text-sm sm:text-[15px] font-medium text-[#171614]">
              Indian · Tandoori · Chinese · Continental
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#57534E] mb-1">Daily Hours</p>
            <p className="text-sm sm:text-[15px] font-medium text-[#171614] tabular-nums">
              {RESTAURANT_INFO.dailyHours}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#57534E] mb-1">Listed Phone</p>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="text-sm sm:text-[15px] font-medium text-[#171614] hover:text-[#1E3A2F] hover:underline underline-offset-4 tabular-nums"
            >
              {RESTAURANT_INFO.phoneDisplay}
            </a>
          </div>
          <div>
            <p className="text-xs font-medium text-[#57534E] mb-1">Location</p>
            <p className="text-sm sm:text-[15px] font-medium text-[#171614]">
              Hotel KSR Grand, Lucknow Road
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
