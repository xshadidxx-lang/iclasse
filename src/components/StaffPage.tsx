import { MessageCircle, Minus, Plus } from 'lucide-react';
import { Lang, StaffAppointment, StaffOrder } from '../data/catalog';

interface StaffPageProps {
  lang: Lang;
  orders: StaffOrder[];
  appointments: StaffAppointment[];
  stock: Array<{ label: string; qty: number }>;
  onCycleOrderStatus: (id: string) => void;
  onCycleAppointmentStatus: (id: string) => void;
  onAdjustStock: (index: number, delta: number) => void;
  onSendReminder: (subject: string) => void;
  onBackHome: () => void;
}

export function StaffPage({
  lang,
  orders,
  appointments,
  stock,
  onCycleOrderStatus,
  onCycleAppointmentStatus,
  onAdjustStock,
  onSendReminder,
  onBackHome,
}: StaffPageProps) {
  const isAr = lang === 'ar';

  return (
    <main className="min-h-screen bg-[#0a0a0a] pb-24 pt-28 text-[#f3f3f1]">
      <div className="mx-auto max-w-[82rem] px-5 md:px-10">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-6 text-xs tracking-[0.14em] text-[#8d8d8d] transition-colors hover:text-white cursor-pointer"
        >
          {isAr ? '→ العودة إلى الرئيسية' : '← Back to site'}
        </button>

        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
              {isAr ? 'واجهة الفريق · عرض توضيحي' : 'Staff · Example view'}
            </p>
            <h1 className="font-serif-display mt-2 text-[clamp(2.1rem,4vw,3.4rem)] leading-none">
              {isAr ? 'عمليات البوتيك اليومية' : 'Today at the boutique'}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-[#8d8d8d]">
              {isAr
                ? 'تصوّر لما يراه فريق المتجر يومياً. أي طلب أو حجز تجريبي يُضاف هنا مباشرة.'
                : 'A live view of what the boutique team sees each day. Any order or fitting booked in this session appears here immediately.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-8 tabular-nums">
            <div>
              <p className="font-serif-display chrome-text text-3xl leading-none">
                {appointments.length}
              </p>
              <p className="mt-1 text-xs text-[#8d8d8d]">{isAr ? 'مواعيد' : 'appointments'}</p>
            </div>
            <div>
              <p className="font-serif-display chrome-text text-3xl leading-none">
                {orders.length}
              </p>
              <p className="mt-1 text-xs text-[#8d8d8d]">{isAr ? 'طلبات أونلاين' : 'online orders'}</p>
            </div>
            <div>
              <p className="font-serif-display chrome-text text-3xl leading-none">3</p>
              <p className="mt-1 text-xs text-[#8d8d8d]">
                {isAr ? 'استفسارات معلّقة' : 'enquiries'}
              </p>
            </div>
          </div>
        </div>

        {/* Online Orders */}
        <section className="mt-12">
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-baseline">
            <h2 className="font-serif-display text-2xl text-[#f3f3f1]">
              {isAr ? 'الطلبات الإلكترونية' : 'Online orders'}
            </h2>
            <p className="text-xs text-[#8d8d8d]">
              {isAr
                ? 'مخزون واحد للمتجر والموقع. اضغط على الحالة لتحديثها.'
                : 'One stock across store and website. Click a status to advance it.'}
            </p>
          </div>

          <div className="mt-5 divide-y divide-white/10 border-y border-white/12">
            {orders.map((order) => (
              <div
                key={order.id}
                className="grid grid-cols-1 gap-3 py-5 md:grid-cols-[5.5rem_1.5fr_1fr_1fr_auto] md:items-center md:gap-4"
              >
                <span className="tabular-nums text-sm font-medium text-[#f3f3f1]">{order.id}</span>
                <div>
                  <p className="text-sm text-[#f3f3f1]">{order.item}</p>
                  <p className="text-xs text-[#8d8d8d]">{order.meta}</p>
                </div>
                <p className="text-xs text-[#c9c9c7]">{order.fulfillment}</p>
                <p className="tabular-nums text-xs text-[#c9c9c7]">{order.paid}</p>
                <button
                  type="button"
                  onClick={() => onCycleOrderStatus(order.id)}
                  className="self-start rounded-full border border-white/25 px-3.5 py-1.5 text-xs text-[#f3f3f1] transition-colors hover:bg-[#f3f3f1] hover:text-[#0a0a0a] md:self-auto cursor-pointer whitespace-nowrap"
                >
                  {order.status}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Live Stock */}
        <section className="mt-12">
          <h2 className="font-serif-display text-2xl text-[#f3f3f1]">
            {isAr ? 'المخزون الحالي' : 'Stock now'}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stock.map((s, idx) => (
              <div
                key={s.label}
                className="flex items-center justify-between border border-white/12 bg-[#121212] px-5 py-4"
              >
                <div>
                  <p className="text-sm text-[#f3f3f1]">{s.label}</p>
                  <p className="tabular-nums mt-0.5 text-xs text-[#8d8d8d]">
                    {s.qty} {isAr ? 'متوفر' : 'in stock'}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onAdjustStock(idx, -1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-[#c9c9c7] hover:border-white hover:text-white cursor-pointer"
                    aria-label="Decrease stock"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onAdjustStock(idx, 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-[#c9c9c7] hover:border-white hover:text-white cursor-pointer"
                    aria-label="Increase stock"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Today's Appointments */}
        <section className="mt-12">
          <h2 className="font-serif-display text-2xl text-[#f3f3f1]">
            {isAr ? 'مواعيد اليوم' : "Today's appointments"}
          </h2>
          <div className="mt-5 divide-y divide-white/10 border-y border-white/12">
            {appointments.map((apt) => (
              <div
                key={apt.id}
                className="grid grid-cols-1 gap-4 py-5 lg:grid-cols-[4.5rem_11rem_1fr_auto] lg:items-center"
              >
                <span className="tabular-nums text-sm font-medium text-[#f3f3f1]">{apt.time}</span>
                <div>
                  <p className="text-sm font-medium text-[#f3f3f1]">{apt.client}</p>
                  <p className="text-xs text-[#8d8d8d]">{apt.service}</p>
                </div>
                <div className="space-y-1">
                  <p className="tabular-nums text-xs text-[#c9c9c7]">{apt.sizes}</p>
                  <p className="text-xs text-[#8d8d8d]">{apt.note}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onCycleAppointmentStatus(apt.id)}
                    className="rounded-full border border-white/25 px-3.5 py-1.5 text-xs text-[#f3f3f1] transition-colors hover:bg-[#f3f3f1] hover:text-[#0a0a0a] cursor-pointer whitespace-nowrap"
                  >
                    {apt.status}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSendReminder(
                        `Reminder for ${apt.client} (${apt.time} · ${apt.service})`,
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-[#c9c9c7] transition-colors hover:border-white/50 hover:text-white cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{isAr ? 'تذكير' : 'Send reminder'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
