import React, { useState, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ALL_ITEMS, formatINR } from './data/fruits.js';
import CinematicIntro from './components/CinematicIntro.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Categories from './components/Categories.jsx';
import ProductsSection from './components/ProductsSection.jsx';
import BestSellers from './components/BestSellers.jsx';
import DryFruitsSection from './components/DryFruitsSection.jsx';
import CombosSection from './components/CombosSection.jsx';
import SpecialOffers from './components/SpecialOffers.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import AboutUs from './components/AboutUs.jsx';
import Reviews from './components/Reviews.jsx';
import Newsletter from './components/Newsletter.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import WishlistDrawer from './components/WishlistDrawer.jsx';
import SearchModal from './components/SearchModal.jsx';
import AuthModal from './components/AuthModal.jsx';
import AboutModal from './components/AboutModal.jsx';
import QuickViewModal from './components/QuickViewModal.jsx';
import MobileDrawer from './components/MobileDrawer.jsx';

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('freshBasketReactCart') || '[]');
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('freshBasketReactWishlist') || '[]');
    } catch {
      return [];
    }
  });

  const [activeFilter, setActiveFilter] = useState('all');
  const [overlay, setOverlay] = useState(null); // 'cart' | 'wishlist' | 'search' | 'auth' | 'about' | 'mobile' | null
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [introDone, setIntroDone] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem('freshBasketReactCart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('freshBasketReactWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    document.body.style.overflow = overlay || quickViewProduct || !introDone ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [overlay, quickViewProduct, introDone]);

  useEffect(() => {
    if (!introDone) return;
    gsap.fromTo(
      '#navbar',
      { y: -24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', clearProps: 'transform' }
    );
  }, [introDone]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setShowBackTop(y > 420);

      const sections = document.querySelectorAll('main section[id]');
      let current = 'home';
      sections.forEach((sec) => {
        if (y >= sec.offsetTop - 130) current = sec.id;
      });
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOverlay(null);
        setQuickViewProduct(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll('main section');
    revealEls.forEach((el) => el.classList.add('section-animate'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showToast = useCallback((message, variant = 'green') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2700);
  }, []);

  const handleAddToCart = useCallback(
    (id, qty = 1, pack) => {
      const item = ALL_ITEMS.find((i) => i.id === id);
      if (!item) return;
      const cartKey = pack ? `${id}__${pack}` : id;
      setCart((prev) => {
        const exists = prev.find((c) => (c.cartKey || c.id) === cartKey);
        if (exists) {
          return prev.map((c) =>
            (c.cartKey || c.id) === cartKey ? { ...c, qty: c.qty + qty } : c
          );
        }
        return [...prev, { id, cartKey, pack, qty }];
      });
      const packLabel = pack ? ` (${pack})` : '';
      showToast(`🛒 Added ${qty > 1 ? `${qty}x ` : ''}${item.name}${packLabel} to your basket!`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((c) => ((c.cartKey || c.id) === cartKey ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  }, []);

  const handleRemoveFromCart = useCallback((cartKey) => {
    setCart((prev) => prev.filter((c) => (c.cartKey || c.id) !== cartKey));
  }, []);

  const handleToggleWishlist = useCallback(
    (id) => {
      const item = ALL_ITEMS.find((i) => i.id === id);
      if (!item) return;
      setWishlist((prev) => {
        if (prev.includes(id)) {
          showToast(`Removed ${item.name} from wishlist`, 'orange');
          return prev.filter((w) => w !== id);
        }
        showToast(`❤️ Saved ${item.name} to wishlist!`);
        return [...prev, id];
      });
    },
    [showToast]
  );

  const handleSelectCategory = useCallback((catId) => {
    setActiveFilter(catId);
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleCheckout = useCallback(
    (subtotal) => {
      setCart([]);
      setOverlay(null);
      showToast(`✅ Order placed for ${formatINR(subtotal)}! Thank you for shopping fresh!`);
    },
    [showToast]
  );

  const handleSubscribe = useCallback(
    (email) => {
      if (!email) {
        showToast('Please enter a valid email address.', 'orange');
        return;
      }
      showToast("🌿 You're subscribed! Check your inbox for 15% off.");
    },
    [showToast]
  );

  const handleContactMessage = useCallback(
    (name) => {
      if (!name) {
        showToast('Please fill in your name, email, and message.', 'orange');
        return;
      }
      showToast(`📩 Thanks ${name}! We received your message and will reply soon.`);
    },
    [showToast]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const showBackdrop = overlay === 'cart' || overlay === 'wishlist' || overlay === 'mobile';

  return (
    <>
      {!introDone && (
        <CinematicIntro onComplete={() => setIntroDone(true)} />
      )}

      <Navbar
        scrolled={scrolled}
        activeSection={activeSection}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenSearch={() => setOverlay('search')}
        onOpenWishlist={() => setOverlay('wishlist')}
        onOpenCart={() => setOverlay('cart')}
        onOpenAuth={() => setOverlay('auth')}
        onOpenMobile={() => setOverlay('mobile')}
      />

      <main>
        <Hero introDone={introDone} />
        <Categories onSelectCategory={handleSelectCategory} />
        <ProductsSection
          activeFilter={activeFilter}
          onChangeFilter={setActiveFilter}
          wishlist={wishlist}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
        />
        <BestSellers
          wishlist={wishlist}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
        />
        <DryFruitsSection
          wishlist={wishlist}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
        />
        <CombosSection
          wishlist={wishlist}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
        />
        <SpecialOffers onAddToCart={handleAddToCart} />
        <WhyChooseUs />
        <AboutUs onLearnMore={() => setOverlay('about')} />
        <Reviews />
        <Newsletter onSubscribe={handleSubscribe} />
        <ContactSection onSendMessage={handleContactMessage} />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onSubscribe={handleSubscribe}
      />

      <div
        className={`backdrop ${showBackdrop ? 'active' : ''}`}
        onClick={() => setOverlay(null)}
      />

      <MobileDrawer
        isOpen={overlay === 'mobile'}
        onClose={() => setOverlay(null)}
        onOpenAuth={() => setOverlay('auth')}
      />

      <CartDrawer
        isOpen={overlay === 'cart'}
        cart={cart}
        onClose={() => setOverlay(null)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

      <WishlistDrawer
        isOpen={overlay === 'wishlist'}
        wishlist={wishlist}
        onClose={() => setOverlay(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <SearchModal
        isOpen={overlay === 'search'}
        onClose={() => setOverlay(null)}
        onAddToCart={handleAddToCart}
      />

      <AuthModal
        isOpen={overlay === 'auth'}
        onClose={() => setOverlay(null)}
        onAuthSuccess={(msg) => showToast(msg)}
      />

      <AboutModal
        isOpen={overlay === 'about'}
        onClose={() => setOverlay(null)}
        onStartShopping={() => {
          setOverlay(null);
          document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <QuickViewModal
        product={quickViewProduct}
        isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <button
        className={`back-to-top ${showBackTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>

      <div className="toast-container" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.variant === 'orange' ? 'toast-orange' : ''}`}>
            {t.message}
          </div>
        ))}
      </div>
    </>
  );
}
