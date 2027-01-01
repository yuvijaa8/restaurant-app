import {useState, type FormEvent} from 'react';
import {Navigation, Phone, Copy, Check, MapPin, Clock, MessageCircle} from 'lucide-react';
import {RESTAURANT_INFO, WEEKLY_HOURS} from '../data/restaurant';

interface LocationSectionProps {
  onCopy: (text: string, label: string) => void;
}

const TIME_SLOTS = [
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '4:00 PM',
  '6:00 PM',
  '7:30 PM',
  '8:30 PM',
  '9:30 PM',
];

export function LocationSection({onCopy}: LocationSectionProps) {
  const [addressCopied, setAddressCopied] = useState(false);

  // Visit Planner form state (builds a real copyable inquiry note for calling/messaging)
  const [guestName, setGuestName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [partySize, setPartySize] = useState('4');
  const [preferredTime, setPreferredTime] = useState('7:30 PM');
  const [cuisineNote, setCuisineNote] = useState('Indian & Tandoori');
  const [formError, setFormError] = useState('');
  const [preparedNote, setPreparedNote] = useState<string | null>(null);

  const handleCopyAddress = () => {
    onCopy(RESTAURANT_INFO.fullAddress, 'Address copied');
    setAddressCopied(true);
    window.setTimeout(() => setAddressCopied(false), 2000);
  };

  const handlePrepareInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = guestName.trim();
    if (!trimmedName) {
      setFormError('Please enter your name so the restaurant knows who to expect.');
      return;
    }
    const numericSize = Number(partySize);
    if (!Number.isFinite(numericSize) || numericSize < 1 || numericSize > 40) {
      setFormError('Please choose a party size between 1 and 40 guests.');
      return;
    }
    const trimmedMobile = mobileNumber.trim();
    if (!trimmedMobile) {
      setFormError('Please enter your mobile number so the restaurant can contact you.');
      return;
    }
    setFormError('');
    const note = `Hello The Food Story (Hotel KSR Grand, Sandila), I'm ${trimmedName}. My mobile number is ${trimmedMobile}. I'd like to check table availability for ${numericSize} ${
      numericSize === 1 ? 'guest' : 'guests'
    } around ${preferredTime}. We're interested in ${cuisineNote}. Could you confirm seating and today's menu?`;
    setPreparedNote(note);
  };

  return (
    <section id="location" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Address, Hours & Working Actions */}
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-medium text-[#8C6D3F] mb-2">
              Location & Hours
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.14] font-normal text-[#171614] mb-4">
              Find us at Hotel KSR Grand, Sandila.
            </h2>
            <p className="text-[15px] sm:text-base leading-[1.6] text-[#57534E] max-w-[52ch] mb-8">
              Conveniently positioned on Lucknow Road for family dinners, highway stops, and small
              gatherings. Confirm holiday hours by phone if visiting late in the evening.
            </p>

            {/* Address block */}
            <div className="border-t border-[#E4E0D8] py-6 flex items-start gap-4">
              <MapPin
                className="w-5 h-5 text-[#1E3A2F] shrink-0 mt-0.5 stroke-[1.75]"
                aria-hidden="true"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-[#57534E] mb-1">Address</p>
                <p className="text-base font-medium text-[#171614] leading-[1.5]">
                  {RESTAURANT_INFO.venue}, {RESTAURANT_INFO.street}
                </p>
                <p className="text-[15px] text-[#57534E] leading-[1.5]">
                  {RESTAURANT_INFO.cityLine}
                </p>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A2F] hover:underline underline-offset-4 cursor-pointer min-h-[40px]"
                >
                  {addressCopied ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Address copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copy full address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Hours table */}
            <div className="border-t border-[#E4E0D8] py-6 flex items-start gap-4">
              <Clock
                className="w-5 h-5 text-[#1E3A2F] shrink-0 mt-0.5 stroke-[1.75]"
                aria-hidden="true"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-[#57534E] mb-3">
                  Listed Daily Hours (Confirm Before Visit)
                </p>
                <dl className="divide-y divide-[#E4E0D8]/70">
                  {WEEKLY_HOURS.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-center justify-between gap-4 py-2.5 text-sm"
                    >
                      <dt className="text-[#171614] font-medium">{row.days}</dt>
                      <dd className="text-[#57534E] tabular-nums">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Primary action buttons */}
            <div className="border-t border-[#E4E0D8] pt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-[#1E3A2F] text-[#FAF9F6] text-sm font-medium rounded-md hover:bg-[#152B22] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Call {RESTAURANT_INFO.phoneDisplay}</span>
              </a>

              <a
                href={RESTAURANT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] border border-[#1E3A2F] text-[#1E3A2F] text-sm font-medium rounded-md hover:bg-[#E8EFEA] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp us</span>
              </a>

              <a
                href={RESTAURANT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] border border-[#171614]/20 text-[#171614] text-sm font-medium rounded-md hover:bg-[#F2F0EB] transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          {/* Right Column: Practical Table Inquiry Helper */}
          <div
            id="visit-planner"
            className="lg:col-span-6 bg-[#F2F0EB] rounded-xl p-6 sm:p-8 border border-[#E4E0D8] scroll-mt-24"
          >
            <p className="text-xs sm:text-sm font-medium text-[#8C6D3F] mb-2">Visit Planner</p>
            <h3 className="font-display text-2xl sm:text-[26px] leading-[1.2] font-normal text-[#171614] mb-2">
              Prepare a quick table inquiry
            </h3>
            <p className="text-sm leading-[1.6] text-[#57534E] mb-6">
              Draft your party details below to copy into a message or keep handy while calling the
              restaurant desk. No data is sent or stored online.
            </p>

            <form onSubmit={handlePrepareInquiry} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="guest-name"
                  className="block text-xs font-medium text-[#171614] mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="e.g. Rajesh Verma"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6D1C6] rounded-md text-[#171614] placeholder:text-[#8A8479] focus:border-[#1E3A2F]"
                />
              </div>

              <div>
                <label
                  htmlFor="mobile-number"
                  className="block text-xs font-medium text-[#171614] mb-1.5"
                >
                  Mobile number
                </label>
                <input
                  id="mobile-number"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={mobileNumber}
                  onChange={(e) => {
                    setMobileNumber(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder="e.g. 98765 43210"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6D1C6] rounded-md text-[#171614] placeholder:text-[#8A8479] focus:border-[#1E3A2F]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="party-size"
                    className="block text-xs font-medium text-[#171614] mb-1.5"
                  >
                    Party size
                  </label>
                  <input
                    id="party-size"
                    type="number"
                    min={1}
                    max={40}
                    value={partySize}
                    onChange={(e) => {
                      setPartySize(e.target.value);
                      if (formError) setFormError('');
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6D1C6] rounded-md text-[#171614] tabular-nums focus:border-[#1E3A2F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="preferred-time"
                    className="block text-xs font-medium text-[#171614] mb-1.5"
                  >
                    Preferred time
                  </label>
                  <select
                    id="preferred-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6D1C6] rounded-md text-[#171614] tabular-nums focus:border-[#1E3A2F]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="cuisine-note"
                  className="block text-xs font-medium text-[#171614] mb-1.5"
                >
                  Menu interest
                </label>
                <select
                  id="cuisine-note"
                  value={cuisineNote}
                  onChange={(e) => setCuisineNote(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6D1C6] rounded-md text-[#171614] focus:border-[#1E3A2F]"
                >
                  <option value="Indian & Tandoori">Indian &amp; Tandoori</option>
                  <option value="Chinese & Starters">Chinese &amp; Starters</option>
                  <option value="Continental & Light Plates">Continental &amp; Light Plates</option>
                  <option value="Mixed Multi-Cuisine Table">Mixed Multi-Cuisine Table</option>
                </select>
              </div>

              {formError && (
                <p role="alert" className="text-sm font-medium text-[#8B2E24]">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center px-5 py-3 min-h-[44px] bg-[#1E3A2F] text-[#FAF9F6] text-sm font-medium rounded-md hover:bg-[#152B22] transition-colors cursor-pointer"
              >
                Draft Inquiry Note
              </button>
            </form>

            {preparedNote && (
              <div className="mt-6 pt-5 border-t border-[#DCD7CC]">
                <p className="text-xs font-medium text-[#57534E] mb-2">Ready-to-share note</p>
                <p className="text-sm leading-[1.6] text-[#171614] bg-[#FAF9F6] p-4 rounded-md border border-[#E4E0D8]">
                  {preparedNote}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onCopy(preparedNote, 'Inquiry note copied')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] border border-[#171614]/20 bg-[#FAF9F6] text-sm font-medium text-[#171614] rounded-md hover:bg-[#EAE7DF] transition-colors cursor-pointer"
                  >
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copy note</span>
                  </button>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A2F] hover:underline underline-offset-4 min-h-[40px]"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Call restaurant now</span>
                  </a>
                  <a
                    href={`${RESTAURANT_INFO.whatsappHref}?text=${encodeURIComponent(preparedNote)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A2F] hover:underline underline-offset-4 min-h-[40px]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
