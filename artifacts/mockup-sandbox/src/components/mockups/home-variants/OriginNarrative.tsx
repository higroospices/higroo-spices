export function OriginNarrative() {
  const steps = [
    { n: "01", title: "Sourced in Kerala", body: "Our growers tend high-altitude estates in the Western Ghats, where monsoon rains and shade create the ideal conditions for bold, oily pods." },
    { n: "02", title: "Hand-Sorted for Quality", body: "Each batch is hand-inspected. We reject anything that doesn't meet our grade — no blending, no fillers, no shortcuts." },
    { n: "03", title: "Packed Fresh for You", body: "Sealed within days of sorting and dispatched directly. From the estate to your kitchen in under 30 days." },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0e1a10", fontFamily: "'Georgia', serif", color: "#e8dcc8" }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-10 py-5">
        <span style={{ fontSize: 11, letterSpacing: "0.35em", fontFamily: "sans-serif", fontWeight: 700, color: "#c9a96e" }}>HIGROO</span>
        <div className="flex gap-8" style={{ fontFamily: "sans-serif", fontSize: 10, letterSpacing: "0.2em", color: "#e8dcc866" }}>
          {["RETAIL","WHOLESALE","ORDERS"].map(l => <span key={l} className="cursor-pointer">{l}</span>)}
        </div>
      </nav>

      {/* Opening Statement — full width */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-10 pt-10 pb-16" style={{ maxWidth: 900, margin: "0 auto", width: "100%" }}>
        <p style={{ fontSize: 10, letterSpacing: "0.5em", color: "#c9a96e", fontFamily: "sans-serif", marginBottom: 28 }}>
          KERALA, INDIA · SINCE THE FIRST HARVEST
        </p>
        <h1 style={{ fontSize: 62, lineHeight: 1.1, marginBottom: 28, color: "#e8dcc8" }}>
          Where does your<br />
          <em style={{ color: "#c9a96e" }}>spice come from?</em>
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.8, color: "#e8dcc899", fontFamily: "sans-serif", fontWeight: 300, marginBottom: 40, maxWidth: 600 }}>
          Most spices travel through five middlemen before they reach you. We've removed every single one. HIGROO connects Kerala's heritage estates directly to your home.
        </p>
        {/* Decorative map dot */}
        <div className="relative flex items-center justify-center" style={{ width: 140, height: 140, marginBottom: 32 }}>
          <div style={{ width: 140, height: 140, borderRadius: "50%", border: "1px solid #c9a96e33", position: "absolute" }} />
          <div style={{ width: 100, height: 100, borderRadius: "50%", border: "1px solid #c9a96e55", position: "absolute" }} />
          <div style={{ width: 60, height: 60, borderRadius: "50%", border: "1px solid #c9a96e", position: "absolute" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#c9a96e" }} />
          <div style={{ position: "absolute", top: 0, right: 10, fontFamily: "sans-serif", fontSize: 9, letterSpacing: "0.15em", color: "#c9a96e" }}>KERALA</div>
        </div>
      </section>

      {/* Journey Steps */}
      <section style={{ background: "#0a130b", padding: "60px 60px" }}>
        <div className="flex gap-12">
          {steps.map((step, i) => (
            <div key={step.n} className="flex-1" style={{ borderTop: "1px solid #c9a96e40", paddingTop: 28 }}>
              <p style={{ fontSize: 11, fontFamily: "sans-serif", letterSpacing: "0.3em", color: "#c9a96e66", marginBottom: 16 }}>{step.n}</p>
              <h3 style={{ fontSize: 22, marginBottom: 14, color: "#e8dcc8" }}>{step.title}</h3>
              <p style={{ fontSize: 13, lineHeight: 1.7, color: "#e8dcc866", fontFamily: "sans-serif" }}>{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products — presented as discoveries */}
      <section style={{ padding: "60px 60px", borderTop: "1px solid #c9a96e20" }}>
        <p style={{ fontSize: 10, letterSpacing: "0.5em", fontFamily: "sans-serif", color: "#c9a96e", marginBottom: 40, textAlign: "center" }}>
          OUR HARVEST — TWO EXCEPTIONAL SPICES
        </p>
        <div className="flex gap-10">
          {[
            { name: "Premium Green Cardamom", origin: "Idukki District, Kerala", flavour: "Sweet · Camphor · Floral", price: "From ₹1,999 / 100g", bg: "#1a3a2a", accent: "#4a7c59" },
            { name: "Malabar Black Pepper", origin: "Wayanad, Kerala", flavour: "Sharp · Woody · Citrus", price: "From ₹299 / 100g", bg: "#1a1208", accent: "#7c5a3a" },
          ].map(p => (
            <div key={p.name} className="flex-1" style={{ background: p.bg, padding: 36 }}>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p style={{ fontFamily: "sans-serif", fontSize: 10, letterSpacing: "0.3em", color: "#e8dcc866", marginBottom: 8 }}>{p.origin.toUpperCase()}</p>
                  <h3 style={{ fontSize: 26, lineHeight: 1.2, color: "#e8dcc8" }}>{p.name}</h3>
                </div>
                <div style={{ width: 48, height: 48, borderRadius: "50%", background: p.accent, opacity: 0.4 }} />
              </div>
              <p style={{ fontFamily: "sans-serif", fontSize: 12, letterSpacing: "0.2em", color: "#c9a96e", marginBottom: 20 }}>
                {p.flavour}
              </p>
              <div className="flex items-center justify-between mt-8" style={{ borderTop: "1px solid #ffffff15", paddingTop: 20 }}>
                <span style={{ fontSize: 20, color: "#c9a96e" }}>{p.price}</span>
                <button style={{ border: "1px solid #c9a96e66", color: "#c9a96e", padding: "10px 24px", fontSize: 10, letterSpacing: "0.2em", fontFamily: "sans-serif", background: "transparent" }}>
                  SHOP
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <div style={{ background: "#060e07", padding: "40px 60px", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #c9a96e20" }}>
        <p style={{ fontStyle: "italic", fontSize: 18, color: "#e8dcc880" }}>
          "The first honest spice brand from Kerala."
        </p>
        <button style={{ background: "#25D366", color: "#fff", padding: "14px 32px", fontSize: 11, letterSpacing: "0.15em", fontFamily: "sans-serif", border: "none" }}>
          ORDER ON WHATSAPP
        </button>
      </div>
    </div>
  );
}
