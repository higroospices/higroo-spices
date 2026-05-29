const products = [
  {
    id: "cardamom",
    name: "Premium Green Cardamom",
    tag: "BESTSELLER",
    tagline: "Bold pods from Idukki, Kerala",
    prices: [
      { size: "100g", price: 1999 },
      { size: "250g", price: 4299, badge: "Popular" },
      { size: "500g", price: 7999 },
      { size: "1kg",  price: 14999, badge: "Best Value" },
    ],
    review: 4.9,
    reviews: 214,
    accent: "#4a7c59",
    bg: "#131f16",
    tagColor: "#4a7c59",
  },
  {
    id: "pepper",
    name: "Malabar Black Pepper",
    tag: "CHEF'S PICK",
    tagline: "Sharp, dense peppercorns from Wayanad",
    prices: [
      { size: "100g", price: 299 },
      { size: "250g", price: 649, badge: "Popular" },
      { size: "500g", price: 1199 },
      { size: "1kg",  price: 2199, badge: "Best Value" },
    ],
    review: 4.8,
    reviews: 187,
    accent: "#7c5a3a",
    bg: "#1a1208",
    tagColor: "#c9a96e",
  },
];

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

import { useState } from "react";

export function CommerceFirst() {
  const [sizes, setSizes] = useState<Record<string, number>>({ cardamom: 1, pepper: 1 });

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0c0c0c", fontFamily: "sans-serif", color: "#e8dcc8" }}>
      {/* Announcement bar */}
      <div style={{ background: "#c9a96e", color: "#0c0c0c", textAlign: "center", padding: "10px", fontSize: 11, letterSpacing: "0.3em", fontWeight: 700 }}>
        🌿 FREE SHIPPING ON ORDERS ABOVE ₹2,000 · USE CODE HIGROO10 FOR 10% OFF
      </div>

      {/* Nav */}
      <nav className="flex items-center justify-between px-10 py-4 border-b" style={{ borderColor: "#ffffff15" }}>
        <span style={{ fontSize: 11, letterSpacing: "0.35em", fontWeight: 700, color: "#c9a96e" }}>HIGROO SPICES</span>
        <div className="flex gap-8" style={{ fontSize: 11, letterSpacing: "0.15em", color: "#e8dcc877" }}>
          {["RETAIL SHOP","WHOLESALE","MY ORDERS"].map(l => <span key={l} className="cursor-pointer">{l}</span>)}
        </div>
        <div className="flex items-center gap-4">
          <button style={{ background: "#25D366", color: "#fff", padding: "8px 16px", fontSize: 10, letterSpacing: "0.15em", border: "none" }}>
            📱 WHATSAPP ORDER
          </button>
          <span style={{ fontSize: 11, color: "#c9a96e" }}>🛒 0</span>
        </div>
      </nav>

      {/* Hero — very compact, text only */}
      <div className="text-center" style={{ padding: "36px 20px 28px", borderBottom: "1px solid #ffffff10" }}>
        <p style={{ fontSize: 10, letterSpacing: "0.4em", color: "#c9a96e88", marginBottom: 10 }}>DIRECT FROM KERALA ESTATES</p>
        <h1 style={{ fontSize: 42, lineHeight: 1.1, fontFamily: "'Georgia', serif", marginBottom: 14 }}>
          Premium Spices. <em style={{ color: "#c9a96e" }}>Direct Prices.</em>
        </h1>
        <p style={{ fontSize: 13, color: "#e8dcc866", lineHeight: 1.6, maxWidth: 500, margin: "0 auto" }}>
          No middlemen, no markup. Green cardamom from ₹1,999 · Black pepper from ₹299.
        </p>
      </div>

      {/* Product Cards — main real estate */}
      <section style={{ padding: "32px 48px", flex: 1 }}>
        <div className="flex gap-6">
          {products.map(p => {
            const activeIdx = sizes[p.id] ?? 1;
            const activePrice = p.prices[activeIdx];
            return (
              <div key={p.id} className="flex-1 flex flex-col" style={{ background: p.bg, border: "1px solid #ffffff12" }}>
                {/* Product color swatch header */}
                <div style={{ height: 200, background: `linear-gradient(135deg, ${p.accent}33 0%, ${p.accent}11 100%)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  <span style={{ fontSize: 80, opacity: 0.15 }}>{p.id === "cardamom" ? "🌿" : "⚫"}</span>
                  <span style={{ position: "absolute", top: 12, left: 12, background: p.tagColor, color: "#0c0c0c", fontSize: 9, letterSpacing: "0.25em", padding: "4px 10px", fontWeight: 700 }}>
                    {p.tag}
                  </span>
                  {/* Stars */}
                  <div style={{ position: "absolute", bottom: 12, right: 12, display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ color: "#c9a96e", fontSize: 13 }}>{"★".repeat(5)}</span>
                    <span style={{ color: "#e8dcc877", fontSize: 11 }}>{p.review} ({p.reviews})</span>
                  </div>
                </div>

                <div style={{ padding: "20px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <p style={{ fontSize: 10, color: "#e8dcc855", letterSpacing: "0.15em", marginBottom: 6 }}>{p.tagline.toUpperCase()}</p>
                  <h2 style={{ fontSize: 22, fontFamily: "'Georgia', serif", marginBottom: 16, lineHeight: 1.2 }}>{p.name}</h2>

                  {/* Size selector */}
                  <p style={{ fontSize: 10, letterSpacing: "0.2em", color: "#e8dcc866", marginBottom: 10 }}>SELECT SIZE</p>
                  <div className="flex gap-2 flex-wrap mb-5">
                    {p.prices.map((sz, i) => (
                      <button
                        key={sz.size}
                        onClick={() => setSizes(prev => ({ ...prev, [p.id]: i }))}
                        style={{
                          padding: "7px 14px",
                          fontSize: 11,
                          border: activeIdx === i ? `1px solid ${p.tagColor}` : "1px solid #ffffff22",
                          background: activeIdx === i ? p.tagColor : "transparent",
                          color: activeIdx === i ? "#0c0c0c" : "#e8dcc877",
                          fontWeight: activeIdx === i ? 700 : 400,
                          cursor: "pointer",
                          position: "relative",
                        }}
                      >
                        {sz.size}
                        {sz.badge && (
                          <span style={{ position: "absolute", top: -8, right: -4, fontSize: 7, background: "#c9a96e", color: "#0c0c0c", padding: "1px 4px", fontWeight: 700 }}>
                            {sz.badge}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-3 mb-6">
                    <span style={{ fontSize: 30, color: "#c9a96e", fontFamily: "'Georgia', serif" }}>{fmt(activePrice.price)}</span>
                    <span style={{ fontSize: 13, color: "#e8dcc855" }}>/ {activePrice.size}</span>
                  </div>

                  <div className="flex gap-3 mt-auto">
                    <button style={{ flex: 1, background: "#c9a96e", color: "#0c0c0c", padding: "14px", fontSize: 11, letterSpacing: "0.2em", fontWeight: 700, border: "none", cursor: "pointer" }}>
                      ADD TO CART
                    </button>
                    <button style={{ background: "#25D366", color: "#fff", padding: "14px 16px", fontSize: 12, border: "none", cursor: "pointer" }}>
                      📱
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trust + Coupon strip */}
      <div style={{ background: "#111", borderTop: "1px solid #ffffff10", padding: "20px 48px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div className="flex gap-12">
          {[
            { icon: "✓", text: "No middlemen" },
            { icon: "✓", text: "Direct from Kerala estates" },
            { icon: "✓", text: "WhatsApp support 9AM–9PM" },
            { icon: "✓", text: "COD available" },
          ].map(({ icon, text }) => (
            <span key={text} style={{ fontSize: 12, color: "#e8dcc877", letterSpacing: "0.05em" }}>
              <span style={{ color: "#4a7c59", marginRight: 6 }}>{icon}</span>{text}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <input
            placeholder="Coupon code"
            style={{ background: "#1a1a1a", border: "1px solid #ffffff22", color: "#e8dcc8", padding: "8px 14px", fontSize: 12, width: 140 }}
          />
          <button style={{ background: "transparent", border: "1px solid #c9a96e", color: "#c9a96e", padding: "8px 16px", fontSize: 11, letterSpacing: "0.15em" }}>
            APPLY
          </button>
        </div>
      </div>
    </div>
  );
}
