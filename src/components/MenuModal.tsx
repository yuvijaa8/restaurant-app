import {useEffect, useMemo, useState} from 'react';
import {Phone, Search, X} from 'lucide-react';
import {RESTAURANT_INFO, type CuisineCategory} from '../data/restaurant';
import {FULL_MENU_PAGES, type MenuSubsection} from '../data/fullMenu';

export type MenuFilterId = 'all' | 'page-1' | 'page-2' | 'page-3' | CuisineCategory['id'];

interface MenuModalProps {
  isOpen: boolean;
  initialCategory?: MenuFilterId;
  onClose: () => void;
}

const PAGE_TABS: {id: 'all' | 'page-1' | 'page-2' | 'page-3'; label: string}[] = [
  {id: 'all', label: 'All Pages (3)'},
  {id: 'page-1', label: 'Page 1 · Non-Veg'},
  {id: 'page-2', label: 'Page 2 · Veg & Mains'},
  {id: 'page-3', label: 'Page 3 · Bites & Drinks'},
];

const INITIAL_QUERY_BY_CATEGORY: Partial<Record<CuisineCategory['id'], string>> = {
  indian: '',
  tandoori: 'Tikka',
  chinese: '',
  continental: '',
};

const INITIAL_PAGE_BY_CATEGORY: Record<MenuFilterId, 'all' | 'page-1' | 'page-2' | 'page-3'> = {
  all: 'all',
  'page-1': 'page-1',
  'page-2': 'page-2',
  'page-3': 'page-3',
  indian: 'page-2',
  tandoori: 'page-2',
  chinese: 'page-3',
  continental: 'page-2',
};

function DietarySquare({kind}: {kind: MenuSubsection['dietary']}) {
  if (kind === 'mixed') return null;
  const isVeg = kind === 'veg';
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center w-3.5 h-3.5 border rounded-[2px] shrink-0 ${
        isVeg ? 'border-[#1E6B3B]' : 'border-[#8B2E24]'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${isVeg ? 'bg-[#1E6B3B]' : 'bg-[#8B2E24]'}`}
        aria-hidden="true"
      />
    </span>
  );
}

export function MenuModal({isOpen, initialCategory = 'all', onClose}: MenuModalProps) {
  const [activePage, setActivePage] = useState<'all' | 'page-1' | 'page-2' | 'page-3'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      setActivePage(INITIAL_PAGE_BY_CATEGORY[initialCategory] ?? 'all');
      setSearchQuery(
        initialCategory in INITIAL_QUERY_BY_CATEGORY
          ? (INITIAL_QUERY_BY_CATEGORY[initialCategory as CuisineCategory['id']] ?? '')
          : '',
      );
    }
  }, [isOpen, initialCategory]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const filteredPages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const basePages =
      activePage === 'all'
        ? FULL_MENU_PAGES
        : FULL_MENU_PAGES.filter((page) => page.id === activePage);

    if (!query) return basePages;

    return basePages
      .map((page) => ({
        ...page,
        sections: page.sections
          .map((section) => {
            const sectionMatches = section.title.toLowerCase().includes(query);
            const items = sectionMatches
              ? section.items
              : section.items.filter((item) => item.name.toLowerCase().includes(query));
            return {...section, items};
          })
          .filter((section) => section.items.length > 0),
      }))
      .filter((page) => page.sections.length > 0);
  }, [activePage, searchQuery]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="in-page-menu-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close menu viewer"
        onClick={onClose}
        className="absolute inset-0 bg-[#171614]/55 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Modal sheet */}
      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col bg-[#FAF9F6] border border-[#E4E0D8] rounded-xl shadow-2xl overflow-hidden">
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-4 sm:py-5 border-b border-[#E4E0D8]">
          <div>
            <p className="text-xs font-medium text-[#8C6D3F] mb-1">
              {RESTAURANT_INFO.venue} · Printed Menu (Captured Mar 2023)
            </p>
            <h2
              id="in-page-menu-title"
              className="font-display text-2xl sm:text-[26px] leading-tight font-normal text-[#171614]"
            >
              {RESTAURANT_INFO.name} Menu
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#57534E] hover:text-[#171614] hover:bg-[#F2F0EB] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Page tabs + quick dish search */}
        <div className="px-5 sm:px-7 py-3 bg-[#F2F0EB] border-b border-[#E4E0D8] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="overflow-x-auto">
            <div
              role="tablist"
              aria-label="Menu pages"
              className="inline-flex items-center gap-1"
            >
              {PAGE_TABS.map((tab) => {
                const isActive = activePage === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePage(tab.id)}
                    className={`px-3 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#FAF9F6] text-[#171614] shadow-sm'
                        : 'text-[#57534E] hover:text-[#171614]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative w-full md:w-56 shrink-0">
            <Search
              className="w-4 h-4 text-[#57534E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes..."
              aria-label="Search menu dishes"
              className="w-full min-h-[40px] pl-9 pr-3 py-1.5 text-sm bg-[#FAF9F6] border border-[#D6D1C6] rounded-md text-[#171614] placeholder:text-[#8A8479] focus:border-[#1E3A2F]"
            />
          </div>
        </div>

        {/* Scrollable menu pages */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-10">
          <p className="text-xs leading-[1.6] text-[#57534E] pb-4 border-b border-[#E4E0D8]">
            Prices shown are transcribed from the restaurant&apos;s uploaded Google Maps menu
            photos (captured Mar 2023). Confirm current rates and availability by phone before
            ordering. Items marked &ldquo;handwritten price&rdquo; or &ldquo;confirm rate&rdquo;
            reflect marks on the photographed pages.
          </p>

          {filteredPages.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-xl text-[#171614] mb-1">No matching dishes found</p>
              <p className="text-sm text-[#57534E] mb-4">
                Try searching a different dish name or switch to All Pages.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActivePage('all');
                }}
                className="px-4 py-2 min-h-[40px] text-sm font-medium border border-[#171614]/20 rounded-md text-[#171614] hover:bg-[#F2F0EB] transition-colors cursor-pointer"
              >
                Reset menu filter
              </button>
            </div>
          ) : (
            filteredPages.map((page) => (
              <div key={page.id} className="space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#171614]/20 pb-3">
                  <div>
                    <p className="text-xs font-medium text-[#8C6D3F] mb-0.5">{page.pageLabel}</p>
                    <h3 className="font-display text-2xl sm:text-[26px] font-normal text-[#171614]">
                      {page.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#57534E]">{page.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                  {page.sections.map((section) => (
                    <section key={section.id} className="min-w-0">
                      <div className="flex items-end justify-between gap-3 pb-2 border-b border-[#E4E0D8]">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <DietarySquare kind={section.dietary} />
                            <h4 className="font-display text-lg font-medium text-[#171614] leading-snug">
                              {section.title}
                            </h4>
                          </div>
                          {section.subtitle && (
                            <p className="text-[11px] text-[#57534E] mt-0.5">{section.subtitle}</p>
                          )}
                        </div>

                        {section.hasHalfFull ? (
                          <div className="flex items-center gap-3 text-[11px] font-medium text-[#57534E] shrink-0 tabular-nums">
                            <span className="w-12 text-right">Half</span>
                            <span className="w-12 text-right">Full</span>
                          </div>
                        ) : (
                          <span className="text-[11px] font-medium text-[#57534E] shrink-0">
                            Price
                          </span>
                        )}
                      </div>

                      <ul className="divide-y divide-[#E4E0D8]/70">
                        {section.items.map((item) => (
                          <li
                            key={item.name}
                            className="py-2 flex items-baseline justify-between gap-3 text-sm"
                          >
                            <div className="min-w-0">
                              <span className="text-[#171614]">{item.name}</span>
                              {item.note && (
                                <span className="ml-1.5 text-[11px] text-[#8C6D3F]">
                                  ({item.note})
                                </span>
                              )}
                            </div>

                            {section.hasHalfFull ? (
                              <div className="flex items-baseline gap-3 shrink-0 tabular-nums font-medium text-[#171614]">
                                <span className="w-12 text-right text-[#57534E]">
                                  {item.halfPrice !== undefined ? `₹${item.halfPrice}` : '—'}
                                </span>
                                <span className="w-12 text-right">
                                  {item.fullPrice !== undefined ? `₹${item.fullPrice}` : '—'}
                                </span>
                              </div>
                            ) : (
                              <span className="shrink-0 tabular-nums font-medium text-[#171614]">
                                ₹{item.price}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 sm:px-7 py-4 bg-[#F2F0EB] border-t border-[#E4E0D8]">
          <p className="text-xs text-[#57534E] tabular-nums">
            Open daily: {RESTAURANT_INFO.dailyHours}
          </p>
          <div className="flex items-center gap-3">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] bg-[#1E3A2F] text-[#FAF9F6] text-sm font-medium rounded-md hover:bg-[#152B22] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">Call {RESTAURANT_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center px-4 py-2.5 min-h-[40px] border border-[#171614]/20 bg-[#FAF9F6] text-[#171614] text-sm font-medium rounded-md hover:bg-[#EAE7DF] transition-colors whitespace-nowrap cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
