import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import heroImg from "@assets/generated_images/luxury_spice_brand_hero_5dc8.png";
import cardamomImg from "@assets/generated_images/green_cardamom_pods_and_291e.png";
import pepperImg from "@assets/generated_images/black_pepper_corns_and_e6d5.png";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `Hi HIGROO SPICES! I have a question.`,
      ``,
      `👤 Name: ${form.name || "—"}`,
      `📧 Email: ${form.email || "—"}`,
      ``,
      `💬 Message: ${form.message || "—"}`,
    ].join("\n");
    window.open(`https://wa.me/919562286869?text=${encodeURIComponent(msg)}`, "_blank");
    setSubmitted(true);
  };

  return (
    <section className="py-32 bg-background border-t border-border">
      <div className="container px-6 mx-auto max-w-3xl text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <h2 className="font-serif text-4xl mb-6">Get in Touch</h2>
          <p className="text-muted-foreground mb-12">Have questions about our sourcing, shipping, or products? Reach out directly.</p>
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <CheckCircle className="w-14 h-14 text-secondary" />
              <h3 className="font-serif text-2xl">WhatsApp message ready</h3>
              <p className="text-muted-foreground max-w-sm">
                WhatsApp opened with your message. Press Send there to contact our team.
              </p>
              <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
                className="mt-4 text-sm uppercase tracking-widest text-secondary border border-secondary px-6 py-2 hover:bg-secondary hover:text-background transition-colors">
                Send Another
              </button>
            </div>
          ) : (
            <form className="space-y-6 text-left" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm tracking-widest uppercase text-muted-foreground">Name</label>
                  <input type="text" value={form.name} onChange={set("name")} className="w-full bg-card border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm tracking-widest uppercase text-muted-foreground">Email</label>
                  <input type="email" value={form.email} onChange={set("email")} className="w-full bg-card border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm tracking-widest uppercase text-muted-foreground">Message</label>
                <textarea rows={5} value={form.message} onChange={set("message")} className="w-full bg-card border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
              </div>
              <button type="submit" className="w-full bg-secondary text-secondary-foreground py-4 uppercase tracking-widest text-sm font-medium hover:bg-secondary/90 transition-colors flex items-center justify-center gap-3">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.853L.057 23.571a.5.5 0 0 0 .612.612l5.718-1.471A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.944 9.944 0 0 1-5.065-1.381l-.363-.214-3.765.968.999-3.643-.234-.375A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
                </svg>
                Send Message via WhatsApp
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Luxury Spices" className="w-full h-full object-cover opacity-60 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
        </div>
        
        <div className="container relative z-10 px-6 text-center mt-20">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-4xl mx-auto">
            <motion.p variants={fadeInUp} className="text-secondary font-sans uppercase tracking-[0.3em] text-sm mb-6">
              Kerala spices for retail, wholesale and export
            </motion.p>
            <motion.h1 variants={fadeInUp} className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-8">
              Cardamom, Pepper <br />
              <span className="text-secondary italic">and Tea</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-foreground/80 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
              Higroo Spices supplies green cardamom and Malabar black pepper to retail and wholesale customers, and exports spices internationally. Our retail range also includes a cardamom tea blend.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/retail" className="w-full sm:w-auto px-8 py-4 bg-secondary text-secondary-foreground font-medium uppercase tracking-widest text-sm hover:bg-secondary/90 transition-colors text-center">
                Shop Retail
              </Link>
              <Link href="/wholesale" className="w-full sm:w-auto px-8 py-4 border border-secondary text-secondary font-medium uppercase tracking-widest text-sm hover:bg-secondary hover:text-secondary-foreground transition-colors text-center">
                Wholesale Inquiry
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-20 bg-card border-y border-border">
        <div className="container px-6 mx-auto">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-border"
          >
            <motion.div variants={fadeInUp} className="pt-8 md:pt-0">
              <h3 className="font-serif text-xl text-secondary mb-4">Retail & Wholesale</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Choose retail packs or request a quote for your wholesale requirement.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="pt-8 md:pt-0">
              <h3 className="font-serif text-xl text-secondary mb-4">International Exports</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">We handle spice export enquiries from buyers outside India.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="pt-8 md:pt-0">
              <h3 className="font-serif text-xl text-secondary mb-4">Direct Enquiries</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Tell us the product, quantity and destination to discuss pricing and delivery.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32">
        <div className="container px-6 mx-auto">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-center mb-20"
          >
            <h2 className="font-serif text-4xl md:text-5xl mb-6">Our Signature Selection</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Explore green cardamom and Malabar black pepper, plus our cardamom tea blend in the retail range.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Cardamom */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-8">
                <img src={cardamomImg} alt="Green Cardamom" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              </div>
              <h3 className="font-serif text-3xl mb-4">Premium Green Cardamom</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">Whole green cardamom for tea, cooking and baking, available in retail packs and for wholesale enquiries.</p>
              <Link href="/retail" className="inline-block uppercase tracking-widest text-sm text-secondary border-b border-secondary pb-1 hover:text-white hover:border-white transition-colors">
                Explore Cardamom
              </Link>
            </motion.div>

            {/* Black Pepper */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="group cursor-pointer lg:mt-24"
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-8">
                <img src={pepperImg} alt="Black Pepper" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              </div>
              <h3 className="font-serif text-3xl mb-4">Malabar Black Pepper</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">Whole black peppercorns for everyday cooking, available in retail packs and for wholesale enquiries.</p>
              <Link href="/retail" className="inline-block uppercase tracking-widest text-sm text-secondary border-b border-secondary pb-1 hover:text-white hover:border-white transition-colors">
                Explore Pepper
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Split Path CTA */}
      <section className="py-0">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-primary px-8 py-32 flex flex-col items-center text-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-0" />
            <div className="relative z-10 max-w-md">
              <h2 className="font-serif text-4xl text-primary-foreground mb-6">For the Kitchen</h2>
              <p className="text-primary-foreground/80 mb-10">Elevate your home cooking with our retail jars. Perfectly portioned for freshness.</p>
              <Link href="/retail" className="inline-block px-8 py-4 border border-primary-foreground text-primary-foreground uppercase tracking-widest text-sm hover:bg-primary-foreground hover:text-primary transition-colors">
                Shop Retail
              </Link>
            </div>
          </div>
          <div className="bg-card px-8 py-32 flex flex-col items-center text-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-white/5 group-hover:bg-transparent transition-colors z-0" />
            <div className="relative z-10 max-w-md">
              <h2 className="font-serif text-4xl mb-6">For the Trade</h2>
              <p className="text-muted-foreground mb-10">Wholesale volumes for restaurants, distributors, and culinary professionals.</p>
              <Link href="/wholesale" className="inline-block px-8 py-4 border border-secondary text-secondary uppercase tracking-widest text-sm hover:bg-secondary hover:text-background transition-colors">
                Bulk Orders
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />

      <Footer />
    </div>
  );
}
