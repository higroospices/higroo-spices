import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLocation } from "wouter";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";

export function CartDrawer() {
  const { items, cartOpen, setCartOpen, removeItem, updateQuantity, totalPrice, totalItems, placeOrder } = useCart();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [form, setForm] = useState({ name: "", email: "" });
  const [submitting, setSubmitting] = useState(false);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitting(true);
    setTimeout(() => {
      const order = placeOrder(form.name.trim(), form.email.trim());
      setSubmitting(false);
      setCheckoutMode(false);
      setForm({ name: "", email: "" });
      setCartOpen(false);
      toast({
        title: "Order Confirmed",
        description: `Order ${order.id} has been placed. Thank you, ${order.customerName}!`,
      });
    }, 800);
  };

  return (
    <Sheet open={cartOpen} onOpenChange={(open) => { setCartOpen(open); if (!open) setCheckoutMode(false); }}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md flex flex-col p-0 bg-card border-l border-border"
      >
        <SheetHeader className="px-6 pt-6 pb-4 border-b border-border">
          <div className="flex items-center justify-between">
            <SheetTitle className="font-serif text-xl tracking-wider flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-secondary" />
              {checkoutMode ? "Checkout" : `Your Cart ${totalItems > 0 ? `(${totalItems})` : ""}`}
            </SheetTitle>
            <button
              onClick={() => setCartOpen(false)}
              className="p-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </SheetHeader>

        {!checkoutMode ? (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <AnimatePresence>
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-64 text-center"
                  >
                    <ShoppingBag className="w-12 h-12 text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground font-sans text-sm tracking-wide">Your cart is empty</p>
                    <button
                      onClick={() => { setCartOpen(false); navigate("/retail"); }}
                      className="mt-4 text-secondary text-sm uppercase tracking-widest hover:underline"
                    >
                      Browse Products
                    </button>
                  </motion.div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex gap-4 p-4 border border-border bg-background"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-serif text-sm leading-snug mb-1">{item.name}</p>
                          <p className="text-secondary text-xs tracking-wider mb-3">
                            ${item.price.toFixed(2)} / {item.unit}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center border border-border">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="px-2 py-1 hover:bg-border transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-3 py-1 text-sm font-mono">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="px-2 py-1 hover:bg-border transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-medium text-secondary">
                                ${(item.price * item.quantity).toFixed(2)}
                              </span>
                              <button
                                onClick={() => removeItem(item.id)}
                                className="text-muted-foreground hover:text-destructive transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </div>

            {items.length > 0 && (
              <div className="px-6 py-4 border-t border-border space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm uppercase tracking-widest">Total</span>
                  <span className="font-serif text-xl text-secondary">${totalPrice.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => setCheckoutMode(true)}
                  className="w-full py-4 bg-secondary text-background uppercase tracking-widest text-sm font-medium hover:bg-secondary/90 transition-colors"
                >
                  Proceed to Checkout
                </button>
                <button
                  onClick={() => { setCartOpen(false); navigate("/orders"); }}
                  className="w-full py-3 border border-border text-muted-foreground uppercase tracking-widest text-xs hover:border-secondary hover:text-secondary transition-colors"
                >
                  View Order History
                </button>
              </div>
            )}
          </>
        ) : (
          <form onSubmit={handlePlaceOrder} className="flex flex-col flex-1">
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              <div className="border border-border p-4 bg-background space-y-2">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.name} x{item.quantity}</span>
                    <span className="text-secondary">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="border-t border-border pt-2 flex justify-between font-medium">
                  <span>Total</span>
                  <span className="text-secondary">${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm uppercase tracking-widest text-muted-foreground">Your Details</p>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-muted-foreground">Full Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full bg-background border border-border p-3 text-sm focus:outline-none focus:border-secondary transition-colors text-foreground"
                    placeholder="Your full name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-muted-foreground">Email Address</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full bg-background border border-border p-3 text-sm focus:outline-none focus:border-secondary transition-colors text-foreground"
                    placeholder="your@email.com"
                  />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  After placing your order, our team will contact you within 24 hours with payment and delivery details.
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-border space-y-3">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-secondary text-background uppercase tracking-widest text-sm font-medium hover:bg-secondary/90 transition-colors disabled:opacity-60"
              >
                {submitting ? "Placing Order..." : "Place Order"}
              </button>
              <button
                type="button"
                onClick={() => setCheckoutMode(false)}
                className="w-full py-3 text-muted-foreground text-xs uppercase tracking-widest hover:text-foreground transition-colors"
              >
                Back to Cart
              </button>
            </div>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
}
