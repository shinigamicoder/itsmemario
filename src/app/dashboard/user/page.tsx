"use client";
import Link from "next/link";
import { useState } from "react";

const products = [
    { id: 1, name: "Air Max Sneakers", price: 129.99, img: "👟", cat: "Footwear", rating: 4.8, reviews: 234, badge: "Best Seller" },
    { id: 2, name: "Smart Watch Pro", price: 299.99, img: "⌚", cat: "Electronics", rating: 4.9, reviews: 189, badge: "New" },
    { id: 3, name: "Leather Jacket", price: 199.99, img: "🧥", cat: "Clothing", rating: 4.7, reviews: 156, badge: "" },
    { id: 4, name: "Sunglasses Elite", price: 89.99, img: "🕶️", cat: "Accessories", rating: 4.6, reviews: 98, badge: "Sale" },
    { id: 5, name: "Running Shorts", price: 49.99, img: "🩳", cat: "Clothing", rating: 4.5, reviews: 312, badge: "" },
    { id: 6, name: "Wireless Earbuds", price: 149.99, img: "🎧", cat: "Electronics", rating: 4.9, reviews: 445, badge: "Hot" },
];

const categories = ["All", "Electronics", "Clothing", "Footwear", "Accessories"];

export default function UserDashboard() {
    const [cart, setCart] = useState<number[]>([]);
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");
    const [added, setAdded] = useState<number | null>(null);

    const filtered = products.filter(p =>
        (filter === "All" || p.cat === filter) &&
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    const addToCart = (id: number) => {
        setCart(c => [...c, id]);
        setAdded(id);
        setTimeout(() => setAdded(null), 1200);
    };

    return (
        <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
            {/* Nav */}
            <nav style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)", padding: "0 40px", display: "flex", alignItems: "center", height: 64, gap: 20 }}>
                <Link href="/" style={{ fontSize: 20 }}>🎮</Link>
                <span style={{ fontWeight: 700, fontSize: 18, background: "linear-gradient(90deg,#6c63ff,#ff6584)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Mario Store</span>
                <div style={{ marginLeft: "auto", display: "flex", gap: 16, alignItems: "center" }}>
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 10, padding: "8px 16px", color: "var(--text)", fontSize: 14, width: 220, outline: "none" }} />
                    <div style={{ background: "var(--primary)", borderRadius: 10, padding: "8px 20px", fontSize: 14, fontWeight: 600, cursor: "pointer", position: "relative" }}>
                        🛒 Cart
                        {cart.length > 0 && <span style={{ position: "absolute", top: -6, right: -6, background: "#ff6584", borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800 }}>{cart.length}</span>}
                    </div>
                </div>
            </nav>

            {/* Hero Banner */}
            <div style={{ background: "linear-gradient(135deg,#1a1830,#0f1a2e)", borderBottom: "1px solid var(--border)", padding: "48px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                    <p style={{ color: "var(--primary)", fontSize: 13, textTransform: "uppercase", letterSpacing: 3, marginBottom: 12 }}>Spring Collection 2024</p>
                    <h1 style={{ fontSize: 42, fontWeight: 800, lineHeight: 1.15, marginBottom: 16 }}>Shop the Latest<br /><span style={{ background: "linear-gradient(90deg,#6c63ff,#4facfe)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Trending Items</span></h1>
                    <p style={{ color: "var(--text-muted)", fontSize: 16, marginBottom: 24 }}>Free shipping on orders over $75</p>
                    <div style={{ display: "flex", gap: 12 }}>
                        <div style={{ background: "var(--primary)", borderRadius: 10, padding: "12px 28px", fontWeight: 700, cursor: "pointer" }}>Shop Now</div>
                        <div style={{ border: "1px solid var(--border)", borderRadius: 10, padding: "12px 28px", fontWeight: 600, cursor: "pointer", color: "var(--text-muted)" }}>View Deals</div>
                    </div>
                </div>
                <div style={{ fontSize: 120, opacity: 0.8, userSelect: "none" }}>🛍️</div>
            </div>

            {/* Categories */}
            <div style={{ padding: "24px 40px 0", display: "flex", gap: 10 }}>
                {categories.map(c => (
                    <button key={c} onClick={() => setFilter(c)} style={{ background: filter === c ? "var(--primary)" : "var(--surface2)", border: `1px solid ${filter === c ? "var(--primary)" : "var(--border)"}`, borderRadius: 20, padding: "8px 20px", color: "var(--text)", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}>{c}</button>
                ))}
            </div>

            {/* Products Grid */}
            <div style={{ padding: "24px 40px 60px", display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 20 }}>
                {filtered.map(p => (
                    <div key={p.id} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 18, overflow: "hidden", transition: "all 0.3s", }}>
                        <div style={{ background: "linear-gradient(135deg,var(--surface2),var(--bg))", height: 160, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, position: "relative" }}>
                            {p.img}
                            {p.badge && <span style={{ position: "absolute", top: 12, right: 12, background: p.badge === "Sale" ? "#ff6584" : p.badge === "New" ? "#00d9a3" : p.badge === "Hot" ? "#ffd166" : "var(--primary)", color: "#000", padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 800 }}>{p.badge}</span>}
                        </div>
                        <div style={{ padding: "18px 20px" }}>
                            <p style={{ color: "var(--text-muted)", fontSize: 12, marginBottom: 4 }}>{p.cat}</p>
                            <h3 style={{ fontWeight: 700, fontSize: 17, marginBottom: 6 }}>{p.name}</h3>
                            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
                                <span style={{ color: "#ffd166" }}>★ {p.rating}</span>
                                <span style={{ color: "var(--text-muted)", fontSize: 13 }}>({p.reviews})</span>
                            </div>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <span style={{ fontSize: 22, fontWeight: 800, color: "var(--primary)" }}>${p.price}</span>
                                <button onClick={() => addToCart(p.id)} style={{ background: added === p.id ? "var(--green)" : "var(--primary)", border: "none", borderRadius: 10, padding: "10px 18px", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: 13, transition: "all 0.3s" }}>
                                    {added === p.id ? "✓ Added!" : "+ Cart"}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Back */}
            <div style={{ textAlign: "center", padding: "0 0 40px" }}>
                <Link href="/" style={{ color: "var(--text-muted)", fontSize: 14 }}>← Back to Home</Link>
            </div>
        </div>
    );
}
