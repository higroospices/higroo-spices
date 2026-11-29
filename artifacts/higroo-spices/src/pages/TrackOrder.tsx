import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Search, CheckCircle, Clock, Truck, Package, Tag, AlertCircle } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import type { Order } from "@/context/CartContext";

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const STEPS: { key: Order["status"]; label: string; sub: string; icon: typeof CheckCircle }[] = [
  { key: "confirmed",  label: "Order Confirmed",  sub: "We've received your order",          icon: CheckCircle },
  { key: "processing", label: "Processing",        sub: "Packing your spices fresh",          icon: Clock       },
  { key: "shipped",    label: "Shipped",            sub: "On its way from Kerala",             icon: Truck       },
  { key: "delivered",  label: "Delivered",          sub: "Enjoy your HIGROO spices!",          icon: Package     },
];

const STATUS_ORDER: Record<Order["status"], number> = {
  confirmed: 0, processing: 1, shipped: 2, delivered: 3,
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function TrackOrder() {
  const { orders } = useCart();
  const [input, setInput] = useState("");
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<Order | null>(null);

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    const q = input.trim().toUpperCase();
    if (!q) return;
    const found = orders.find((o) => o.id.toUpperCase() === q) ?? null;
    setResult(found);
    setSearched(true);
  };

  const currentStep = result ? STATUS_ORDER[result.status] : -1;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <section className="pt-40 pb-16 border-b border-border">
        <div className="container px-6 max-w-3xl mx-auto text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-secondary font-sans uppercase tracking-[0.3em] text-sm mb-6">
            Support
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-serif text-4xl md:text-5xl mb-6">
            Track Your Order
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-muted-foreground">
            Enter the order ID from your confirmation to see its current status.
          </motion.p>
        </div>
      </section>

      <section className="py-20 flex-1">
        <div className="container px-6 mx-auto max-w-2xl">

          {/* Search form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            onSubmit={handleSearch}
            className="flex gap-0 mb-14"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={input}
                onChange={(e) => { setInput(e.target.value.toUpperCase()); setSearched(false); }}
                placeholder="e.g. ORD-A1B2C3"
                className="w-full bg-card border border-border border-r-0 pl-12 pr-4 py-4 text-sm font-mono uppercase tracking-wider focus:outline-none focus:border-secondary transition-colors text-foreground placeholder:normal-case placeholder:font-sans placeholder:tracking-normal"
              />
            </div>
            <button
              type="submit"
              disabled={!input.trim()}
              className="px-10 py-4 bg-secondary text-background uppercase tracking-widest text-sm font-medium hover:bg-secondary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
            >
              Track
            </button>
          </motion.form>

          {/* Results */}
          <AnimatePresence mode="wait">
            {searched && !result && (
              <motion.div
                key="not-found"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20 text-center border border-border bg-card"
              >
                <AlertCircle className="w-12 h-12 text-muted-foreground/30 mb-4" />
                <h2 className="font-serif text-xl mb-2">Order not found</h2>
                <p className="text-muted-foreground text-sm max-w-sm">
                  We couldn't find an order with that ID. Double-check the ID from your WhatsApp confirmation or order history.
                </p>
              </motion.div>
            )}

            {result && (
              <motion.div
                key={result.id}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
              >
                {/* Order meta */}
                <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-10 pb-6 border-b border-border">
                  <div>
                    <p className="font-serif text-2xl mb-1">{result.id}</p>
                    <p className="text-muted-foreground text-sm">
                      {new Date(result.date).toLocaleDateString("en-IN", {
                        weekday: "long", year: "numeric", month: "long", day: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Customer</p>
                    <p className="text-sm font-medium">{result.customerName}</p>
                    <p className="text-xs text-muted-foreground">{result.customerEmail}</p>
                  </div>
                </motion.div>

                {/* Status timeline */}
                <motion.div variants={fadeInUp} className="mb-12">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-8">Order Status</p>
                  <div className="relative">
                    {/* Connecting line background */}
                    <div className="absolute top-6 left-6 right-6 h-px bg-border" style={{ zIndex: 0 }} />
                    {/* Active progress line */}
                    <motion.div
                      className="absolute top-6 left-6 h-px bg-secondary"
                      initial={{ width: 0 }}
                      animate={{ width: currentStep === 0 ? 0 : `calc(${(currentStep / 3) * 100}% - 0px)` }}
                      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                      style={{ zIndex: 1 }}
                    />

                    <div className="relative flex justify-between" style={{ zIndex: 2 }}>
                      {STEPS.map((step, idx) => {
                        const done = idx <= currentStep;
                        const active = idx === currentStep;
                        const Icon = step.icon;
                        return (
                          <div key={step.key} className="flex flex-col items-center" style={{ width: "25%" }}>
                            {/* Circle */}
                            <motion.div
                              initial={{ scale: 0.6, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ delay: 0.2 + idx * 0.15 }}
                              className={`w-12 h-12 rounded-full flex items-center justify-center border-2 mb-4 transition-all duration-300 ${
                                done
                                  ? "bg-secondary border-secondary text-background"
                                  : "bg-background border-border text-muted-foreground"
                              } ${active ? "shadow-lg shadow-secondary/30" : ""}`}
                            >
                              <Icon className="w-5 h-5" />
                            </motion.div>
                            {/* Label */}
                            <p className={`text-xs font-medium uppercase tracking-widest text-center mb-1 ${done ? "text-secondary" : "text-muted-foreground"}`}>
                              {step.label}
                            </p>
                            <p className="text-[10px] text-muted-foreground text-center leading-snug px-1 hidden sm:block">
                              {step.sub}
                            </p>
                            {active && (
                              <motion.span
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-2 text-[9px] uppercase tracking-widest bg-secondary/20 text-secondary px-2 py-0.5 rounded-full"
                              >
                                Current
                              </motion.span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>

                {/* Items */}
                <motion.div variants={fadeInUp} className="border border-border bg-card mb-4">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground px-6 py-4 border-b border-border">
                    Items Ordered
                  </p>
                  <div className="px-6 py-4 space-y-4">
                    {result.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-4">
                        <img src={item.image} alt={item.name} className="w-14 h-14 object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium leading-snug">{item.name}</p>
                          <p className="text-muted-foreground text-xs mt-0.5">Qty {item.quantity} × {fmt(item.price)}</p>
                        </div>
                        <span className="text-secondary text-sm font-medium">{fmt(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="px-6 py-4 border-t border-border space-y-2">
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Subtotal</span>
                      <span>{fmt(result.subtotal)}</span>
                    </div>
                    {result.discount > 0 && (
                      <div className="flex justify-between text-sm text-green-400">
                        <span className="flex items-center gap-1">
                          <Tag className="w-3 h-3" /> {result.coupon?.code}
                        </span>
                        <span>−{fmt(result.discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-baseline pt-2 border-t border-border">
                      <span className="text-xs uppercase tracking-widest text-muted-foreground">Total Paid</span>
                      <span className="font-serif text-xl text-secondary">{fmt(result.total)}</span>
                    </div>
                  </div>
                </motion.div>

                {/* WhatsApp help */}
                <motion.a
                  variants={fadeInUp}
                  href={`https://wa.me/919562286869?text=${encodeURIComponent(`Hi HIGROO SPICES! I need help with order ${result.id}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-white text-sm font-medium hover:bg-[#20bc5a] transition-colors"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.853L.057 23.571a.5.5 0 0 0 .612.612l5.718-1.471A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.944 9.944 0 0 1-5.065-1.381l-.363-.214-3.765.968.999-3.643-.234-.375A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                  </svg>
                  Need help with this order? Chat with us on WhatsApp
                </motion.a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Footer />
    </div>
  );
}
