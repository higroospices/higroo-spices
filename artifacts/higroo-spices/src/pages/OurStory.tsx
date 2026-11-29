import { motion, type Variants } from "framer-motion";
import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import heroImg from "@assets/generated_images/luxury_spice_brand_hero_5dc8.png";
import cardamomImg from "@assets/generated_images/green_cardamom_pods_and_291e.png";
import pepperImg from "@assets/generated_images/black_pepper_corns_and_e6d5.png";
import logoImg from "@assets/WhatsApp_Image_2025-10-02_at_11.50.19_e984deeb_1780113672321.jpg";

const PLANTATION_CARDAMOM =
  "https://images.unsplash.com/photo-1599909630952-a2fc5e98e0ef?w=1400&q=85";
const PLANTATION_PEPPER =
  "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=1400&q=85";
const KERALA_LANDSCAPE =
  "https://images.unsplash.com/photo-1602524819373-2ef4cd4b72c1?w=1600&q=85";
const FARM_HANDS =
  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1400&q=85";

const fade: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: "easeOut" } },
};

const VALUES = [
  {
    num: "01",
    title: "Radical Traceability",
    body: "Every bag we sell carries a lot code traceable to the exact estate and harvest season. You always know where your spice came from.",
  },
  {
    num: "02",
    title: "No Middlemen",
    body: "We deal directly with growers in Kerala's Western Ghats and Malabar Coast, cutting out every layer of margin that dilutes both quality and price.",
  },
  {
    num: "03",
    title: "Obsessive Grading",
    body: "Less than 40% of what we source passes our visual and aroma grade. The rest goes back. We would rather sell nothing than something ordinary.",
  },
];

export default function OurStory() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="HIGROO Spices" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/50 to-background" />
        </div>

        {/* Logo centrepiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center text-center px-6"
        >
          <div className="w-44 h-44 md:w-56 md:h-56 mb-8 rounded-full overflow-hidden shadow-2xl ring-1 ring-secondary/30 bg-background/10 backdrop-blur-sm flex items-center justify-center">
            <img src={logoImg} alt="HIGROO SPICES logo" className="w-full h-full object-cover" />
          </div>
          <p className="text-secondary uppercase tracking-[0.45em] text-xs md:text-sm mb-6 font-sans">
            Est. Kerala · India
          </p>
          <h1 className="font-serif text-5xl md:text-7xl leading-none mb-6">
            Our Story
          </h1>
          <p className="text-foreground/60 max-w-lg leading-relaxed text-base md:text-lg">
            Two spices. One uncompromising standard. Rooted in the forests of Kerala.
          </p>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-px h-12 bg-secondary/40 animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">Scroll</span>
        </motion.div>
      </section>

      {/* ── Origins ──────────────────────────────────────────────── */}
      <section className="py-32">
        <div className="container px-6 mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade}>
              <p className="text-secondary text-xs uppercase tracking-[0.4em] font-sans mb-8">Origins</p>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-8">
                Born where the<br />
                <em className="text-secondary">monsoon meets</em><br />
                the mountains.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 text-base">
                The Western Ghats of Kerala — one of the world's eight biodiversity hotspots — have been growing cardamom for over two thousand years. The combination of altitude, humidity, and rich volcanic soil creates a terroir found nowhere else on earth.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6 text-base">
                HIGROO was founded with a single question: why is the spice that reaches most Indian kitchens so pale a shadow of what grows in these forests? The answer, almost always, was the supply chain.
              </p>
              <p className="text-muted-foreground leading-relaxed text-base">
                We set out to fix that — not by reinventing farming, but by removing every unnecessary step between the grower's hand and yours.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={KERALA_LANDSCAPE}
                  alt="Kerala Western Ghats landscape"
                  className="w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).src = cardamomImg; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </div>
              {/* Caption */}
              <p className="text-xs text-muted-foreground uppercase tracking-widest mt-3">
                Western Ghats · Kerala, India
              </p>
              {/* Floating stat */}
              <div className="absolute -bottom-6 -left-6 bg-secondary text-background px-6 py-4 hidden md:block">
                <p className="font-serif text-3xl">2000+</p>
                <p className="text-xs uppercase tracking-widest mt-1">Years of cultivation</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Cardamom Plantation ───────────────────────────────────── */}
      <section className="py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative min-h-[400px] lg:min-h-0 overflow-hidden"
          >
            <img
              src={FARM_HANDS}
              alt="Cardamom plantation Kerala"
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).src = cardamomImg; }}
            />
            <div className="absolute inset-0 bg-background/20" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade}
            className="bg-card border-l border-border flex flex-col justify-center px-12 py-20"
          >
            <p className="text-secondary text-xs uppercase tracking-[0.4em] font-sans mb-6">Green Cardamom</p>
            <h2 className="font-serif text-3xl md:text-4xl mb-6 leading-tight">
              Idukki District —<br />where cardamom<br />reaches its peak.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              At altitudes between 800–1,500 metres in Idukki, cardamom plants grow in the natural shade of towering forest canopies. The slow, cool ripening concentrates the essential oils — the compounds responsible for that distinctive sweet-camphor note absent in lowland varieties.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our growers harvest by hand, selecting only fully ripe green pods. Each lot is dried at low temperature to preserve volatile aroma compounds that aggressive industrial drying destroys.
            </p>
            <div className="flex items-center gap-4">
              <img src={cardamomImg} alt="Green cardamom pods" className="w-16 h-16 object-cover" />
              <div>
                <p className="text-sm font-medium">Premium Green Cardamom</p>
                <Link href="/retail" className="text-secondary text-xs uppercase tracking-widest hover:underline">
                  Shop Now →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Full-width plantation quote ───────────────────────────── */}
      <section className="relative py-40 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={PLANTATION_CARDAMOM}
            alt="Spice plantation"
            className="w-full h-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).src = heroImg; }}
          />
          <div className="absolute inset-0 bg-background/75" />
        </div>
        <div className="relative container px-6 mx-auto max-w-3xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade}>
            <div className="w-12 h-px bg-secondary mx-auto mb-10" />
            <blockquote className="font-serif text-3xl md:text-4xl leading-snug mb-10">
              "The first honest spice brand from Kerala.<br />
              <em className="text-secondary">Nothing added. Nothing hidden.</em>"
            </blockquote>
            <div className="w-12 h-px bg-secondary mx-auto" />
          </motion.div>
        </div>
      </section>

      {/* ── Black Pepper Plantation ──────────────────────────────── */}
      <section className="py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          {/* Text */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade}
            className="bg-card flex flex-col justify-center px-12 py-20 border-r border-border order-2 lg:order-1"
          >
            <p className="text-secondary text-xs uppercase tracking-[0.4em] font-sans mb-6">Malabar Black Pepper</p>
            <h2 className="font-serif text-3xl md:text-4xl mb-6 leading-tight">
              Wayanad &amp; Kozhikode —<br />the Malabar Coast's<br />finest peppercorns.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Long before pepper was traded globally, Malabar was its origin. The heavy monsoon rainfall and mineral-rich laterite soils of Wayanad produce peppercorns with a piperine density consistently higher than commodity grades — meaning more heat, more complexity, more depth.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We source only fully ripe black berries, sun-dried on mats for 7–10 days to develop the characteristic wrinkled skin and concentrated flavour that fresh-ground Malabar pepper is prized for worldwide.
            </p>
            <div className="flex items-center gap-4">
              <img src={pepperImg} alt="Malabar black pepper" className="w-16 h-16 object-cover" />
              <div>
                <p className="text-sm font-medium">Malabar Black Pepper</p>
                <Link href="/retail" className="text-secondary text-xs uppercase tracking-widest hover:underline">
                  Shop Now →
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative min-h-[400px] lg:min-h-0 overflow-hidden order-1 lg:order-2"
          >
            <img
              src={PLANTATION_PEPPER}
              alt="Black pepper vines Malabar"
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).src = pepperImg; }}
            />
            <div className="absolute inset-0 bg-background/15" />
            <p className="absolute bottom-4 right-4 text-xs text-white/60 uppercase tracking-widest">
              Wayanad · Kerala
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Our Values ───────────────────────────────────────────── */}
      <section className="py-32 border-t border-border">
        <div className="container px-6 mx-auto max-w-6xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade} className="text-center mb-20">
            <p className="text-secondary text-xs uppercase tracking-[0.4em] font-sans mb-4">What We Stand For</p>
            <h2 className="font-serif text-4xl">Three Principles.<br />Non-Negotiable.</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {VALUES.map(({ num, title, body }, i) => (
              <motion.div
                key={num}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.15 } } }}
                className="bg-background p-10"
              >
                <p className="font-serif text-4xl text-secondary/30 mb-6">{num}</p>
                <h3 className="font-serif text-xl mb-4">{title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Brand mark section ───────────────────────────────────── */}
      <section className="py-28 bg-card border-t border-b border-border">
        <div className="container px-6 mx-auto max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="flex items-center justify-center"
            >
              <div className="relative">
                <div className="w-72 h-72 rounded-full bg-background shadow-xl ring-1 ring-secondary/20 flex items-center justify-center overflow-hidden">
                  <img src={logoImg} alt="HIGROO SPICES brand mark" className="w-full h-full object-cover" />
                </div>
                {/* Orbit ring */}
                <div className="absolute inset-0 rounded-full border border-secondary/15 scale-110 pointer-events-none" />
                <div className="absolute inset-0 rounded-full border border-secondary/8 scale-125 pointer-events-none" />
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade}>
              <p className="text-secondary text-xs uppercase tracking-[0.4em] font-sans mb-6">The Mark</p>
              <h2 className="font-serif text-3xl md:text-4xl mb-6 leading-snug">
                A symbol rooted in<br />
                <em className="text-secondary">nature and craft.</em>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The HIGROO mark — two vertical bars in forest green and harvest gold, bound by a sprig of leaves — represents the two spices we champion and the estates they come from. Green for the cardamom highlands. Gold for the sun-dried pepper of the Malabar plains.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                The leaf at the centre is a reminder of where everything begins: not in a factory, but in the soil.
              </p>
              <div className="flex gap-4">
                <Link href="/retail">
                  <button className="px-8 py-3 bg-secondary text-background text-sm uppercase tracking-widest hover:bg-secondary/90 transition-colors">
                    Shop Now
                  </button>
                </Link>
                <Link href="/wholesale">
                  <button className="px-8 py-3 border border-secondary text-secondary text-sm uppercase tracking-widest hover:bg-secondary hover:text-background transition-colors">
                    Wholesale
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────── */}
      <section className="relative py-40 overflow-hidden border-t border-border">
        <div className="absolute inset-0">
          <img src={heroImg} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background" />
        </div>
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fade}
          className="relative container px-6 mx-auto max-w-2xl text-center"
        >
          <img src={logoImg} alt="HIGROO SPICES" className="w-20 h-20 object-cover rounded-full mx-auto mb-8 ring-1 ring-secondary/30" />
          <h2 className="font-serif text-4xl md:text-5xl mb-6">
            Taste the difference<br />
            <em className="text-secondary">once.</em>
          </h2>
          <p className="text-muted-foreground mb-12 leading-relaxed">
            Join thousands of home cooks, chefs, and distributors who've made the switch to Kerala's finest.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/retail">
              <button className="px-10 py-4 bg-secondary text-background text-sm uppercase tracking-widest hover:bg-secondary/90 transition-colors w-full sm:w-auto">
                Shop Retail
              </button>
            </Link>
            <a
              href={`https://wa.me/919562286869?text=${encodeURIComponent("Hi HIGROO SPICES! I just read your story and I'd like to order.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-10 py-4 bg-[#25D366] text-white text-sm uppercase tracking-widest hover:bg-[#20bc5a] transition-colors w-full sm:w-auto"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.853L.057 23.571a.5.5 0 0 0 .612.612l5.718-1.471A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.944 9.944 0 0 1-5.065-1.381l-.363-.214-3.765.968.999-3.643-.234-.375A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              Order on WhatsApp
            </a>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
