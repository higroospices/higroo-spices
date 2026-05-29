import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  unit: string;
  quantity: number;
  image: string;
}

export interface Coupon {
  code: string;
  type: "percent" | "fixed";
  value: number;
  label: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  coupon: Coupon | null;
  status: "confirmed" | "processing" | "shipped" | "delivered";
  customerName: string;
  customerEmail: string;
}

const VALID_COUPONS: Record<string, Coupon> = {
  HIGROO10:    { code: "HIGROO10",    type: "percent", value: 10,   label: "10% off your order" },
  WELCOME5:    { code: "WELCOME5",    type: "fixed",   value: 500,  label: "₹500 off for new customers" },
  WHOLESALE15: { code: "WHOLESALE15", type: "percent", value: 15,   label: "15% off for trade partners" },
  SPICE20:     { code: "SPICE20",     type: "percent", value: 20,   label: "20% seasonal discount" },
  BULK50:      { code: "BULK50",      type: "fixed",   value: 4000, label: "₹4,000 off bulk orders" },
};

interface CartContextType {
  items: CartItem[];
  orders: Order[];
  cartOpen: boolean;
  appliedCoupon: Coupon | null;
  setCartOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  placeOrder: (customerName: string, customerEmail: string) => Order;
  totalItems: number;
  subtotal: number;
  discountAmount: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem("higroo-cart");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const stored = localStorage.getItem("higroo-orders");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  useEffect(() => {
    localStorage.setItem("higroo-cart", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem("higroo-orders", JSON.stringify(orders));
  }, [orders]);

  const addItem = useCallback((product: Omit<CartItem, "quantity">, qty: number = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
    setCartOpen(true);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity < 1) return;
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const applyCoupon = useCallback((code: string): { success: boolean; message: string } => {
    const upper = code.trim().toUpperCase();
    const coupon = VALID_COUPONS[upper];
    if (!coupon) {
      return { success: false, message: "Invalid coupon code. Please check and try again." };
    }
    setAppliedCoupon(coupon);
    return { success: true, message: coupon.label };
  }, []);

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
  }, []);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const discountAmount = appliedCoupon
    ? appliedCoupon.type === "percent"
      ? Math.min(subtotal, (subtotal * appliedCoupon.value) / 100)
      : Math.min(subtotal, appliedCoupon.value)
    : 0;

  const totalPrice = Math.max(0, subtotal - discountAmount);

  const placeOrder = useCallback(
    (customerName: string, customerEmail: string): Order => {
      const sub = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const disc = appliedCoupon
        ? appliedCoupon.type === "percent"
          ? Math.min(sub, (sub * appliedCoupon.value) / 100)
          : Math.min(sub, appliedCoupon.value)
        : 0;
      const order: Order = {
        id: `HIG-${Date.now().toString(36).toUpperCase()}`,
        date: new Date().toISOString(),
        items: [...items],
        subtotal: sub,
        discount: disc,
        total: Math.max(0, sub - disc),
        coupon: appliedCoupon,
        status: "confirmed",
        customerName,
        customerEmail,
      };
      setOrders((prev) => [order, ...prev]);
      setItems([]);
      setAppliedCoupon(null);
      return order;
    },
    [items, appliedCoupon]
  );

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        orders,
        cartOpen,
        appliedCoupon,
        setCartOpen,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        placeOrder,
        totalItems,
        subtotal,
        discountAmount,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
