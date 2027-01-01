import {useEffect, useMemo, useState} from 'react';
import {MessageCircle, Minus, Plus, ShoppingBag, Trash2, X} from 'lucide-react';
import {FULL_MENU_PAGES, type MenuItem} from '../data/fullMenu';
import {RESTAURANT_INFO} from '../data/restaurant';

interface OrderOption extends MenuItem {
  id: string;
  label: string;
  section: string;
}

interface CartLine {
  id: string;
  name: string;
  section: string;
  quantity: number;
  servingSize?: 'half' | 'full';
  unitPrice?: number;
}

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ORDER_OPTIONS: OrderOption[] = FULL_MENU_PAGES.flatMap((page) =>
  page.sections.flatMap((section) =>
    section.items.map((item, index) => ({
      ...item,
      id: `${page.id}-${section.id}-${index}`,
      label: `${item.name} · ${page.shortLabel}`,
      section: section.title,
    })),
  ),
);

function formatPrice(price?: number) {
  return price === undefined ? 'Confirm rate' : `₹${price}`;
}

function clampQuantity(value: number) {
  return Math.min(10, Math.max(1, Number.isFinite(value) ? value : 1));
}

export function OrderModal({isOpen, onClose}: OrderModalProps) {
  const [selectedId, setSelectedId] = useState(ORDER_OPTIONS[0]?.id ?? '');
  const [servingSize, setServingSize] = useState<'half' | 'full'>('full');
  const [quantity, setQuantity] = useState('1');
  const [orderType, setOrderType] = useState<'takeaway' | 'dine-in'>('takeaway');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [cartItems, setCartItems] = useState<CartLine[]>([]);
  const [cartNotice, setCartNotice] = useState('');
  const [error, setError] = useState('');

  const selectedItem = useMemo(
    () => ORDER_OPTIONS.find((item) => item.id === selectedId) ?? ORDER_OPTIONS[0],
    [selectedId],
  );

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const hasHalfFull =
    selectedItem?.halfPrice !== undefined && selectedItem.fullPrice !== undefined;
  const selectedUnitPrice = selectedItem
    ? hasHalfFull
      ? servingSize === 'half'
        ? selectedItem.halfPrice
        : selectedItem.fullPrice
      : selectedItem.price ?? selectedItem.fullPrice ?? selectedItem.halfPrice
    : undefined;
  const selectedQuantity = clampQuantity(Number(quantity));
  const cartTotal = cartItems.every((item) => item.unitPrice !== undefined)
    ? cartItems.reduce((sum, item) => sum + (item.unitPrice ?? 0) * item.quantity, 0)
    : undefined;

  if (!isOpen || !selectedItem) return null;

  const handleAddToCart = () => {
    const lineId = `${selectedItem.id}-${hasHalfFull ? servingSize : 'standard'}`;
    const newLine: CartLine = {
      id: lineId,
      name: selectedItem.name,
      section: selectedItem.section,
      quantity: selectedQuantity,
      servingSize: hasHalfFull ? servingSize : undefined,
      unitPrice: selectedUnitPrice,
    };

    setCartItems((current) => {
      const existing = current.find((item) => item.id === lineId);
      if (!existing) return [...current, newLine];
      return current.map((item) =>
        item.id === lineId
          ? {...item, quantity: clampQuantity(item.quantity + selectedQuantity)}
          : item,
      );
    });
    setQuantity('1');
    setError('');
    setCartNotice(`${selectedItem.name} added to cart.`);
  };

  const updateCartQuantity = (lineId: string, delta: number) => {
    setCartItems((current) =>
      current
        .map((item) =>
          item.id === lineId ? {...item, quantity: item.quantity + delta} : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (lineId: string) => {
    setCartItems((current) => current.filter((item) => item.id !== lineId));
  };

  const handleSendOrder = () => {
    const trimmedName = customerName.trim();
    const trimmedPhone = customerPhone.trim();
    if (cartItems.length === 0) {
      setError('Add at least one item to your cart first.');
      return;
    }
    if (!trimmedName || !trimmedPhone) {
      setError('Please enter your name and phone number so the restaurant can confirm your request.');
      return;
    }

    setError('');
    const itemLines = cartItems.map((item) => {
      const size = item.servingSize ? ` (${item.servingSize})` : '';
      const amount = item.unitPrice === undefined ? 'confirm rate' : `₹${item.unitPrice * item.quantity}`;
      return `- ${item.name}${size} × ${item.quantity} — ${amount}`;
    });
    const priceLine =
      cartTotal === undefined ? 'Please confirm the current prices.' : `Estimated total: ₹${cartTotal}.`;
    const message = [
      `Hello ${RESTAURANT_INFO.fullName}, I'd like to place an order request.`,
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Order type: ${orderType}`,
      'Items:',
      ...itemLines,
      priceLine,
      notes.trim() ? `Notes: ${notes.trim()}` : '',
      'Please confirm availability and the final price.',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `${RESTAURANT_INFO.whatsappHref}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#171614]/55 p-0 sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-xl max-h-[94vh] overflow-y-auto bg-[#FAF9F6] rounded-t-2xl sm:rounded-xl shadow-2xl border border-[#E4E0D8]">
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 border-b border-[#E4E0D8]">
          <div>
            <p className="text-xs font-medium text-[#8C6D3F] mb-1">Order request</p>
            <h2 id="order-modal-title" className="font-display text-2xl text-[#171614]">
              Order through WhatsApp
            </h2>
            <p className="text-sm leading-[1.5] text-[#57534E] mt-1">
              Add one or more items to your cart. The restaurant will confirm availability and the final price.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order request"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#57534E] hover:bg-[#F2F0EB] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 sm:px-7 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="sm:col-span-2 block text-xs font-medium text-[#171614]">
              Choose an item
              <select
                value={selectedId}
                onChange={(event) => setSelectedId(event.target.value)}
                className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6D1C6] rounded-md font-normal focus:border-[#1E3A2F]"
              >
                {ORDER_OPTIONS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label} —{' '}
                    {item.price !== undefined
                      ? formatPrice(item.price)
                      : item.fullPrice !== undefined
                        ? `${formatPrice(item.halfPrice)} / ${formatPrice(item.fullPrice)}`
                        : 'Confirm rate'}
                  </option>
                ))}
              </select>
            </label>

            {hasHalfFull && (
              <label className="block text-xs font-medium text-[#171614]">
                Portion
                <select
                  value={servingSize}
                  onChange={(event) => setServingSize(event.target.value as 'half' | 'full')}
                  className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6D1C6] rounded-md font-normal focus:border-[#1E3A2F]"
                >
                  <option value="half">Half — {formatPrice(selectedItem.halfPrice)}</option>
                  <option value="full">Full — {formatPrice(selectedItem.fullPrice)}</option>
                </select>
              </label>
            )}

            <label className="block text-xs font-medium text-[#171614]">
              Quantity
              <input
                type="number"
                min={1}
                max={10}
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
                className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6D1C6] rounded-md font-normal tabular-nums focus:border-[#1E3A2F]"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] border border-[#1E3A2F] bg-[#E8EFEA] text-[#1E3A2F] text-sm font-medium rounded-md hover:bg-[#DCE9E0] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Add selected item to cart</span>
          </button>

          {cartNotice && (
            <p role="status" aria-live="polite" className="mt-3 text-sm font-medium text-[#1E3A2F]">
              {cartNotice}
            </p>
          )}

          <section className="mt-6 border-t border-[#E4E0D8] pt-5" aria-labelledby="cart-title">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h3 id="cart-title" className="font-display text-xl text-[#171614]">
                Your cart
              </h3>
              <span className="text-xs text-[#57534E]">
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)} item(s)
              </span>
            </div>

            {cartItems.length === 0 ? (
              <p className="text-sm text-[#57534E] bg-[#F2F0EB] rounded-md px-4 py-3">
                Your cart is empty. Choose a menu item above and select “Add selected item to cart.”
              </p>
            ) : (
              <ul className="space-y-3">
                {cartItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 bg-[#F2F0EB] rounded-md px-3.5 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#171614] truncate">{item.name}</p>
                      <p className="text-xs text-[#57534E]">
                        {item.servingSize ? `${item.servingSize} · ` : ''}
                        {item.unitPrice === undefined ? 'Confirm rate' : `₹${item.unitPrice} each`}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, -1)}
                        aria-label={`Decrease ${item.name}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-[#D6D1C6] bg-[#FAF9F6] text-[#171614] hover:bg-white cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-5 text-center text-sm tabular-nums">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, 1)}
                        aria-label={`Increase ${item.name}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-[#D6D1C6] bg-[#FAF9F6] text-[#171614] hover:bg-white cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#8B2E24] hover:bg-[#F9EAE7] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            <label className="block text-xs font-medium text-[#171614]">
              Order type
              <select
                value={orderType}
                onChange={(event) => setOrderType(event.target.value as 'takeaway' | 'dine-in')}
                className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6D1C6] rounded-md font-normal focus:border-[#1E3A2F]"
              >
                <option value="takeaway">Takeaway</option>
                <option value="dine-in">Dine-in</option>
              </select>
            </label>

            <label className="block text-xs font-medium text-[#171614]">
              Your name
              <input
                type="text"
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                placeholder="e.g. Rajesh Verma"
                className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6D1C6] rounded-md font-normal placeholder:text-[#8A8479] focus:border-[#1E3A2F]"
              />
            </label>

            <label className="block text-xs font-medium text-[#171614]">
              Phone number
              <input
                type="tel"
                value={customerPhone}
                onChange={(event) => setCustomerPhone(event.target.value)}
                placeholder="e.g. 98765 43210"
                className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6D1C6] rounded-md font-normal placeholder:text-[#8A8479] focus:border-[#1E3A2F]"
              />
            </label>

            <label className="sm:col-span-2 block text-xs font-medium text-[#171614]">
              Notes (optional)
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={3}
                placeholder="Special requests or preferred pickup time"
                className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#D6D1C6] rounded-md font-normal placeholder:text-[#8A8479] focus:border-[#1E3A2F] resize-y"
              />
            </label>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#E4E0D8] pt-4">
            <div>
              <p className="text-xs text-[#57534E]">Estimated total</p>
              <p className="font-display text-2xl text-[#171614]">
                {cartTotal === undefined ? (cartItems.length ? 'Confirm rate' : '₹0') : `₹${cartTotal}`}
              </p>
            </div>
            <p className="text-xs text-[#57534E] text-right max-w-[22ch]">Prices and availability are confirmed by the restaurant.</p>
          </div>

          {error && (
            <p role="alert" className="mt-4 text-sm font-medium text-[#8B2E24]">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={handleSendOrder}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] bg-[#1E3A2F] text-[#FAF9F6] text-sm font-medium rounded-md hover:bg-[#152B22] transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Send cart on WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}
