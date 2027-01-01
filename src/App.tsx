import {useState, useCallback, useRef} from 'react';
import {Check} from 'lucide-react';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {MenuCategoriesSection} from './components/MenuCategoriesSection';
import {OnlineMenuSection} from './components/OnlineMenuSection';
import {LocationSection} from './components/LocationSection';
import {Footer} from './components/Footer';
import {MenuModal, type MenuFilterId} from './components/MenuModal';
import {OrderModal} from './components/OrderModal';

export default function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);
  const [menuInitialCategory, setMenuInitialCategory] = useState<MenuFilterId>('all');
  const timerRef = useRef<number | null>(null);

  const handleOpenMenu = useCallback((category: MenuFilterId = 'all') => {
    setMenuInitialCategory(category);
    setMenuOpen(true);
  }, []);

  const handleCopy = useCallback(async (text: string, label: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setToastMessage(label);
    } catch {
      setToastMessage('Copy unavailable — please select text manually');
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      timerRef.current = null;
    }, 2600);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#171614]">
      <Header />
      <main className="flex-1">
        <HeroSection onOpenMenu={() => handleOpenMenu('all')} />
        <MenuCategoriesSection onOpenMenu={handleOpenMenu} />
        <OnlineMenuSection
          onCopy={handleCopy}
          onOpenMenu={() => handleOpenMenu('all')}
          onOpenOrder={() => setOrderOpen(true)}
        />
        <LocationSection onCopy={handleCopy} />
      </main>
      <Footer onOpenMenu={() => handleOpenMenu('all')} />

      <MenuModal
        isOpen={menuOpen}
        initialCategory={menuInitialCategory}
        onClose={() => setMenuOpen(false)}
      />

      <OrderModal isOpen={orderOpen} onClose={() => setOrderOpen(false)} />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-4 py-2.5 bg-[#171614] text-[#FAF9F6] text-sm font-medium rounded-md shadow-lg whitespace-nowrap"
        >
          <Check className="w-4 h-4 text-[#8FBFA6] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
