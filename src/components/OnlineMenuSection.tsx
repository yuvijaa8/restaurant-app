import {BookOpen, Copy, Check, MessageCircle} from 'lucide-react';
import {useState} from 'react';
import {CONFIRMATION_ITEMS, RESTAURANT_INFO} from '../data/restaurant';
import {SafeImage} from './SafeImage';

interface OnlineMenuSectionProps {
  onCopy: (text: string, label: string) => void;
  onOpenMenu: () => void;
  onOpenOrder: () => void;
}

export function OnlineMenuSection({onCopy, onOpenMenu, onOpenOrder}: OnlineMenuSectionProps) {
  const [phoneCopied, setPhoneCopied] = useState(false);

  const handleCopyPhone = () => {
    onCopy(RESTAURANT_INFO.phoneDisplay, 'Phone number copied');
    setPhoneCopied(true);
    window.setTimeout(() => setPhoneCopied(false), 2000);
  };

  return (
    <section
      id="online-menu"
      className="bg-[#F2F0EB] border-y border-[#E4E0D8] py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#8C6D3F] mb-2">Online Menu</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.15] font-normal text-[#171614] mb-4">
                Browse the menu overview right on this page.
              </h2>
              <p className="text-[15px] sm:text-base leading-[1.65] text-[#57534E] mb-7">
                All three printed menu pages (Non-Veg, Veg &amp; Main Course, and Beverages &amp;
                Quick Bites) are organized inside the in-page menu with their ₹ prices. For the
                latest daily specials or takeaway confirmation, call the restaurant desk directly.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-8">
                <button
                  type="button"
                  onClick={onOpenMenu}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#1E3A2F] text-[#FAF9F6] text-sm font-medium rounded-md hover:bg-[#152B22] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Open Menu Here</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenOrder}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] border border-[#1E3A2F] bg-[#FAF9F6] text-[#1E3A2F] text-sm font-medium rounded-md hover:bg-[#E8EFEA] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Order via WhatsApp</span>
                </button>

                <a
                  href="#cuisines"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] border border-[#171614]/20 bg-[#FAF9F6] text-[#171614] text-sm font-medium rounded-md hover:bg-[#EAE7DF] transition-colors whitespace-nowrap"
                >
                  <span>Browse Cuisines</span>
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#DCD7CC]">
              <p className="text-xs font-medium text-[#57534E] mb-1.5">
                Quick phone reference (listed)
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="font-display text-2xl text-[#171614] hover:text-[#1E3A2F] transition-colors tabular-nums"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A2F] hover:underline underline-offset-4 cursor-pointer min-h-[40px]"
                >
                  {phoneCopied ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copy number</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-[#57534E] mt-2 tabular-nums">
                Hotel KSR Grand booking desk (alternate listing):{' '}
                <a
                  href={RESTAURANT_INFO.hotelDeskHref}
                  className="text-[#171614] hover:underline underline-offset-2"
                >
                  {RESTAURANT_INFO.hotelDeskDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="relative flex-1 min-h-[260px] sm:min-h-[340px] rounded-xl overflow-hidden bg-[#E2DDD2]">
              <SafeImage
                src={RESTAURANT_INFO.interiorImage}
                alt={RESTAURANT_INFO.interiorImageAlt}
                fallbackTitle="Dining Room — Hotel KSR Grand"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Quiet hairline pre-publish verification table */}
            <div className="pt-2">
              <p className="text-xs font-medium text-[#57534E] mb-3">
                Details to confirm with the restaurant before publishing
              </p>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-t border-[#DCD7CC] pt-4">
                {CONFIRMATION_ITEMS.map((item) => (
                  <div key={item.label} className="pb-4 border-b border-[#DCD7CC]/80">
                    <dt className="text-xs font-medium text-[#57534E]">{item.label}</dt>
                    <dd className="text-sm font-medium text-[#171614] mt-0.5 tabular-nums">
                      {item.currentValue}
                    </dd>
                    <dd className="text-xs leading-[1.5] text-[#57534E] mt-1">{item.note}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
