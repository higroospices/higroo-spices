export function EditorialLight() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#f5f0e8", fontFamily: "'Georgia', serif", color: "#1a1208" }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-12 py-7 border-b" style={{ borderColor: "#1a120820" }}>
        <span style={{ fontSize: 11, letterSpacing: "0.35em", fontFamily: "sans-serif", fontWeight: 700, color: "#1a1208" }}>HIGROO</span>
        <div className="flex gap-10" style={{ fontFamily: "sans-serif", fontSize: 11, letterSpacing: "0.15em", color: "#1a120866" }}>
          {["Retail Shop","Wholesale","My Orders"].map(l => <span key={l} className="cursor-pointer">{l.toUpperCase()}</span>)}
        </div>
        <div className="flex items-center gap-4">
          <span style={{ fontSize: 11, letterSpacing: "0.1em", fontFamily: "sans-serif", color: "#1a120866" }}>🛒 0</span>
        </div>
      </nav>

      {/* Giant Editorial Hero */}
      <section className="flex-1 flex flex-col justify-center px-12 pt-20 pb-10" style={{ maxWidth: 1400, margin: "0 auto", width: "100%" }}>
        <div className="flex items-start gap-16">
          {/* Left — huge type */}
          <div className="flex-1">
            <p style={{ fontSize: 11, letterSpacing: "0.5em", fontFamily: "sans-serif", color: "#8b7355", marginBottom: 32 }}>ISSUE №1 — KERALA HIGHLANDS COLLECTION</p>
            <h1 style={{ fontSize: 96, lineHeight: 0.9, letterSpacing: "-0.02em", marginBottom: 40, color: "#1a1208" }}>
              The<br />
              <em style={{ fontStyle: "italic", color: "#8b7355" }}>Essence</em><br />
              of Pure<br />Spice.
            </h1>
            <div className="flex items-start gap-8 mt-10">
              <div style={{ width: 1, background: "#1a120840", alignSelf: "stretch", minHeight: 80, flexShrink: 0 }} />
              <p style={{ fontSize: 16, lineHeight: 1.7, color: "#1a120880", fontFamily: "sans-serif", fontWeight: 300, maxWidth: 380 }}>
                Premium hand-picked green cardamom and Malabar black pepper. Sourced directly from heritage estates in Kerala for those who demand uncompromising authenticity.
              </p>
            </div>
            <div className="flex gap-6 mt-12">
              <button style={{ background: "#1a1208", color: "#f5f0e8", padding: "16px 40px", fontSize: 11, letterSpacing: "0.25em", fontFamily: "sans-serif", border: "none" }}>
                SHOP RETAIL
              </button>
              <button style={{ background: "transparent", color: "#1a1208", padding: "16px 40px", fontSize: 11, letterSpacing: "0.25em", fontFamily: "sans-serif", border: "1px solid #1a120840" }}>
                WHOLESALE
              </button>
            </div>
          </div>

          {/* Right — stacked product insets */}
          <div className="flex flex-col gap-4" style={{ width: 260, paddingTop: 60 }}>
            {/* Cardamom swatch */}
            <div style={{ background: "#2d5c3e", aspectRatio: "3/4", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 20, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: "30%", left: "50%", transform: "translate(-50%,-50%)", display: "flex", flexWrap: "wrap", gap: 4, opacity: 0.3, width: 160 }}>
                {Array.from({length:12}).map((_,i) => (
                  <div key={i} style={{ width: 10+(i%3)*5, height: 22+(i%4)*6, background:"#8fc99e", borderRadius:"40% 40% 50% 50%", transform:`rotate(${(i*47)%180}deg)` }} />
                ))}
              </div>
              <p style={{ color: "#f5f0e8", fontSize: 10, letterSpacing: "0.3em", fontFamily:"sans-serif", marginBottom: 4 }}>GREEN CARDAMOM</p>
              <p style={{ color: "#f5f0e888", fontSize: 12, fontFamily:"sans-serif" }}>From ₹1,999</p>
            </div>
            {/* Pepper swatch */}
            <div style={{ background: "#1a1208", aspectRatio: "3/4", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 20, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: "30%", left: "50%", transform: "translate(-50%,-50%)", display: "flex", flexWrap: "wrap", gap: 3, opacity: 0.25, width: 140 }}>
                {Array.from({length:16}).map((_,i) => (
                  <div key={i} style={{ width: 10+(i%3)*4, height: 10+(i%3)*4, background:"#5c4229", border:"1px solid #7c5a3a", borderRadius:"50%" }} />
                ))}
              </div>
              <p style={{ color: "#c9a96e", fontSize: 10, letterSpacing: "0.3em", fontFamily:"sans-serif", marginBottom: 4 }}>BLACK PEPPER</p>
              <p style={{ color: "#c9a96e88", fontSize: 12, fontFamily:"sans-serif" }}>From ₹299</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pull quote strip */}
      <div className="border-t border-b py-10 px-12 flex items-center justify-between" style={{ borderColor: "#1a120820" }}>
        <div style={{ width: 60, height: 1, background: "#1a120830" }} />
        <p style={{ fontStyle: "italic", fontSize: 20, color: "#8b7355", textAlign: "center", flex: 1, margin: "0 40px" }}>
          "The spice you grind today was growing in a Kerala forest a month ago."
        </p>
        <div style={{ width: 60, height: 1, background: "#1a120830" }} />
      </div>

      {/* Trust row */}
      <div className="flex justify-center gap-20 py-8 px-12" style={{ background: "#ede8de" }}>
        {[
          { n: "100%", label: "Natural — no additives" },
          { n: "2", label: "Spice varieties, done perfectly" },
          { n: "24h", label: "WhatsApp order response" },
        ].map(({ n, label }) => (
          <div key={n} className="text-center">
            <p style={{ fontSize: 36, fontStyle: "italic", color: "#8b7355", lineHeight: 1 }}>{n}</p>
            <p style={{ fontSize: 11, letterSpacing: "0.15em", fontFamily: "sans-serif", color: "#1a120866", marginTop: 6 }}>{label.toUpperCase()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
