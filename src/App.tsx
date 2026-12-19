import { useEffect, useState } from 'react';
import {
  INITIAL_APPOINTMENTS,
  INITIAL_ORDERS,
  INITIAL_STOCK,
  JournalArticle,
  Lang,
  Product,
  StaffAppointment,
  StaffOrder,
  ViewMode,
} from './data/catalog';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ShopPage } from './components/ShopPage';
import { StaffPage } from './components/StaffPage';
import { Footer } from './components/Footer';
import {
  ArticleModal,
  BagDrawer,
  BagItem,
  ProductModal,
  WhatsAppModal,
} from './components/Overlays';

const STORAGE_KEY = 'iclasse_bag_v1';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [view, setView] = useState<ViewMode>('home');

  // Shopping bag persisted in localStorage
  const [bag, setBag] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BagItem[]) : [];
    } catch {
      return [];
    }
  });

  // Live synced staff data
  const [orders, setOrders] = useState<StaffOrder[]>(INITIAL_ORDERS);
  const [appointments, setAppointments] = useState<StaffAppointment[]>(INITIAL_APPOINTMENTS);
  const [stock, setStock] = useState(INITIAL_STOCK);

  // Overlays
  const [bagOpen, setBagOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);
  const [waState, setWaState] = useState<{ open: boolean; subject: string; size?: string }>({
    open: false,
    subject: '',
  });
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // ignore storage errors
    }
  }, [bag]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2800);
  };

  const handleNavigateView = (nextView: ViewMode, hash?: string) => {
    setView(nextView);
    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToBag = (product: Product, size: string) => {
    setBag((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
      if (idx >= 0) {
        return prev.map((item, i) => (i === idx ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { product, size, qty: 1 }];
    });
    setBagOpen(true);
    showToast(
      lang === 'ar'
        ? `تمت إضافة ${product.name.ar} إلى الحقيبة`
        : `Added ${product.name.en} to bag`,
    );
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const handleRemoveBagItem = (productId: string, size: string) => {
    setBag((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size)));
  };

  const handlePlaceOrder = (info: {
    fulfillment: 'delivery' | 'pickup';
    area: string;
    name: string;
    phone: string;
    payment: 'card' | 'store';
    total: number;
  }) => {
    const nextNum = 1043 + (orders.length - INITIAL_ORDERS.length);
    const id = `#${nextNum}`;
    const summary = bag.map((i) => `${i.product.name.en} × ${i.qty}`).join(', ');
    const newOrder: StaffOrder = {
      id,
      item: summary || 'Boutique order',
      meta: `${info.name} · ${info.phone}`,
      fulfillment:
        info.fulfillment === 'delivery'
          ? `Delivery to ${info.area}`
          : 'Pickup at the boutique',
      paid: `${info.payment === 'card' ? 'Paid by card' : 'Pay in store'} · ${info.total.toLocaleString()} JOD`,
      status: 'To pack',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setBag([]);
    return id;
  };

  const handleCreateBooking = (booking: {
    service: string;
    day: string;
    time: string;
    name: string;
    phone: string;
  }) => {
    setAppointments((prev) => [
      {
        id: `apt-${Date.now()}`,
        time: booking.time,
        client: booking.name,
        service: booking.service,
        status: 'Confirmed',
        sizes: booking.phone,
        note: `Booked online for ${booking.day}`,
      },
      ...prev,
    ]);
  };

  const cycleOrderStatus = (id: string) => {
    const seq: StaffOrder['status'][] = ['To pack', 'Ready for pickup', 'Fitting booked', 'Dispatched'];
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, status: seq[(seq.indexOf(o.status) + 1) % seq.length] } : o,
      ),
    );
  };

  const cycleAppointmentStatus = (id: string) => {
    const seq: StaffAppointment['status'][] = ['Confirmed', 'Arrived', 'Done'];
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: seq[(seq.indexOf(a.status) + 1) % seq.length] } : a,
      ),
    );
  };

  const adjustStock = (index: number, delta: number) => {
    setStock((prev) =>
      prev.map((item, i) => (i === index ? { ...item, qty: Math.max(0, item.qty + delta) } : item)),
    );
  };

  const bagCount = bag.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f3f3f1]">
      <Header
        lang={lang}
        view={view}
        bagCount={bagCount}
        onNavigateView={handleNavigateView}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        onOpenBag={() => setBagOpen(true)}
      />

      {view === 'home' ? (
        <HomePage
          lang={lang}
          onNavigateView={handleNavigateView}
          onSelectProduct={setSelectedProduct}
          onOpenWhatsApp={(subject, size) => setWaState({ open: true, subject, size })}
          onOpenArticle={setSelectedArticle}
          onCreateBooking={handleCreateBooking}
        />
      ) : null}

      {view === 'shop' ? (
        <ShopPage
          lang={lang}
          onSelectProduct={setSelectedProduct}
          onBackHome={() => handleNavigateView('home')}
        />
      ) : null}

      {view === 'staff' ? (
        <StaffPage
          lang={lang}
          orders={orders}
          appointments={appointments}
          stock={stock}
          onCycleOrderStatus={cycleOrderStatus}
          onCycleAppointmentStatus={cycleAppointmentStatus}
          onAdjustStock={adjustStock}
          onSendReminder={(subject) => setWaState({ open: true, subject })}
          onBackHome={() => handleNavigateView('home')}
        />
      ) : null}

      <Footer
        lang={lang}
        onNavigateView={handleNavigateView}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
      />

      <ProductModal
        product={selectedProduct}
        lang={lang}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onAskWhatsApp={(subject, size) => setWaState({ open: true, subject, size })}
      />

      <BagDrawer
        open={bagOpen}
        lang={lang}
        items={bag}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveBagItem}
        onPlaceOrder={handlePlaceOrder}
      />

      <WhatsAppModal
        open={waState.open}
        lang={lang}
        subject={waState.subject}
        initialSize={waState.size}
        onClose={() => setWaState((s) => ({ ...s, open: false }))}
      />

      <ArticleModal
        article={selectedArticle}
        lang={lang}
        onClose={() => setSelectedArticle(null)}
      />

      {toast ? (
        <div
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/25 bg-[#121212]/95 px-5 py-2.5 text-xs text-[#f3f3f1] shadow-xl backdrop-blur-md"
          role="status"
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}
