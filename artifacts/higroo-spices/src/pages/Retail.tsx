import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import cardamomImg from "@assets/generated_images/green_cardamom_pods_and_291e.png";
import pepperImg from "@assets/generated_images/black_pepper_corns_and_e6d5.png";
import { useToast } from "@/hooks/use-toast";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Retail() {
  const { toast } = useToast();

  const handleAddToCart = (product: string) => {
    toast({
      title: "Added to Cart",
      description: `${product} has been added to your cart.`,
      className: "bg-primary text-primary-foreground border-none rounded-none",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="pt-40 pb-20 border-b border-border">
        <div className="container px-6 max-w-3xl mx-auto text-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-secondary font-sans uppercase tracking-[0.3em] text-sm mb-6">
            The Collection
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-serif text-4xl md:text-5xl mb-6">
            Retail Shop
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-muted-foreground leading-relaxed">
            Bring the authentic aroma of Kerala into your home kitchen. Packaged in premium glass jars to preserve volatile oils.
          </motion.p>
        </div>
      </section>

      <section className="py-24">
        <div className="container px-6 mx-auto max-w-6xl">
          
          {/* Cardamom Product */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center mb-32"
          >
            <motion.div variants={fadeInUp} className="relative aspect-square">
              <img src={cardamomImg} alt="Green Cardamom Jar" className="object-cover w-full h-full shadow-2xl" />
            </motion.div>
            <motion.div variants={fadeInUp}>
              <h2 className="font-serif text-3xl md:text-4xl mb-2">Premium Green Cardamom</h2>
              <p className="text-secondary font-medium tracking-widest mb-6">$24.00 <span className="text-muted-foreground text-sm font-normal">/ 100g Jar</span></p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Hand-harvested from the shaded slopes of the Western Ghats. Our cardamom pods are exceptionally bold, boasting a vibrant green hue and an intense, sweet-camphor aroma that instantly elevates chai, biryanis, and desserts.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                  <p className="text-sm text-foreground/80"><strong>Usage:</strong> Crush lightly before steeping in liquids or toast dry before grinding.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                  <p className="text-sm text-foreground/80"><strong>Health:</strong> Rich in antioxidants, aids digestion, and naturally breath-freshening.</p>
                </div>
              </div>

              <button 
                onClick={() => handleAddToCart('Green Cardamom (100g)')}
                className="w-full md:w-auto px-12 py-4 bg-secondary text-secondary-foreground uppercase tracking-widest text-sm font-medium hover:bg-secondary/90 transition-colors"
              >
                Add to Cart
              </button>
            </motion.div>
          </motion.div>

          {/* Black Pepper Product */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center"
          >
            <motion.div variants={fadeInUp} className="order-1 md:order-2 relative aspect-square">
              <img src={pepperImg} alt="Black Pepper Jar" className="object-cover w-full h-full shadow-2xl" />
            </motion.div>
            <motion.div variants={fadeInUp} className="order-2 md:order-1">
              <h2 className="font-serif text-3xl md:text-4xl mb-2">Malabar Black Pepper</h2>
              <p className="text-secondary font-medium tracking-widest mb-6">$18.00 <span className="text-muted-foreground text-sm font-normal">/ 200g Jar</span></p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                The "King of Spices" in its finest form. Cultivated in the high-altitude regions, these peppercorns are dense and rich in piperine, delivering a sharp, penetrating heat with complex woody and citrus undertones.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                  <p className="text-sm text-foreground/80"><strong>Usage:</strong> Grind fresh over finished dishes to preserve volatile essential oils.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                  <p className="text-sm text-foreground/80"><strong>Health:</strong> Enhances nutrient absorption (especially curcumin) and offers potent anti-inflammatory properties.</p>
                </div>
              </div>

              <button 
                onClick={() => handleAddToCart('Malabar Black Pepper (200g)')}
                className="w-full md:w-auto px-12 py-4 bg-secondary text-secondary-foreground uppercase tracking-widest text-sm font-medium hover:bg-secondary/90 transition-colors"
              >
                Add to Cart
              </button>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* Order Contact Section */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container px-6 mx-auto max-w-3xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="font-serif text-3xl mb-6">Need Assistance?</h2>
            <p className="text-muted-foreground mb-10">Have questions about your order or our spices? We're here to help.</p>
            <form className="space-y-6 text-left" onSubmit={(e) => { e.preventDefault(); toast({ title: "Message Sent", description: "We will get back to you shortly." })}}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm tracking-widest uppercase text-muted-foreground">Name</label>
                  <input type="text" className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm tracking-widest uppercase text-muted-foreground">Email</label>
                  <input type="email" className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm tracking-widest uppercase text-muted-foreground">Message</label>
                <textarea rows={4} className="w-full bg-background border border-border p-3 focus:outline-none focus:border-secondary transition-colors text-foreground" />
              </div>
              <button type="submit" className="w-full border border-secondary text-secondary py-4 uppercase tracking-widest text-sm font-medium hover:bg-secondary hover:text-background transition-colors">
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
