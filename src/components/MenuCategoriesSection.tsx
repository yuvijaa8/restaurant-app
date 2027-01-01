import {useState} from 'react';
import {BookOpen} from 'lucide-react';
import {CUISINE_CATEGORIES, RESTAURANT_INFO, type CuisineCategory} from '../data/restaurant';
import {SafeImage} from './SafeImage';
import type {MenuFilterId} from './MenuModal';

type FilterId = 'all' | CuisineCategory['id'];

const FILTER_OPTIONS: {id: FilterId; label: string}[] = [
  {id: 'all', label: 'All Cuisines'},
  {id: 'indian', label: 'Indian'},
  {id: 'tandoori', label: 'Tandoori'},
  {id: 'chinese', label: 'Chinese'},
  {id: 'continental', label: 'Continental'},
];

interface MenuCategoriesSectionProps {
  onOpenMenu: (category?: MenuFilterId) => void;
}

export function MenuCategoriesSection({onOpenMenu}: MenuCategoriesSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterId>('all');

  const visibleCategories =
    selectedFilter === 'all'
      ? CUISINE_CATEGORIES
      : CUISINE_CATEGORIES.filter((item) => item.id === selectedFilter);

  return (
    <section id="cuisines" className="py-14 sm:py-20 lg:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section header + interactive segmented filter control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#8C6D3F] mb-2">Menu Categories</p>
            <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.14] font-normal text-[#171614] mb-3">
              Four kitchens under one roof.
            </h2>
            <p className="text-[15px] sm:text-base leading-[1.6] text-[#57534E]">
              Explore the four core cuisine styles below, or open the full 3-page menu with printed
              ₹ prices right on this page. Confirm current rates directly with the restaurant before
              ordering.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter menu categories"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-[#F2F0EB] rounded-lg self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedFilter(option.id)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#FAF9F6] text-[#171614] shadow-sm'
                      : 'text-[#57534E] hover:text-[#171614]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial grid (2 columns for all, expanded feature layout for single category) */}
        <div
          className={
            visibleCategories.length === 1
              ? 'grid grid-cols-1 gap-8'
              : 'grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12'
          }
        >
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className={
                visibleCategories.length === 1
                  ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-t border-[#E4E0D8] pt-8'
                  : 'flex flex-col border-t border-[#E4E0D8] pt-6'
              }
            >
              <div
                className={
                  visibleCategories.length === 1
                    ? 'lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[340px] rounded-lg overflow-hidden bg-[#E9E5DC]'
                    : 'aspect-[4/3] rounded-lg overflow-hidden bg-[#E9E5DC] mb-5'
                }
              >
                <SafeImage
                  src={category.image}
                  alt={category.imageAlt}
                  fallbackTitle={`${category.name} — The Food Story`}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03]"
                />
              </div>

              <div
                className={
                  visibleCategories.length === 1
                    ? 'lg:col-span-6 flex flex-col justify-between py-1'
                    : 'flex flex-col flex-1'
                }
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-[#57534E] mb-2.5">
                    <span className="tabular-nums font-medium text-[#8C6D3F]">
                      {category.index}. {category.courseLabel}
                    </span>
                    <span>Prices on menu</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-[28px] leading-[1.2] font-normal text-[#171614] mb-1.5">
                    {category.name}
                  </h3>
                  <p className="text-sm font-medium text-[#57534E] mb-3">{category.subtitle}</p>
                  <p className="text-[15px] leading-[1.6] text-[#57534E] mb-5">
                    {category.description}
                  </p>

                  <ul className="space-y-2 border-t border-[#E4E0D8]/80 pt-4 mb-6">
                    {category.servingNotes.map((note) => (
                      <li key={note} className="text-sm text-[#171614] flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="text-[#8C6D3F] font-medium leading-[1.4]"
                        >
                          —
                        </span>
                        <span className="leading-[1.45]">{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                  <button
                    type="button"
                    onClick={() => onOpenMenu(category.id)}
                    className="inline-flex items-center gap-1.5 font-medium text-[#1E3A2F] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Open menu overview</span>
                  </button>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="font-medium text-[#57534E] hover:text-[#171614] hover:underline underline-offset-4"
                  >
                    Call for availability
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
