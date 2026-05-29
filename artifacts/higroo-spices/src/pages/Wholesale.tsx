import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import heroImg from "@assets/generated_images/luxury_spice_brand_hero_5dc8.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function Wholesale() {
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
            Partner with HIGROO for uncompromising quality at scale. We supply luxury restaurants, boutique food brands, and premium distributors globally.
          </motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="container px-6 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <h2 className="font-serif text-3xl mb-8">Bulk Specifications</h2>
              
              <div className="space-y-12">
                <div>
                  <h3 className="text-xl font-serif text-secondary mb-4">Green Cardamom</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex justify-between border-b border-border pb-2">
                      <span>Grades Available</span>
                      <span className="text-foreground">7mm, 8mm (Jumbo)</span>
                    </li>
                    <li className="flex justify-between border-b border-border pb-2">
                      <span>Packaging</span>
                      <span className="text-foreground">1kg, 5kg foil lined, 25kg sacks</span>
                    </li>
                    <li className="flex justify-between border-b border-border pb-2">
                      <span>Minimum Order</span>
                      <span className="text-foreground">10 kg</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-serif text-secondary mb-4">Malabar Black Pepper</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex justify-between border-b border-border pb-2">
                      <span>Grades Available</span>
                      <span className="text-foreground">TGEB, TGSEB, 500 GL</span>
                    </li>
                    <li className="flex justify-between border-b border-border pb-2">
                      <span>Packaging</span>
                      <span className="text-foreground">5kg, 25kg PP bags</span>
                    </li>
                    <li className="flex justify-between border-b border-border pb-2">
                      <span>Minimum Order</span>
                      <span className="text-foreground">25 kg</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="bg-card p-8 md:p-12 border border-border">
              <h2 className="font-serif text-3xl mb-8">Inquire for Pricing</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm tracking-widest uppercase text-muted-foreground">Company Name</label>
                    <input type="text" className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm tracking-widest uppercase text-muted-foreground">Contact Name</label>
                    <input type="text" className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm tracking-widest uppercase text-muted-foreground">Email</label>
                    <input type="email" className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm tracking-widest uppercase text-muted-foreground">Phone</label>
                    <input type="tel" className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm tracking-widest uppercase text-muted-foreground">Product Interest & Quantity</label>
                  <textarea rows={4} className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground placeholder:text-muted-foreground/50" placeholder="E.g., 50kg Green Cardamom 8mm" />
                </div>
                <button type="submit" className="w-full bg-secondary text-secondary-foreground py-4 uppercase tracking-widest text-sm font-medium hover:bg-secondary/90 transition-colors">
                  Submit Inquiry
                </button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
