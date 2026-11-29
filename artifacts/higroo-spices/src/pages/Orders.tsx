import { motion, type Variants } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { Package, CheckCircle, Truck, Clock, ShoppingBag, Tag } from "lucide-react";
import { useLocation } from "wouter";

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const STATUS_CONFIG = {
  confirmed: { label: "Order Confirmed", icon: CheckCircle, color: "text-secondary" },
  processing: { label: "Processing", icon: Clock, color: "text-amber-400" },
  shipped: { label: "Shipped", icon: Truck, color: "text-blue-400" },
  delivered: { label: "Delivered", icon: Package, color: "text-green-400" },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Orders() {
  const { orders } = useCart();
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="pt-40 pb-16 border-b border-border">
        <div className="container px-6 max-w-3xl mx-auto text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-secondary font-sans uppercase tracking-[0.3em] text-sm mb-6">
            Account
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-serif text-4xl md:text-5xl mb-6">
            Order History
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-muted-foreground">
            A record of all your HIGROO SPICES purchases.
          </motion.p>
        </div>
      </section>

      <section className="py-20 flex-1">
        <div className="container px-6 mx-auto max-w-4xl">
          {orders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-32 text-center"
            >
              <ShoppingBag className="w-16 h-16 text-muted-foreground/20 mb-6" />
              <h2 className="font-serif text-2xl mb-4">No orders yet</h2>
              <p className="text-muted-foreground mb-8 max-w-sm">
                Your order history will appear here once you've placed your first order.
              </p>
              <button
                onClick={() => navigate("/retail")}
                className="px-10 py-4 bg-secondary text-background uppercase tracking-widest text-sm font-medium hover:bg-secondary/90 transition-colors"
              >
                Shop Now
              </button>
            </motion.div>
          ) : (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              className="space-y-6"
            >
              {orders.map((order) => {
                const statusCfg = STATUS_CONFIG[order.status];
                const StatusIcon = statusCfg.icon;
                return (
                  <motion.div key={order.id} variants={fadeInUp} className="border border-border bg-card">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5 border-b border-border">
                      <div>
                        <p className="font-serif text-lg">{order.id}</p>
                        <p className="text-muted-foreground text-sm mt-1">
                          {new Date(order.date).toLocaleDateString("en-IN", {
                            year: "numeric", month: "long", day: "numeric",
                            hour: "2-digit", minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusIcon className={`w-4 h-4 ${statusCfg.color}`} />
                        <span className={`text-sm uppercase tracking-widest ${statusCfg.color}`}>
                          {statusCfg.label}
                        </span>
                      </div>
                    </div>

                    <div className="px-6 py-5 space-y-4">
                      <div className="space-y-3">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex items-center gap-4">
                            <img src={item.image} alt={item.name} className="w-14 h-14 object-cover flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium leading-snug">{item.name}</p>
                              <p className="text-muted-foreground text-xs mt-0.5">
                                Qty: {item.quantity} &times; {fmt(item.price)} / {item.unit}
                              </p>
                            </div>
                            <span className="text-secondary text-sm font-medium">
                              {fmt(item.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Discount row if coupon was applied */}
                      {order.discount > 0 && (
                        <div className="border-t border-border pt-3 space-y-1.5">
                          <div className="flex justify-between text-sm text-muted-foreground">
                            <span>Subtotal</span>
                            <span>{fmt(order.subtotal)}</span>
                          </div>
                          <div className="flex justify-between text-sm text-green-400">
                            <span className="flex items-center gap-1">
                              <Tag className="w-3 h-3" />
                              {order.coupon?.code ?? "Discount"}
                            </span>
                            <span>−{fmt(order.discount)}</span>
                          </div>
                        </div>
                      )}

                      <div className="border-t border-border pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="text-sm text-muted-foreground">
                          <span>Ordered by </span>
                          <span className="text-foreground">{order.customerName}</span>
                          <span> &bull; </span>
                          <span>{order.customerEmail}</span>
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-muted-foreground text-sm">Total:</span>
                          {order.discount > 0 && (
                            <span className="text-muted-foreground line-through text-sm">{fmt(order.subtotal)}</span>
                          )}
                          <span className="font-serif text-lg text-secondary">{fmt(order.total)}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
