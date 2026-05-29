import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import cardamomImg from "@assets/generated_images/green_cardamom_pods_and_291e.png";
import pepperImg from "@assets/generated_images/black_pepper_corns_and_e6d5.png";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const fadeInUp = {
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
  image: string;
  description: string;
  benefits: { label: string; text: string }[];
  sizes: ProductSize[];
}

const PRODUCTS: Product[] = [
  {
    baseId: "green-cardamom",
    name: "Premium Green Cardamom",
    image: cardamomImg,
    description:
      "Hand-harvested from the shaded slopes of the Western Ghats. Our cardamom pods are exceptionally bold, boasting a vibrant green hue and an intense, sweet-camphor aroma that instantly elevates chai, biryanis, and desserts.",
    benefits: [
      { label: "Usage", text: "Crush lightly before steeping in liquids or toast dry before grinding." },
      { label: "Health", text: "Rich in antioxidants, aids digestion, and naturally breath-freshening." },
    ],
    sizes: [
      { label: "100g", weight: "100g Jar", price: 24.0 },
      { label: "250g", weight: "250g Jar", price: 52.0, badge: "Popular" },
      { label: "500g", weight: "500g Jar", price: 88.0 },
      { label: "1kg", weight: "1kg Bag", price: 160.0, badge: "Best Value" },
    ],
  },
  {
    baseId: "black-pepper",
    name: "Malabar Black Pepper",
    image: pepperImg,
    description:
      "The \"King of Spices\" in its finest form. Cultivated in the high-altitude regions, these peppercorns are dense and rich in piperine, delivering a sharp, penetrating heat with complex woody and citrus undertones.",
    benefits: [
      { label: "Usage", text: "Grind fresh over finished dishes to preserve volatile essential oils." },
      { label: "Health", text: "Enhances nutrient absorption (especially curcumin) and offers potent anti-inflammatory properties." },
    ],
    sizes: [
      { label: "100g", weight: "100g Jar", price: 10.0 },
      { label: "250g", weight: "250g Jar", price: 22.0, badge: "Popular" },
      { label: "500g", weight: "500g Jar", price: 38.0 },
      { label: "1kg", weight: "1kg Bag", price: 68.0, badge: "Best Value" },
    ],
  },
];

export default function Retail() {
  const { addItem } = useCart();
  const { toast } = useToast();

  const [selectedSizes, setSelectedSizes] = useState<Record<string, number>>(
    Object.fromEntries(PRODUCTS.map((p) => [p.baseId, 0]))
  );
  const [quantities, setQuantities] = useState<Record<string, number>>(
    Object.fromEntries(PRODUCTS.map((p) => [p.baseId, 1]))
  );

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message Sent", description: "We will get back to you shortly." });
  };

  const changeQty = (baseId: string, delta: number) => {
    setQuantities((prev) => ({ ...prev, [baseId]: Math.max(1, (prev[baseId] ?? 1) + delta) }));
  };

  const handleAddToCart = (product: Product) => {
    const sizeIdx = selectedSizes[product.baseId] ?? 0;
    const size = product.sizes[sizeIdx];
    const qty = quantities[product.baseId] ?? 1;
    addItem(
      {
        id: `${product.baseId}-${size.label}`,
        name: `${product.name} · ${size.label}`,
        price: size.price,
        unit: size.weight,
        image: product.image,
      },
      qty
    );
    toast({
      title: `${qty > 1 ? `${qty}x ` : ""}Added to Cart`,
      description: `${product.name} (${size.label}) has been added to your cart.`,
    });
    setQuantities((prev) => ({ ...prev, [product.baseId]: 1 }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="pt-40 pb-20 border-b border-border">
        <div className="container px-6 max-w-3xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-secondary font-sans uppercase tracking-[0.3em] text-sm mb-6"
          >
            The Collection
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-serif text-4xl md:text-5xl mb-6"
          >
            Retail Shop
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-muted-foreground leading-relaxed"
          >
            Bring the authentic aroma of Kerala into your home kitchen. Choose your size — from single jars to generous bulk bags.
          </motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="container px-6 mx-auto max-w-6xl">
          {PRODUCTS.map((product, index) => {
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
                className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center ${
                  index < PRODUCTS.length - 1 ? "mb-32" : ""
                }`}
              >
                <motion.div
                  variants={fadeInUp}
                  className={`relative aspect-square ${index % 2 === 1 ? "order-1 md:order-2" : ""}`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-cover w-full h-full shadow-2xl"
                  />
                </motion.div>

                <motion.div variants={fadeInUp} className={index % 2 === 1 ? "order-2 md:order-1" : ""}>
                  <h2 className="font-serif text-3xl md:text-4xl mb-3">{product.name}</h2>

                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="text-secondary font-medium tracking-widest text-xl">
                      ${activeSize.price.toFixed(2)}
                    </span>
                    <span className="text-muted-foreground text-sm">/ {activeSize.weight}</span>
                    {qty > 1 && (
                      <span className="text-muted-foreground text-xs">
                        (${lineTotal.toFixed(2)} total)
                      </span>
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
                    <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                      Package Size
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((size, sizeIdx) => {
                        const isActive = activeSizeIdx === sizeIdx;
                        return (
                          <button
                            key={size.label}
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [product.baseId]: sizeIdx }))
                            }
                            className={`relative px-5 py-2.5 text-sm border transition-all duration-200 ${
                              isActive
                                ? "border-secondary bg-secondary text-background font-medium"
                                : "border-border text-muted-foreground hover:border-secondary/60 hover:text-foreground"
                            }`}
                          >
                            {size.label}
                            {size.badge && (
                              <span
                                className={`absolute -top-2 -right-2 text-[9px] uppercase tracking-wider px-1.5 py-0.5 font-bold ${
                                  isActive
                                    ? "bg-foreground text-background"
                                    : "bg-secondary text-background"
                                }`}
                              >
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
                      <button
                        onClick={() => changeQty(product.baseId, -1)}
                        disabled={qty <= 1}
                        className="px-4 py-3 hover:bg-border transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-6 py-3 text-sm font-mono min-w-[3rem] text-center select-none">
                        {qty}
                      </span>
                      <button
                        onClick={() => changeQty(product.baseId, 1)}
                        className="px-4 py-3 hover:bg-border transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 sm:flex-none px-10 py-3 bg-secondary text-secondary-foreground uppercase tracking-widest text-sm font-medium hover:bg-secondary/90 transition-colors"
                    >
                      Add {qty > 1 ? `${qty} ` : ""}to Cart
                      {qty > 1 && (
                        <span className="ml-2 text-secondary-foreground/70 normal-case tracking-normal">
                          — ${lineTotal.toFixed(2)}
                        </span>
                      )}
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="py-24 bg-card border-t border-border">
        <div className="container px-6 mx-auto max-w-3xl text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="font-serif text-3xl mb-6">Need Assistance?</h2>
            <p className="text-muted-foreground mb-10">
              Have questions about your order or our spices? We're here to help.
            </p>
            <form className="space-y-6 text-left" onSubmit={handleContactSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm tracking-widest uppercase text-muted-foreground">Name</label>
                  <input
                    type="text"
                    className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm tracking-widest uppercase text-muted-foreground">Email</label>
                  <input
                    type="email"
                    className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm tracking-widest uppercase text-muted-foreground">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground"
                />
              </div>
              <button
                type="submit"
                className="w-full border border-secondary text-secondary py-4 uppercase tracking-widest text-sm font-medium hover:bg-secondary hover:text-background transition-colors"
              >
                Contact Support
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
