export function SplitScreen() {
  return (
    <div className="min-h-screen bg-black flex flex-col" style={{ fontFamily: "'Georgia', serif" }}>
      {/* Nav */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-10 py-6">
        <span style={{ fontFamily: "sans-serif", letterSpacing: "0.25em", fontSize: 13, color: "#c9a96e", fontWeight: 700 }}>HIGROO</span>
        <div style={{ fontFamily: "sans-serif", fontSize: 11, letterSpacing: "0.2em", color: "#c9a96e88" }} className="flex gap-8">
          {["RETAIL SHOP","WHOLESALE","MY ORDERS"].map(l => <span key={l} className="cursor-pointer hover:text-amber-400 transition-colors" style={{ color: "#c9a96e88" }}>{l}</span>)}
        </div>
        <button style={{ border: "1px solid #c9a96e", color: "#c9a96e", padding: "8px 20px", fontSize: 10, letterSpacing: "0.2em", fontFamily: "sans-serif" }}>
          ORDER VIA WHATSAPP
        </button>
      </nav>

      {/* Two-Panel Hero */}
      <div className="flex flex-1 relative" style={{ minHeight: "100vh" }}>
        {/* Left Panel — Cardamom */}
        <div className="relative flex-1 flex flex-col items-center justify-end pb-20 overflow-hidden group cursor-pointer">
          <div className="absolute inset-0" style={{
            background: "linear-gradient(135deg, #1a3a2a 0%, #0d1f13 40%, #050d07 100%)"
          }} />
          {/* Decorative circle */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20"
            style={{ width: 340, height: 340, background: "radial-gradient(circle, #4a7c59 0%, transparent 70%)" }} />
          {/* Spice visual */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-wrap gap-3 opacity-40" style={{ width: 280 }}>
            {Array.from({ length: 18 }).map((_, i) => (
              <div key={i} className="rounded-full" style={{
                width: 14 + (i % 3) * 6,
                height: 28 + (i % 4) * 8,
                background: "#5a9e6f",
                transform: `rotate(${(i * 37) % 180}deg)`,
                borderRadius: "40% 40% 50% 50%"
              }} />
            ))}
          </div>
          <div className="relative z-10 text-center">
            <p style={{ color: "#c9a96e", fontSize: 10, letterSpacing: "0.4em", fontFamily: "sans-serif", marginBottom: 12 }}>KERALA HIGHLANDS</p>
            <h2 style={{ fontSize: 42, lineHeight: 1.1, color: "#fff", marginBottom: 16, fontStyle: "italic" }}>
              Premium<br />Green Cardamom
            </h2>
            <p style={{ color: "#ffffff80", fontSize: 13, fontFamily: "sans-serif", marginBottom: 28, letterSpacing: "0.05em" }}>
              From ₹1,999 / 100g
            </p>
            <button style={{
              border: "1px solid #c9a96e66", color: "#c9a96e", padding: "12px 32px",
              fontSize: 10, letterSpacing: "0.25em", fontFamily: "sans-serif", background: "transparent"
            }}>
              SHOP NOW
            </button>
          </div>
        </div>

        {/* Center Divider with Brand */}
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center justify-center" style={{ width: 120 }}>
          <div style={{ width: 1, flex: 1, background: "linear-gradient(to bottom, transparent, #c9a96e44, #c9a96e, #c9a96e44, transparent)" }} />
          <div style={{ padding: "20px 0", writingMode: "vertical-rl", textOrientation: "mixed", transform: "rotate(180deg)" }}>
            <span style={{ color: "#c9a96e", fontSize: 10, letterSpacing: "0.4em", fontFamily: "sans-serif" }}>HIGROO SPICES</span>
          </div>
          <div style={{ width: 1, flex: 1, background: "linear-gradient(to bottom, transparent, #c9a96e44, #c9a96e, #c9a96e44, transparent)" }} />
        </div>

        {/* Right Panel — Pepper */}
        <div className="relative flex-1 flex flex-col items-center justify-end pb-20 overflow-hidden group cursor-pointer">
          <div className="absolute inset-0" style={{
            background: "linear-gradient(225deg, #2a1a0d 0%, #1a1008 40%, #0d0804 100%)"
          }} />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15"
            style={{ width: 340, height: 340, background: "radial-gradient(circle, #7c5a3a 0%, transparent 70%)" }} />
          {/* Pepper visual */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-wrap gap-2 opacity-35" style={{ width: 260 }}>
            {Array.from({ length: 22 }).map((_, i) => (
              <div key={i} className="rounded-full" style={{
                width: 12 + (i % 3) * 4,
                height: 12 + (i % 3) * 4,
                background: "#3d2c1a",
                border: "1px solid #5c4229",
                borderRadius: "50%"
              }} />
            ))}
          </div>
          <div className="relative z-10 text-center">
            <p style={{ color: "#c9a96e", fontSize: 10, letterSpacing: "0.4em", fontFamily: "sans-serif", marginBottom: 12 }}>MALABAR COAST</p>
            <h2 style={{ fontSize: 42, lineHeight: 1.1, color: "#fff", marginBottom: 16, fontStyle: "italic" }}>
              Malabar<br />Black Pepper
            </h2>
            <p style={{ color: "#ffffff80", fontSize: 13, fontFamily: "sans-serif", marginBottom: 28, letterSpacing: "0.05em" }}>
              From ₹299 / 100g
            </p>
            <button style={{
              border: "1px solid #c9a96e66", color: "#c9a96e", padding: "12px 32px",
              fontSize: 10, letterSpacing: "0.25em", fontFamily: "sans-serif", background: "transparent"
            }}>
              SHOP NOW
            </button>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="flex justify-center gap-16 py-8 border-t" style={{ borderColor: "#c9a96e22", background: "#0a0a0a" }}>
        {["Origin Guaranteed","Hand-Sorted","Naturally Processed"].map(t => (
          <span key={t} style={{ color: "#c9a96e88", fontSize: 10, letterSpacing: "0.3em", fontFamily: "sans-serif" }}>{t.toUpperCase()}</span>
        ))}
      </div>
    </div>
  );
}
