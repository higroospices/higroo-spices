import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle, Truck, Clock, Package } from "lucide-react";
import heroImg from "@assets/generated_images/luxury_spice_brand_hero_5dc8.png";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function Wholesale() {
  const [form, setForm] = useState({ company: "", contact: "", email: "", phone: "", interest: "" });
  const [submitted, setSubmitted] = useState(false);

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `Hi HIGROO SPICES! I'd like to inquire about wholesale pricing.`,
      ``,
      `🏢 Company: ${form.company || "—"}`,
      `👤 Contact: ${form.contact || "—"}`,
      `📧 Email: ${form.email || "—"}`,
      `📱 Phone: ${form.phone || "—"}`,
      `📦 Requirement: ${form.interest || "—"}`,
    ].join("\n");
    window.open(`https://wa.me/919562286869?text=${encodeURIComponent(msg)}`, "_blank");
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="pt-40 pb-20 relative border-b border-border">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Spices" className="w-full h-full object-cover opacity-10 mix-blend-overlay" />
        </div>
        <div className="container relative z-10 px-6 max-w-4xl mx-auto text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-secondary font-sans uppercase tracking-[0.3em] text-sm mb-6">
            B2B & Distribution
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-serif text-5xl md:text-6xl mb-8">
            Wholesale Trading
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-lg text-foreground/80 font-light leading-relaxed">
            We supply green cardamom and Malabar black pepper to wholesale buyers in India and international markets. Share your product, quantity and destination so we can discuss pricing and dispatch.
          </motion.p>
        </div>
      </section>

      {/* Bulk Specs + Inquiry Form */}
      <section className="py-24 border-b border-border">
        <div className="container px-6 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <h2 className="font-serif text-3xl mb-8">Request a Wholesale Quote</h2>

              <div className="space-y-12">
                <p className="text-muted-foreground leading-relaxed">Ask about green cardamom or Malabar black pepper. Include the quantity you need and delivery destination. Our team will contact you with the available options and price for your requirement.</p>
                <ol className="space-y-5 text-muted-foreground list-decimal pl-5">
                  <li>Send your product, quantity and destination through the form.</li>
                  <li>We contact you to discuss pricing and order details.</li>
                  <li>Once you approve the price, we prepare the order for dispatch.</li>
                  <li>We arrange transport through VRL or our own delivery, as suitable for the order.</li>
                </ol>
                <p className="text-sm text-muted-foreground">For export enquiries, include your country and destination. Shipping, packaging, payment and timing are confirmed for each order.</p>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-card p-8 md:p-12 border border-border">
              <h2 className="font-serif text-3xl mb-8">Inquire for Pricing</h2>
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                  <CheckCircle className="w-14 h-14 text-secondary" />
                  <h3 className="font-serif text-2xl">WhatsApp inquiry ready</h3>
                  <p className="text-muted-foreground max-w-sm">
                    WhatsApp opened with your inquiry. Press Send there to contact our team; we will discuss pricing and order details with you.
                  </p>
                  <button onClick={() => { setSubmitted(false); setForm({ company: "", contact: "", email: "", phone: "", interest: "" }); }}
                    className="mt-4 text-sm uppercase tracking-widest text-secondary border border-secondary px-6 py-2 hover:bg-secondary hover:text-background transition-colors">
                    Send Another
                  </button>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm tracking-widest uppercase text-muted-foreground">Company Name</label>
                      <input type="text" value={form.company} onChange={set("company")} className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm tracking-widest uppercase text-muted-foreground">Contact Name</label>
                      <input type="text" value={form.contact} onChange={set("contact")} className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm tracking-widest uppercase text-muted-foreground">Email</label>
                      <input type="email" value={form.email} onChange={set("email")} className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm tracking-widest uppercase text-muted-foreground">Phone</label>
                      <input type="tel" value={form.phone} onChange={set("phone")} className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm tracking-widest uppercase text-muted-foreground">Product, Quantity & Destination</label>
                    <textarea rows={4} value={form.interest} onChange={set("interest")} className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground placeholder:text-muted-foreground/50" placeholder="Example: green cardamom, quantity required, delivery country/city" />
                  </div>
                  <button type="submit" className="w-full bg-secondary text-secondary-foreground py-4 uppercase tracking-widest text-sm font-medium hover:bg-secondary/90 transition-colors flex items-center justify-center gap-3">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.853L.057 23.571a.5.5 0 0 0 .612.612l5.718-1.471A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.944 9.944 0 0 1-5.065-1.381l-.363-.214-3.765.968.999-3.643-.234-.375A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                    </svg>
                    Send Inquiry via WhatsApp
                  </button>
                </form>
              )}
            </motion.div>

          </div>
        </div>
      </section>

      {/* Delivery & Payment */}
      <section className="py-24 bg-card">
        <div className="container px-6 mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <div className="text-center mb-14">
              <p className="text-secondary font-sans uppercase tracking-[0.3em] text-sm mb-4">How It Works</p>
              <h2 className="font-serif text-3xl mb-4">Delivery & Payment</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                We confirm order and delivery details with you before preparing the shipment.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
              {[
                {
                  icon: Package,
                  title: "Quote & Confirmation",
                  items: [
                    "Share the product and quantity you need",
                    "We discuss the price with you",
                    "Order preparation starts after price approval",
                  ],
                },
                {
                  icon: Clock,
                  title: "Order Preparation",
                  items: [
                    "We begin packaging after you approve the quote",
                    "Packaging and dispatch details are confirmed per order",
                    "Our team is available for enquiries 24 hours",
                  ],
                },
                {
                  icon: Truck,
                  title: "Shipping",
                  items: [
                    "India delivery can use VRL or our own transport",
                    "We also handle international export enquiries",
                    "Share the destination so we can discuss arrangements",
                  ],
                },
                {
                  icon: Package,
                  title: "Order Details",
                  items: [
                    "Ask us about product availability and options",
                    "Payment method and terms are agreed per order",
                    "Delivery timing is confirmed for your destination",
                  ],
                },
              ].map(({ icon: Icon, title, items }) => (
                <div key={title} className="bg-background border border-border p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 border border-secondary/40 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-secondary" />
                    </div>
                    <h3 className="font-serif text-lg">{title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-secondary mt-0.5 flex-shrink-0">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* CTA strip */}
            <div className="border border-border bg-background px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-serif text-lg mb-1">Ready to place a bulk order?</p>
                <p className="text-muted-foreground text-sm">Tell us what you need and where it should be delivered.</p>
              </div>
              <a
                href={`https://wa.me/919562286869?text=${encodeURIComponent("Hi HIGROO SPICES! I'd like to discuss a bulk order.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25D366] text-white px-8 py-3 text-sm font-medium uppercase tracking-widest hover:bg-[#20bc5a] transition-colors whitespace-nowrap flex-shrink-0"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.853L.057 23.571a.5.5 0 0 0 .612.612l5.718-1.471A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.944 9.944 0 0 1-5.065-1.381l-.363-.214-3.765.968.999-3.643-.234-.375A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
