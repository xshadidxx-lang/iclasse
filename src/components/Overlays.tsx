import { useEffect, useState } from 'react';
import { Check, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { AMMAN_AREAS, JournalArticle, Lang, Product } from '../data/catalog';
import { ClothVisual } from './ClothVisual';

export interface BagItem {
  product: Product;
  size: string;
  qty: number;
}

/* ---------- Product Detail Modal ---------- */
interface ProductModalProps {
  product: Product | null;
  lang: Lang;
  onClose: () => void;
  onAddToBag: (product: Product, size: string) => void;
  onAskWhatsApp: (subject: string, size: string) => void;
}

export function ProductModal({
  product,
  lang,
  onClose,
  onAddToBag,
  onAskWhatsApp,
}: ProductModalProps) {
  const [size, setSize] = useState('');
  const isAr = lang === 'ar';

  useEffect(() => {
    if (product) setSize(product.defaultSize);
  }, [product]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-white/15 bg-[#101010] md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute end-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0a0a0a]/80 text-[#f3f3f1] hover:border-white cursor-pointer"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <ClothVisual
          image={product.image}
          swatchClass={product.swatchClass}
          alt={product.name[lang]}
          className="aspect-[4/5] w-full md:h-full"
          label={product.image ? undefined : product.house}
        />

        <div className="flex flex-col justify-between gap-6 p-7 md:p-9">
          <div>
            <p className="text-xs text-[#8d8d8d]">
              {product.category === 'mtm'
                ? isAr
                  ? 'تفصيل حسب المقاس'
                  : 'Made to measure'
                : isAr
                  ? 'جاهز للارتداء'
                  : 'Ready to wear'}
              {' · '}
              <span className="font-serif-display text-[#c9c9c7]">{product.house}</span>
            </p>
            <h2 className="font-serif-display mt-2 text-3xl leading-tight text-[#f3f3f1]">
              {product.name[lang]}
            </h2>
            <p className="tabular-nums mt-3 text-lg text-[#f3f3f1]">
              {product.pricePrefix ? `${product.pricePrefix[lang]} ` : ''}
              {product.price.toLocaleString()} JOD
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#c9c9c7]">
              {product.description[lang]}
            </p>
            <p className="mt-3 text-xs text-[#8d8d8d]">{product.fabric[lang]}</p>

            {/* Size picker */}
            <div className="mt-6">
              <p className="mb-2.5 text-xs tracking-[0.14em] text-[#8d8d8d]">
                {isAr ? 'المقاس الأوروبي' : 'EU size'}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`tabular-nums rounded-full border px-3.5 py-2 text-xs transition-colors cursor-pointer ${
                      size === s
                        ? 'border-[#f3f3f1] bg-[#f3f3f1] font-medium text-[#0a0a0a]'
                        : 'border-white/20 text-[#c9c9c7] hover:border-white/50 hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {product.category === 'mtm' ? (
                <p className="mt-3 text-xs text-[#8d8d8d]">
                  {isAr
                    ? 'تؤخذ قياساتك داخل البوتيك. بعد الدفع نتصل بك لتحديد أول جلسة قياس.'
                    : 'Your measurements are taken at the boutique. After payment we call you to book your first fitting.'}
                </p>
              ) : null}
            </div>
          </div>

          <div className="space-y-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, size);
                onClose();
              }}
              className="w-full rounded-full bg-[#f3f3f1] py-3.5 text-sm font-medium text-[#0a0a0a] transition-colors hover:bg-white cursor-pointer"
            >
              {isAr ? 'أضف إلى الحقيبة' : 'Add to bag'}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onAskWhatsApp(`${product.house} · ${product.name[lang]}`, size);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/25 py-3 text-sm text-[#f3f3f1] transition-colors hover:border-white hover:bg-white/10 cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              <span>{isAr ? 'اسأل عبر واتساب' : 'Ask on WhatsApp'}</span>
            </button>
            <p className="pt-1 text-center text-[0.72rem] text-[#8d8d8d]">
              {product.leadTime[lang]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Shopping Bag & Checkout Drawer ---------- */
interface BagDrawerProps {
  open: boolean;
  lang: Lang;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemove: (productId: string, size: string) => void;
  onPlaceOrder: (order: {
    fulfillment: 'delivery' | 'pickup';
    area: string;
    name: string;
    phone: string;
    payment: 'card' | 'store';
    total: number;
  }) => string;
}

export function BagDrawer({
  open,
  lang,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onPlaceOrder,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'done'>('bag');
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState(AMMAN_AREAS[1]);
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState<'card' | 'store'>('card');
  const [err, setErr] = useState('');
  const [orderId, setOrderId] = useState('');

  const isAr = lang === 'ar';
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const deliveryFee = fulfillment === 'delivery' && items.length > 0 ? 3 : 0;
  const total = subtotal + deliveryFee;

  useEffect(() => {
    if (!open && step === 'done') setStep('bag');
  }, [open, step]);

  if (!open) return null;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 6) {
      setErr(isAr ? 'يرجى إدخال الاسم ورقم الهاتف.' : 'Please enter your name and phone number.');
      return;
    }
    setErr('');
    const id = onPlaceOrder({
      fulfillment,
      area,
      name: name.trim(),
      phone: phone.trim(),
      payment,
      total,
    });
    setOrderId(id);
    setStep('done');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-s border-white/15 bg-[#0e0e0e] text-[#f3f3f1]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/12 px-6 py-5">
          <h2 className="font-serif-display text-2xl">
            {step === 'bag'
              ? isAr
                ? 'حقيبتك'
                : 'Your bag'
              : step === 'checkout'
                ? isAr
                  ? 'إتمام الطلب'
                  : 'Checkout'
                : isAr
                  ? 'تم استلام الطلب'
                  : 'Order received'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#f3f3f1] hover:border-white cursor-pointer"
            aria-label="Close bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'bag' ? (
            items.length === 0 ? (
              <p className="py-12 text-center text-sm text-[#8d8d8d]">
                {isAr ? 'حقيبتك فارغة.' : 'Your bag is empty.'}
              </p>
            ) : (
              <ul className="divide-y divide-white/10">
                {items.map((item) => (
                  <li key={`${item.product.id}-${item.size}`} className="flex gap-4 py-5">
                    <ClothVisual
                      image={item.product.image}
                      swatchClass={item.product.swatchClass}
                      alt={item.product.name[lang]}
                      className="h-24 w-20 shrink-0"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <p className="text-xs text-[#8d8d8d]">
                          {item.product.house} · {item.size}
                        </p>
                        <p className="mt-0.5 text-sm leading-snug text-[#f3f3f1]">
                          {item.product.name[lang]}
                        </p>
                        <p className="tabular-nums mt-1 text-xs text-[#c9c9c7]">
                          {(item.product.price * item.qty).toLocaleString()} JOD
                        </p>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-[#c9c9c7] hover:text-white cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="tabular-nums w-5 text-center text-xs">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-[#c9c9c7] hover:text-white cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(item.product.id, item.size)}
                          className="text-[#8d8d8d] hover:text-white cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )
          ) : null}

          {step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-5">
              <div>
                <p className="mb-2 text-xs text-[#8d8d8d]">
                  {isAr ? 'طريقة الاستلام' : 'How would you like your order?'}
                </p>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFulfillment('delivery');
                      setPayment('card');
                    }}
                    className={`border p-3.5 text-start text-xs cursor-pointer ${
                      fulfillment === 'delivery'
                        ? 'border-[#f3f3f1] bg-[#f3f3f1] text-[#0a0a0a]'
                        : 'border-white/20 text-[#c9c9c7]'
                    }`}
                  >
                    <p className="font-medium">
                      {isAr ? 'التوصيل داخل عمّان' : 'Delivery across Amman'}
                    </p>
                    <p className="mt-0.5 opacity-75">
                      {isAr ? 'خلال يومي عمل · 3 JOD' : 'Within two working days · 3 JOD'}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`border p-3.5 text-start text-xs cursor-pointer ${
                      fulfillment === 'pickup'
                        ? 'border-[#f3f3f1] bg-[#f3f3f1] text-[#0a0a0a]'
                        : 'border-white/20 text-[#c9c9c7]'
                    }`}
                  >
                    <p className="font-medium">
                      {isAr ? 'الاستلام من البوتيك' : 'Collect from the boutique'}
                    </p>
                    <p className="mt-0.5 opacity-75">
                      {isAr ? 'البركة مول، الطابق الثاني · مجاناً' : 'Al Baraka Mall, 2nd floor · free'}
                    </p>
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isAr ? 'الاسم الكامل' : 'Name'}
                  className="h-11 w-full border border-white/20 bg-[#0a0a0a] px-3.5 text-sm text-[#f3f3f1] placeholder:text-[#6f6f6f] focus:border-white focus:outline-none"
                />
                <input
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+962 79 ..."
                  className="h-11 w-full border border-white/20 bg-[#0a0a0a] px-3.5 text-sm text-[#f3f3f1] placeholder:text-[#6f6f6f] focus:border-white focus:outline-none"
                />
                {fulfillment === 'delivery' ? (
                  <>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="h-11 w-full border border-white/20 bg-[#0a0a0a] px-3.5 text-sm text-[#f3f3f1] focus:border-white focus:outline-none"
                    >
                      {AMMAN_AREAS.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={isAr ? 'العنوان التفصيلي' : 'Street & building'}
                      className="h-11 w-full border border-white/20 bg-[#0a0a0a] px-3.5 text-sm text-[#f3f3f1] placeholder:text-[#6f6f6f] focus:border-white focus:outline-none"
                    />
                  </>
                ) : null}
              </div>

              <div>
                <p className="mb-2 text-xs text-[#8d8d8d]">{isAr ? 'الدفع' : 'Payment'}</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPayment('card')}
                    className={`border p-3 text-start text-xs cursor-pointer ${
                      payment === 'card'
                        ? 'border-[#f3f3f1] bg-[#f3f3f1] text-[#0a0a0a]'
                        : 'border-white/20 text-[#c9c9c7]'
                    }`}
                  >
                    <p className="font-medium">{isAr ? 'بطاقة' : 'Card'}</p>
                    <p className="mt-0.5 text-[0.7rem] opacity-75">Visa · Mastercard</p>
                  </button>
                  <button
                    type="button"
                    disabled={fulfillment === 'delivery'}
                    onClick={() => setPayment('store')}
                    className={`border p-3 text-start text-xs ${
                      fulfillment === 'delivery'
                        ? 'cursor-not-allowed border-white/10 text-[#666]'
                        : payment === 'store'
                          ? 'cursor-pointer border-[#f3f3f1] bg-[#f3f3f1] text-[#0a0a0a]'
                          : 'cursor-pointer border-white/20 text-[#c9c9c7]'
                    }`}
                  >
                    <p className="font-medium">{isAr ? 'عند الاستلام' : 'Pay in store'}</p>
                    <p className="mt-0.5 text-[0.7rem] opacity-75">
                      {isAr ? 'للاستلام فقط' : 'Pickup only'}
                    </p>
                  </button>
                </div>
                <p className="mt-2.5 text-[0.72rem] leading-relaxed text-[#8d8d8d]">
                  {isAr
                    ? 'نسخة تجريبية: لا تُطلب بيانات البطاقة الفعلية ولا يُخصم أي مبلغ.'
                    : 'Demo checkout: no real card details are requested and no charge is made.'}
                </p>
              </div>

              {err ? (
                <p className="text-xs text-amber-300" role="alert">
                  {err}
                </p>
              ) : null}
            </form>
          ) : null}

          {step === 'done' ? (
            <div className="space-y-4 py-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30">
                <Check className="h-5 w-5 text-[#f3f3f1]" />
              </div>
              <p className="font-serif-display text-2xl">
                {isAr ? `الطلب ${orderId} مسجّل للعرض.` : `Order ${orderId} placed (demo).`}
              </p>
              <p className="text-sm leading-relaxed text-[#c9c9c7]">
                {isAr
                  ? 'تمت إضافة الطلب إلى واجهة الفريق مباشرة لتجربة تدفّق العمل الكامل دون أي عملية دفع حقيقية.'
                  : 'No real payment was made. The order has been sent straight to the Staff view so you can test the full boutique workflow.'}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 w-full rounded-full bg-[#f3f3f1] py-3 text-sm font-medium text-[#0a0a0a] cursor-pointer"
              >
                {isAr ? 'العودة للتسوق' : 'Back to the shop'}
              </button>
            </div>
          ) : null}
        </div>

        {/* Footer */}
        {step !== 'done' && items.length > 0 ? (
          <div className="space-y-4 border-t border-white/12 px-6 py-5">
            <div className="space-y-1.5 text-sm tabular-nums">
              <div className="flex justify-between text-[#c9c9c7]">
                <span>{isAr ? 'المجموع الفرعي' : 'Subtotal'}</span>
                <span>{subtotal.toLocaleString()} JOD</span>
              </div>
              {step === 'checkout' ? (
                <div className="flex justify-between text-[#c9c9c7]">
                  <span>{isAr ? 'التوصيل' : 'Delivery'}</span>
                  <span>{deliveryFee === 0 ? (isAr ? 'مجاني' : 'Free') : `${deliveryFee} JOD`}</span>
                </div>
              ) : null}
              <div className="flex justify-between border-t border-white/10 pt-2 font-medium text-[#f3f3f1]">
                <span>{isAr ? 'الإجمالي' : 'Total'}</span>
                <span>{(step === 'checkout' ? total : subtotal).toLocaleString()} JOD</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full rounded-full bg-[#f3f3f1] py-3.5 text-sm font-medium text-[#0a0a0a] transition-colors hover:bg-white cursor-pointer"
              >
                {isAr ? 'متابعة إتمام الطلب' : 'Checkout'}
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="rounded-full border border-white/25 px-5 py-3 text-sm text-[#f3f3f1] cursor-pointer"
                >
                  {isAr ? 'رجوع' : 'Back'}
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 rounded-full bg-[#f3f3f1] py-3 text-sm font-medium text-[#0a0a0a] transition-colors hover:bg-white cursor-pointer"
                >
                  {isAr ? 'تأكيد وإرسال الطلب' : 'Pay and place order'}
                </button>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* ---------- WhatsApp Enquiry Modal ---------- */
interface WhatsAppModalProps {
  open: boolean;
  lang: Lang;
  subject: string;
  initialSize?: string;
  onClose: () => void;
}

export function WhatsAppModal({ open, lang, subject, initialSize = 'EU 50', onClose }: WhatsAppModalProps) {
  const [size, setSize] = useState(initialSize);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const isAr = lang === 'ar';

  useEffect(() => {
    setSize(initialSize);
    setSent(false);
    setMessage(
      isAr
        ? `مرحباً iCLASSÈ، أود الاستفسار عن: ${subject}`
        : `Hello iCLASSÈ, I would like to ask about: ${subject}`,
    );
  }, [subject, initialSize, open, isAr]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md border border-white/15 bg-[#101010] p-7 text-[#f3f3f1]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-serif-display text-2xl">
            {isAr ? 'اسأل عبر واتساب' : 'Ask on WhatsApp'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#f3f3f1] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {sent ? (
          <div className="mt-6 space-y-4">
            <p className="text-sm text-[#c9c9c7]">
              {isAr
                ? 'تم تجهيز الرسالة بنجاح (نسخة تجريبية — لم يُرسل أي رسالة فعلية).'
                : 'Message preview prepared (demo mode — nothing was sent).'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-full bg-[#f3f3f1] py-3 text-sm font-medium text-[#0a0a0a] cursor-pointer"
            >
              {isAr ? 'حسناً' : 'Got it'}
            </button>
          </div>
        ) : (
          <form
            className="mt-5 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div>
              <label className="mb-1.5 block text-xs text-[#8d8d8d]">
                {isAr ? 'المقاس' : 'Size'}
              </label>
              <input
                type="text"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="h-11 w-full border border-white/20 bg-[#0a0a0a] px-3.5 text-sm text-[#f3f3f1] focus:border-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-[#8d8d8d]">
                {isAr ? 'رسالتك' : 'Your message'}
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full border border-white/20 bg-[#0a0a0a] p-3.5 text-sm text-[#f3f3f1] focus:border-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#f3f3f1] py-3 text-sm font-medium text-[#0a0a0a] hover:bg-white cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              <span>{isAr ? 'أرسل على واتساب' : 'Send on WhatsApp'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/* ---------- Journal Article Reader Modal ---------- */
interface ArticleModalProps {
  article: JournalArticle | null;
  lang: Lang;
  onClose: () => void;
}

export function ArticleModal({ article, lang, onClose }: ArticleModalProps) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-[#101010] text-[#f3f3f1]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute end-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0a0a0a]/80 text-[#f3f3f1] cursor-pointer"
          aria-label="Close article"
        >
          <X className="h-4 w-4" />
        </button>

        <ClothVisual
          image={article.image}
          swatchClass={article.swatchClass}
          alt={article.title[lang]}
          className="aspect-[16/9] w-full"
        />

        <div className="p-7 md:p-10">
          <p className="text-xs text-[#8d8d8d]">
            {article.tag[lang]} · {article.readTime}
          </p>
          <h2 className="font-serif-display mt-2 text-3xl leading-snug text-[#f3f3f1]">
            {article.title[lang]}
          </h2>
          <div className="mt-6 space-y-4 text-[0.98rem] leading-[1.8] text-[#c9c9c7]">
            {article.paragraphs[lang].map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
