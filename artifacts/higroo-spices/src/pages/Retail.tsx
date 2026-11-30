import { useState, useMemo } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Minus, Plus, Search, ArrowUpDown } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import cardamomImg from "@assets/generated_images/green_cardamom_pods_and_291e.png";
import pepperImg from "@assets/generated_images/black_pepper_corns_and_e6d5.png";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

interface ProductSize {
  label: string;
  weight: string;
  price: number;
  badge?: string;
}

interface Product {
  baseId: string;
  name: string;
  category: string;
  image: string;
  description: string;
  benefits: { label: string; text: string }[];
  sizes: ProductSize[];
}

const PRODUCTS: Product[] = [
  {
    baseId: "green-cardamom",
    name: "Premium Green Cardamom",
    category: "Cardamom",
    image: cardamomImg,
    description:
      "Whole green cardamom for tea, cooking and baking. Available in the retail pack sizes and prices shown below.",
    benefits: [
      { label: "Usage", text: "Crush lightly before steeping in liquids or toast dry before grinding." },
      { label: "In the kitchen", text: "Use in chai, biryani, desserts and other recipes. Crush or grind as needed." },
    ],
    sizes: [
      { label: "100g", weight: "100g Jar",  price: 319 },
      { label: "200g", weight: "200g Jar",  price: 589, badge: "Popular" },
      { label: "500g", weight: "500g Jar",  price: 1969 },
      { label: "1kg",  weight: "1kg Bag",   price: 3599, badge: "Best Value" },
    ],
  },
  {
    baseId: "black-pepper",
    name: "Malabar Black Pepper",
    category: "Pepper",
    image: pepperImg,
    description:
      "Whole Malabar black peppercorns for seasoning and cooking. Available in the retail pack sizes and prices shown below.",
    benefits: [
      { label: "Usage", text: "Grind fresh over finished dishes to preserve volatile essential oils." },
      { label: "In the kitchen", text: "Grind into curries, soups, marinades and other savoury dishes." },
    ],
    sizes: [
      { label: "100g", weight: "100g Jar",  price: 139 },
      { label: "200g", weight: "200g Jar",  price: 289,  badge: "Popular" },
      { label: "500g", weight: "500g Jar",  price: 699 },
      { label: "1kg",  weight: "1kg Bag",   price: 1359, badge: "Best Value" },
    ],
  },
];

type SortKey = "default" | "price-asc" | "price-desc";

const WA_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 flex-shrink-0">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.853L.057 23.571a.5.5 0 0 0 .612.612l5.718-1.471A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.944 9.944 0 0 1-5.065-1.381l-.363-.214-3.765.968.999-3.643-.234-.375A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
);

export default function Retail() {
  const { addItem } = useCart();
  const { toast } = useToast();

  const [selectedSizes, setSelectedSizes] = useState<Record<string, number>>(
    Object.fromEntries(PRODUCTS.map((p) => [p.baseId, 0]))
  );
  const [quantities, setQuantities] = useState<Record<string, number>>(
    Object.fromEntries(PRODUCTS.map((p) => [p.baseId, 1]))
  );
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortKey>("default");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactSent, setContactSent] = useState(false);

  const setContact = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setContactForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `Hi HIGROO SPICES! I need assistance.`,
      ``,
      `👤 Name: ${contactForm.name || "—"}`,
      `📧 Email: ${contactForm.email || "—"}`,
      `💬 Message: ${contactForm.message || "—"}`,
    ].join("\n");
    window.open(`https://wa.me/919562286869?text=${encodeURIComponent(msg)}`, "_blank");
    setContactSent(true);
  };

  const handleWhatsAppOrder = (product: Product) => {
    const sizeIdx = selectedSizes[product.baseId] ?? 0;
    const size = product.sizes[sizeIdx];
    const qty = quantities[product.baseId] ?? 1;
    const total = size.price * qty;
    const msg = [
      `Hi HIGROO SPICES! I'd like to place an order.`,
      ``,
      `🛒 ${product.name} · ${size.weight}`,
      `   Qty: ${qty}  ×  ${fmt(size.price)}`,
      `💰 Total: ${fmt(total)}`,
      ``,
      `Please confirm availability and share payment/delivery details. Thank you!`,
    ].join("\n");
    window.open(`https://wa.me/919562286869?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const changeQty = (baseId: string, delta: number) => {
    setQuantities((prev) => ({ ...prev, [baseId]: Math.max(1, (prev[baseId] ?? 1) + delta) }));
  };

  const handleAddToCart = (product: Product) => {
    const sizeIdx = selectedSizes[product.baseId] ?? 0;
    const size = product.sizes[sizeIdx];
    const qty = quantities[product.baseId] ?? 1;
    addItem(
      { id: `${product.baseId}-${size.label}`, name: `${product.name} · ${size.label}`, price: size.price, unit: size.weight, image: product.image },
      qty
    );
    toast({
      title: `${qty > 1 ? `${qty}× ` : ""}Added to Cart`,
      description: `${product.name} (${size.label}) has been added to your cart.`,
    });
    setQuantities((prev) => ({ ...prev, [product.baseId]: 1 }));
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
    }
    if (sort === "price-asc") {
      list.sort((a, b) => a.sizes[selectedSizes[a.baseId] ?? 0].price - b.sizes[selectedSizes[b.baseId] ?? 0].price);
    } else if (sort === "price-desc") {
      list.sort((a, b) => b.sizes[selectedSizes[b.baseId] ?? 0].price - a.sizes[selectedSizes[a.baseId] ?? 0].price);
    }
    return list;
  }, [search, sort, selectedSizes]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="pt-40 pb-16 border-b border-border">
        <div className="container px-6 max-w-3xl mx-auto text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-secondary font-sans uppercase tracking-[0.3em] text-sm mb-6">
            The Collection
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-serif text-4xl md:text-5xl mb-6">
            Retail Shop
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-muted-foreground leading-relaxed">
            Shop green cardamom and Malabar black pepper in the sizes and prices shown below. Retail orders can be delivered to your address.
          </motion.p>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="sticky top-20 z-40 bg-background/95 backdrop-blur-md border-b border-border"
      >
        <div className="container px-6 mx-auto max-w-6xl py-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-card border border-border pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-secondary transition-colors text-foreground placeholder:text-muted-foreground"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors text-xs uppercase tracking-widest"
              >
                Clear
              </button>
            )}
          </div>
          <div className="relative">
            <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="appearance-none bg-card border border-border pl-10 pr-8 py-2.5 text-sm focus:outline-none focus:border-secondary transition-colors text-foreground cursor-pointer w-full sm:w-auto"
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
          <p className="text-xs text-muted-foreground self-center hidden sm:block">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
          </p>
        </div>
      </motion.div>

      <section className="py-24 flex-1">
        <div className="container px-6 mx-auto max-w-6xl">
          <AnimatePresence mode="wait">
            {filteredProducts.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-32 text-center"
              >
                <Search className="w-12 h-12 text-muted-foreground/20 mb-4" />
                <p className="font-serif text-xl mb-2">No products found</p>
                <p className="text-muted-foreground text-sm mb-6">Try a different search term</p>
                <button onClick={() => setSearch("")} className="text-secondary text-sm uppercase tracking-widest hover:underline">
                  Clear Search
                </button>
              </motion.div>
            ) : (
              <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {filteredProducts.map((product, index) => {
                  const activeSizeIdx = selectedSizes[product.baseId] ?? 0;
                  const activeSize = product.sizes[activeSizeIdx];
                  const qty = quantities[product.baseId] ?? 1;
                  const lineTotal = activeSize.price * qty;

                  return (
                    <motion.div
                      key={product.baseId}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-100px" }}
                      variants={staggerContainer}
                      className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center ${index < filteredProducts.length - 1 ? "mb-32" : ""}`}
                    >
                      <motion.div
                        variants={fadeInUp}
                        className={`relative aspect-square ${index % 2 === 1 ? "order-1 md:order-2" : ""}`}
                      >
                        <img src={product.image} alt={product.name} className="object-cover w-full h-full shadow-2xl" />
                      </motion.div>

                      <motion.div variants={fadeInUp} className={index % 2 === 1 ? "order-2 md:order-1" : ""}>
                        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2">{product.category}</p>
                        <h2 className="font-serif text-3xl md:text-4xl mb-3">{product.name}</h2>

                        <div className="flex items-baseline gap-3 mb-6">
                          <span className="text-secondary font-medium tracking-widest text-xl">{fmt(activeSize.price)}</span>
                          <span className="text-muted-foreground text-sm">/ {activeSize.weight}</span>
                          {qty > 1 && (
                            <span className="text-muted-foreground text-xs">({fmt(lineTotal)} total)</span>
                          )}
                        </div>

                        <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

                        <div className="space-y-4 mb-8">
                          {product.benefits.map((b) => (
                            <div key={b.label} className="flex items-start gap-3">
                              <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                              <p className="text-sm text-foreground/80">
                                <strong>{b.label}:</strong> {b.text}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Size Picker */}
                        <div className="mb-6">
                          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Package Size</p>
                          <div className="flex flex-wrap gap-2">
                            {product.sizes.map((size, sizeIdx) => {
                              const isActive = activeSizeIdx === sizeIdx;
                              return (
                                <button
                                  key={size.label}
                                  onClick={() => setSelectedSizes((prev) => ({ ...prev, [product.baseId]: sizeIdx }))}
                                  className={`relative px-5 py-2.5 text-sm border transition-all duration-200 ${
                                    isActive
                                      ? "border-secondary bg-secondary text-background font-medium"
                                      : "border-border text-muted-foreground hover:border-secondary/60 hover:text-foreground"
                                  }`}
                                >
                                  {size.label}
                                  {size.badge && (
                                    <span className={`absolute -top-2 -right-2 text-[9px] uppercase tracking-wider px-1.5 py-0.5 font-bold ${isActive ? "bg-foreground text-background" : "bg-secondary text-background"}`}>
                                      {size.badge}
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Quantity + Add to Cart */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                          <div className="flex items-center border border-border">
                            <button onClick={() => changeQty(product.baseId, -1)} disabled={qty <= 1} className="px-4 py-3 hover:bg-border transition-colors disabled:opacity-30 disabled:cursor-not-allowed" aria-label="Decrease quantity">
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="px-6 py-3 text-sm font-mono min-w-[3rem] text-center select-none">{qty}</span>
                            <button onClick={() => changeQty(product.baseId, 1)} className="px-4 py-3 hover:bg-border transition-colors" aria-label="Increase quantity">
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="flex-1 sm:flex-none px-10 py-3 bg-secondary text-secondary-foreground uppercase tracking-widest text-sm font-medium hover:bg-secondary/90 transition-colors"
                          >
                            Add {qty > 1 ? `${qty} ` : ""}to Cart
                            {qty > 1 && (
                              <span className="ml-2 text-secondary-foreground/70 normal-case tracking-normal">— {fmt(lineTotal)}</span>
                            )}
                          </button>
                          <button
                            onClick={() => handleWhatsAppOrder(product)}
                            title="Order directly via WhatsApp"
                            className="flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366] text-white text-sm font-medium hover:bg-[#20bc5a] transition-colors uppercase tracking-widest whitespace-nowrap"
                          >
                            {WA_ICON}
                            Order
                          </button>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <section id="cardamom-tea" className="py-16 bg-background border-t border-border">
        <div className="container px-6 mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-3xl mb-4">Cardamom Tea Blend</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">Our retail range also includes a cardamom tea blend. Contact us for current availability and product details.</p>
          <a href={`https://wa.me/919562286869?text=${encodeURIComponent("Hi Higroo Spices, please share the current availability and details for your cardamom tea blend.")}`} target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-3 bg-secondary text-secondary-foreground uppercase tracking-widest text-sm hover:bg-secondary/90 transition-colors">Ask about the tea blend</a>
        </div>
      </section>

      <section className="py-24 bg-card border-t border-border">
        <div className="container px-6 mx-auto max-w-3xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="font-serif text-3xl mb-6">Need Assistance?</h2>
            <p className="text-muted-foreground mb-10">Have questions about your order or our spices? We're here to help.</p>
            {contactSent ? (
              <div className="flex flex-col items-center justify-center py-16 gap-4">
                <div className="w-14 h-14 rounded-full bg-[#25D366]/20 flex items-center justify-center text-[#25D366]">{WA_ICON}</div>
                <h3 className="font-serif text-2xl">WhatsApp message ready</h3>
                <p className="text-muted-foreground max-w-sm">WhatsApp opened with your message. Press Send there to contact our team.</p>
                <button onClick={() => { setContactSent(false); setContactForm({ name: "", email: "", message: "" }); }}
                  className="mt-4 text-sm uppercase tracking-widest text-secondary border border-secondary px-6 py-2 hover:bg-secondary hover:text-background transition-colors">
                  Send Another
                </button>
              </div>
            ) : (
              <form className="space-y-6 text-left" onSubmit={handleContactSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm tracking-widest uppercase text-muted-foreground">Name</label>
                    <input type="text" value={contactForm.name} onChange={setContact("name")} className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm tracking-widest uppercase text-muted-foreground">Email</label>
                    <input type="email" value={contactForm.email} onChange={setContact("email")} className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm tracking-widest uppercase text-muted-foreground">Message</label>
                  <textarea rows={4} value={contactForm.message} onChange={setContact("message")} className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                </div>
                <button type="submit" className="w-full border border-secondary text-secondary py-4 uppercase tracking-widest text-sm font-medium hover:bg-secondary hover:text-background transition-colors flex items-center justify-center gap-3">
                  {WA_ICON}
                  Send via WhatsApp
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
