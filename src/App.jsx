import { useState, useEffect } from "react";

const DEFAULT_DATA = {
  site: {
    name: "Verdant & Co.",
    tagline: "Crafting Living Landscapes",
    phone: "(555) 012-3456",
    email: "hello@verdantco.com",
    address: "142 Elmwood Ave, Portland, OR 97201",
  },
  hero: {
    headline: "Where Earth Becomes Art",
    subheadline: "Award-winning landscape design and installation for homes that deserve something extraordinary.",
    cta: "Explore Our Work",
    ctaSecondary: "Get a Free Quote",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80",
  },
  about: {
    headline: "Rooted in craft, grown with care",
    body: "Verdant & Co. was founded in 2009 by Marcus and Lena Torres, two landscape architects who believed that outdoor spaces should feel as intentional as the finest interiors. Over 15 years, we've transformed hundreds of properties across the Pacific Northwest — from intimate courtyard gardens to sweeping estate grounds.\n\nEvery project begins with listening. We study how you live, how light moves across your land, and what the soil wants to grow. Then we design something that couldn't exist anywhere else.",
    stat1_value: "500+",
    stat1_label: "Projects Completed",
    stat2_value: "15",
    stat2_label: "Years of Craft",
    stat3_value: "12",
    stat3_label: "Design Awards",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80",
  },
  services: [
    { id: 1, icon: "🌿", title: "Landscape Design", description: "Full-service design from concept to blueprint. We create master plans that balance beauty, ecology, and your lifestyle.", price: "Starting at $1,200" },
    { id: 2, icon: "🏡", title: "Hardscape & Patios", description: "Stone pathways, terraced walls, pergolas, and outdoor living spaces built to last generations.", price: "Starting at $3,500" },
    { id: 3, icon: "🌸", title: "Planting & Installation", description: "Seasonal plantings, native species gardens, ornamental beds, and living walls installed by skilled horticulturists.", price: "Starting at $800" },
    { id: 4, icon: "💧", title: "Irrigation Systems", description: "Smart drip and spray systems designed for efficiency — water less, grow more.", price: "Starting at $950" },
    { id: 5, icon: "✂️", title: "Maintenance Programs", description: "Weekly, bi-weekly, or seasonal care packages to keep your landscape at peak health year-round.", price: "Starting at $180/mo" },
    { id: 6, icon: "🌳", title: "Tree Services", description: "Certified arborists for pruning, shaping, removal, and tree health assessments.", price: "Starting at $350" },
  ],
  testimonials: [
    { id: 1, name: "Claire & Tom Hendricks", location: "Lake Oswego, OR", quote: "Verdant turned our weedy backyard into the most beautiful thing I've ever owned. Every single guest asks who did our garden." },
    { id: 2, name: "Stefan Bauer", location: "Portland, OR", quote: "The attention to detail is unmatched. They even accounted for where the afternoon shadow falls in summer. Incredible." },
    { id: 3, name: "Maya Rodriguez", location: "Beaverton, OR", quote: "From design to installation in six weeks. Professional, creative, and genuinely passionate about what they do." },
  ],
};

function useCMS() {
  const [data, setData] = useState(() => JSON.parse(JSON.stringify(DEFAULT_DATA)));

  const updateData = (path, value) => {
    setData(prev => {
      const next = JSON.parse(JSON.stringify(prev));
      const keys = path.split(".");
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) {
        if (keys[i].includes("[")) {
          const [key, idx] = keys[i].replace("]", "").split("[");
          obj = obj[key][parseInt(idx)];
        } else {
          obj = obj[keys[i]];
        }
      }
      const lastKey = keys[keys.length - 1];
      if (lastKey.includes("[")) {
        const [key, idx] = lastKey.replace("]", "").split("[");
        obj[key][parseInt(idx)] = value;
      } else {
        obj[lastKey] = value;
      }
      return next;
    });
  };

  const addService = () => {
    setData(prev => {
      const next = JSON.parse(JSON.stringify(prev));
      next.services.push({ id: Date.now(), icon: "🌱", title: "New Service", description: "Service description here.", price: "Starting at $0" });
      return next;
    });
  };

  const removeService = (id) => {
    setData(prev => {
      const next = JSON.parse(JSON.stringify(prev));
      next.services = next.services.filter(s => s.id !== id);
      return next;
    });
  };

  return { data, updateData, addService, removeService };
}

function Nav({ data, activePage, setActivePage, adminMode, setAdminMode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: scrolled ? "rgba(10,18,10,0.97)" : "transparent", backdropFilter: scrolled ? "blur(12px)" : "none", transition: "background 0.4s", borderBottom: scrolled ? "1px solid rgba(134,187,104,0.15)" : "none" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <div onClick={() => setActivePage("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#86bb68,#4a8c2a)", borderRadius: "50% 20% 50% 20%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌿</div>
          <span style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 22, fontWeight: 700, color: "#f0ede8", letterSpacing: "-0.02em" }}>{data.site.name}</span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {["Home","About","Services","Contact"].map(link => (
            <button key={link} onClick={() => setActivePage(link.toLowerCase())} style={{ background: "none", border: "none", borderBottom: activePage === link.toLowerCase() ? "1px solid #86bb68" : "1px solid transparent", cursor: "pointer", color: activePage === link.toLowerCase() ? "#86bb68" : "rgba(240,237,232,0.75)", fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", padding: "8px 16px", transition: "color 0.2s" }}>{link}</button>
          ))}
          <button onClick={() => setAdminMode(!adminMode)} style={{ marginLeft: 16, padding: "8px 18px", borderRadius: 4, background: adminMode ? "#86bb68" : "transparent", border: "1px solid #86bb68", color: adminMode ? "#0a120a" : "#86bb68", fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}>{adminMode ? "← Exit Admin" : "Admin"}</button>
        </div>
      </div>
    </nav>
  );
}

function ServiceCard({ service }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={{ background: hovered ? "rgba(134,187,104,0.08)" : "rgba(255,255,255,0.03)", border: `1px solid ${hovered ? "rgba(134,187,104,0.35)" : "rgba(255,255,255,0.08)"}`, borderRadius: 8, padding: "32px 28px", transition: "all 0.3s", transform: hovered ? "translateY(-4px)" : "none" }}>
      <div style={{ fontSize: 36, marginBottom: 16 }}>{service.icon}</div>
      <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, color: "#f0ede8", margin: "0 0 12px", fontWeight: 700 }}>{service.title}</h3>
      <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 15, color: "rgba(240,237,232,0.65)", lineHeight: 1.65, margin: "0 0 20px" }}>{service.description}</p>
      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#86bb68", fontWeight: 600 }}>{service.price}</div>
    </div>
  );
}

function HomePage({ data, setActivePage }) {
  return (
    <div>
      <style>{`@keyframes pulse{0%,100%{opacity:.4}50%{opacity:1}}`}</style>
      <section style={{ position: "relative", height: "100vh", minHeight: 600, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${data.hero.image})`, backgroundSize: "cover", backgroundPosition: "center", transform: "scale(1.05)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom,rgba(10,18,10,0.55) 0%,rgba(10,18,10,0.2) 50%,rgba(10,18,10,0.8) 100%)" }} />
        <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", textAlign: "center", padding: "0 24px" }}>
          <div style={{ display: "inline-block", border: "1px solid rgba(134,187,104,0.4)", borderRadius: 2, padding: "6px 20px", marginBottom: 28, color: "#86bb68", fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase" }}>Landscape Design + Installation</div>
          <h1 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "clamp(48px,8vw,96px)", fontWeight: 700, color: "#f0ede8", lineHeight: 1.05, letterSpacing: "-0.03em", maxWidth: 900, margin: "0 0 24px" }}>{data.hero.headline}</h1>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(16px,2vw,20px)", color: "rgba(240,237,232,0.8)", maxWidth: 560, lineHeight: 1.65, margin: "0 0 48px" }}>{data.hero.subheadline}</p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
            <button onClick={() => setActivePage("services")} style={{ padding: "16px 40px", background: "#86bb68", border: "none", borderRadius: 4, color: "#0a120a", fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>{data.hero.cta}</button>
            <button onClick={() => setActivePage("contact")} style={{ padding: "16px 40px", background: "transparent", border: "1px solid rgba(240,237,232,0.5)", borderRadius: 4, color: "#f0ede8", fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 500, cursor: "pointer" }}>{data.hero.ctaSecondary}</button>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: "rgba(240,237,232,0.5)", fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase" }}>
          <span>Scroll</span>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom,rgba(134,187,104,0.6),transparent)", animation: "pulse 2s infinite" }} />
        </div>
      </section>

      <section style={{ background: "#0f1f0f", borderBottom: "1px solid rgba(134,187,104,0.12)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "32px", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 24 }}>
          {[{ v: data.about.stat1_value, l: data.about.stat1_label },{ v: data.about.stat2_value + " yrs", l: data.about.stat2_label },{ v: data.about.stat3_value, l: data.about.stat3_label },{ v: "5★", l: "Average Rating" }].map((s, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 42, fontWeight: 700, color: "#86bb68", lineHeight: 1 }}>{s.v}</div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(240,237,232,0.5)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 6 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#0a120a", padding: "96px 32px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ color: "#86bb68", fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase" }}>What We Do</span>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(36px,5vw,56px)", color: "#f0ede8", margin: "12px 0 0", fontWeight: 700 }}>Our Services</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
            {data.services.slice(0, 3).map(s => <ServiceCard key={s.id} service={s} />)}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <button onClick={() => setActivePage("services")} style={{ padding: "14px 36px", background: "transparent", border: "1px solid rgba(134,187,104,0.4)", borderRadius: 4, color: "#86bb68", fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>View All Services →</button>
          </div>
        </div>
      </section>

      <section style={{ background: "#0f1f0f", padding: "96px 32px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span style={{ color: "#86bb68", fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase" }}>Kind Words</span>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(32px,4vw,48px)", color: "#f0ede8", margin: "12px 0 0", fontWeight: 700 }}>What Clients Say</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24 }}>
            {data.testimonials.map(t => (
              <div key={t.id} style={{ background: "rgba(134,187,104,0.05)", border: "1px solid rgba(134,187,104,0.12)", borderRadius: 8, padding: 32 }}>
                <div style={{ fontSize: 28, color: "#86bb68", marginBottom: 16, fontFamily: "Georgia" }}>"</div>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 16, color: "rgba(240,237,232,0.85)", lineHeight: 1.7, margin: "0 0 24px", fontStyle: "italic" }}>{t.quote}</p>
                <div style={{ borderTop: "1px solid rgba(134,187,104,0.15)", paddingTop: 16 }}>
                  <div style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, color: "#f0ede8", fontSize: 14 }}>{t.name}</div>
                  <div style={{ fontFamily: "'DM Sans',sans-serif", color: "#86bb68", fontSize: 13, marginTop: 2 }}>{t.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "linear-gradient(135deg,#1a3a1a,#0a120a)", padding: "80px 32px", borderTop: "1px solid rgba(134,187,104,0.15)", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(32px,4vw,52px)", color: "#f0ede8", marginBottom: 20, fontWeight: 700 }}>Ready to transform your outdoor space?</h2>
        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 18, color: "rgba(240,237,232,0.7)", marginBottom: 40, lineHeight: 1.6 }}>Free consultations. No pressure. Just good design.</p>
        <button onClick={() => setActivePage("contact")} style={{ padding: "18px 52px", background: "#86bb68", border: "none", borderRadius: 4, color: "#0a120a", fontFamily: "'DM Sans',sans-serif", fontSize: 16, fontWeight: 700, cursor: "pointer" }}>Book a Free Consultation</button>
      </section>
    </div>
  );
}

function AboutPage({ data }) {
  return (
    <div style={{ background: "#0a120a", paddingTop: 72 }}>
      <section style={{ position: "relative", height: 400, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${data.about.image})`, backgroundSize: "cover", backgroundPosition: "center" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom,rgba(10,18,10,0.5),rgba(10,18,10,0.85))" }} />
        <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", justifyContent: "flex-end", height: "100%", padding: "48px 64px" }}>
          <span style={{ color: "#86bb68", fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>Our Story</span>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(36px,5vw,64px)", color: "#f0ede8", margin: 0, fontWeight: 700, maxWidth: 700 }}>{data.about.headline}</h1>
        </div>
      </section>
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
        <div>
          {data.about.body.split("\n\n").map((para, i) => (
            <p key={i} style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 17, color: "rgba(240,237,232,0.8)", lineHeight: 1.8, marginBottom: 24 }}>{para}</p>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
          {[{ v: data.about.stat1_value, l: data.about.stat1_label },{ v: data.about.stat2_value, l: data.about.stat2_label },{ v: data.about.stat3_value, l: data.about.stat3_label },{ v: "100%", l: "Client Satisfaction" }].map((s, i) => (
            <div key={i} style={{ background: i % 2 === 0 ? "rgba(134,187,104,0.08)" : "rgba(134,187,104,0.04)", border: "1px solid rgba(134,187,104,0.12)", padding: "40px 24px", textAlign: "center" }}>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 48, fontWeight: 700, color: "#86bb68" }}>{s.v}</div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "rgba(240,237,232,0.55)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 8 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>
      <section style={{ background: "#0f1f0f", padding: "80px 32px", borderTop: "1px solid rgba(134,187,104,0.1)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 40, color: "#f0ede8", textAlign: "center", marginBottom: 56, fontWeight: 700 }}>Our Values</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 32 }}>
            {[{ icon:"🌱", title:"Ecological Sensitivity", text:"We work with nature's logic, choosing native species and sustainable practices in every project." },{ icon:"🎨", title:"Design Integrity", text:"Beautiful work requires restraint. We believe in designing to last, not just to impress." },{ icon:"🤝", title:"Partnership", text:"Your outdoor space is personal. We listen deeply before we propose a single plant." },{ icon:"⏳", title:"Long-Term Thinking", text:"A great landscape matures. We design for how your garden will look in 10 years, not just next spring." }].map((v, i) => (
              <div key={i} style={{ textAlign: "center", padding: 24 }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{v.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, color: "#f0ede8", margin: "0 0 12px" }}>{v.title}</h3>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 15, color: "rgba(240,237,232,0.6)", lineHeight: 1.65 }}>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ServicesPage({ data, setActivePage }) {
  return (
    <div style={{ background: "#0a120a", paddingTop: 72 }}>
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px" }}>
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <span style={{ color: "#86bb68", fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase" }}>What We Offer</span>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(40px,6vw,72px)", color: "#f0ede8", margin: "12px 0 16px", fontWeight: 700 }}>Our Services</h1>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 18, color: "rgba(240,237,232,0.6)", maxWidth: 520, margin: "0 auto" }}>From first sketch to final stone, we handle everything.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24 }}>
          {data.services.map(s => <ServiceCard key={s.id} service={s} />)}
        </div>
      </section>
      <section style={{ background: "#0f1f0f", padding: "80px 32px", borderTop: "1px solid rgba(134,187,104,0.1)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 40, color: "#f0ede8", textAlign: "center", marginBottom: 64, fontWeight: 700 }}>How It Works</h2>
          {[{ n:"01", title:"Free Consultation", text:"We visit your property, discuss your vision, and assess the site conditions." },{ n:"02", title:"Design Proposal", text:"We deliver a detailed design plan with plant lists, materials, and phased pricing." },{ n:"03", title:"Installation", text:"Our skilled crew brings the design to life with precision and care." },{ n:"04", title:"Aftercare", text:"We follow up and offer ongoing maintenance to protect your investment." }].map((step, i) => (
            <div key={i} style={{ display: "flex", gap: 32, padding: "40px 0", borderBottom: i < 3 ? "1px solid rgba(134,187,104,0.1)" : "none" }}>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 64, fontWeight: 700, color: "rgba(134,187,104,0.2)", lineHeight: 1, minWidth: 80 }}>{step.n}</div>
              <div>
                <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, color: "#f0ede8", margin: "0 0 10px" }}>{step.title}</h3>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 16, color: "rgba(240,237,232,0.65)", lineHeight: 1.65, margin: 0 }}>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section style={{ padding: "64px 32px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 36, color: "#f0ede8", marginBottom: 24, fontWeight: 700 }}>Ready to get started?</h2>
        <button onClick={() => setActivePage("contact")} style={{ padding: "16px 44px", background: "#86bb68", border: "none", borderRadius: 4, color: "#0a120a", fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>Request a Free Quote</button>
      </section>
    </div>
  );
}

function ContactPage({ data }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const inputStyle = { width: "100%", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(134,187,104,0.2)", borderRadius: 4, padding: "14px 16px", color: "#f0ede8", fontFamily: "'DM Sans',sans-serif", fontSize: 15, outline: "none", boxSizing: "border-box" };

  return (
    <div style={{ background: "#0a120a", paddingTop: 72 }}>
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 80 }}>
        <div>
          <span style={{ color: "#86bb68", fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase" }}>Get In Touch</span>
          <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(36px,5vw,60px)", color: "#f0ede8", margin: "12px 0 24px", fontWeight: 700, lineHeight: 1.1 }}>Let's talk about your project</h1>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 17, color: "rgba(240,237,232,0.65)", lineHeight: 1.7, marginBottom: 48 }}>Every great landscape starts with a conversation. Reach out and we'll schedule a free site visit within 48 hours.</p>
          {[{ icon:"📞", label:"Phone", value: data.site.phone },{ icon:"📧", label:"Email", value: data.site.email },{ icon:"📍", label:"Address", value: data.site.address }].map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 24 }}>
              <div style={{ width: 44, height: 44, background: "rgba(134,187,104,0.1)", border: "1px solid rgba(134,187,104,0.2)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{item.icon}</div>
              <div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#86bb68", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 16, color: "rgba(240,237,232,0.85)" }}>{item.value}</div>
              </div>
            </div>
          ))}
          <div style={{ marginTop: 32, padding: 24, background: "rgba(134,187,104,0.06)", border: "1px solid rgba(134,187,104,0.15)", borderRadius: 8 }}>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#86bb68", marginBottom: 8 }}>🕐 Office Hours</div>
            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 15, color: "rgba(240,237,232,0.7)", lineHeight: 1.8 }}>Mon – Fri: 8:00 AM – 6:00 PM<br />Saturday: 9:00 AM – 3:00 PM<br />Sunday: Closed</div>
          </div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(134,187,104,0.12)", borderRadius: 12, padding: 48 }}>
          {submitted ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div style={{ fontSize: 64, marginBottom: 24 }}>🌿</div>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 32, color: "#f0ede8", marginBottom: 16 }}>Message Received!</h3>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 16, color: "rgba(240,237,232,0.65)", lineHeight: 1.6 }}>Thank you, {form.name}. We'll be in touch within 24 hours.</p>
              <button onClick={() => { setSubmitted(false); setForm({ name:"",email:"",phone:"",service:"",message:"" }); }} style={{ marginTop: 32, padding: "12px 28px", background: "transparent", border: "1px solid #86bb68", borderRadius: 4, color: "#86bb68", fontFamily: "'DM Sans',sans-serif", cursor: "pointer" }}>Send Another Message</button>
            </div>
          ) : (
            <>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, color: "#f0ede8", margin: "0 0 32px" }}>Request a Free Quote</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
                <div><label style={{ display:"block", fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#86bb68", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:8 }}>Full Name *</label><input value={form.name} onChange={e => setForm({...form,name:e.target.value})} placeholder="Jane Smith" style={inputStyle} /></div>
                <div><label style={{ display:"block", fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#86bb68", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:8 }}>Email *</label><input value={form.email} onChange={e => setForm({...form,email:e.target.value})} placeholder="jane@email.com" style={inputStyle} /></div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
                <div><label style={{ display:"block", fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#86bb68", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:8 }}>Phone</label><input value={form.phone} onChange={e => setForm({...form,phone:e.target.value})} placeholder="(555) 000-0000" style={inputStyle} /></div>
                <div><label style={{ display:"block", fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#86bb68", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:8 }}>Service</label>
                  <select value={form.service} onChange={e => setForm({...form,service:e.target.value})} style={{...inputStyle,cursor:"pointer"}}>
                    <option value="">Select a service…</option>
                    {data.services.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ marginBottom: 20 }}><label style={{ display:"block", fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#86bb68", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:8 }}>Your Project *</label><textarea value={form.message} onChange={e => setForm({...form,message:e.target.value})} placeholder="Describe your space, goals, and timeline…" rows={5} style={inputStyle} /></div>
              <button onClick={() => { if(form.name&&form.email&&form.message) setSubmitted(true); else alert("Please fill in Name, Email, and Message."); }} style={{ width:"100%", padding:"16px", background:"#86bb68", border:"none", borderRadius:4, color:"#0a120a", fontFamily:"'DM Sans',sans-serif", fontSize:15, fontWeight:700, cursor:"pointer", marginTop:8 }}>Send Message →</button>
              <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"rgba(240,237,232,0.35)", textAlign:"center", margin:"12px 0 0" }}>We typically respond within 24 hours.</p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

function AdminPanel({ data, updateData, addService, removeService }) {
  const [section, setSection] = useState("site");
  const [saved, setSaved] = useState(false);

  const Field = ({ label, path, multiline }) => {
    const keys = path.split(".");
    let val = data;
    for (const k of keys) {
      if (k.includes("[")) { const [key,idx]=k.replace("]","").split("["); val=val[key][parseInt(idx)]; }
      else val = val[k];
    }
    const style = { width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(134,187,104,0.2)", borderRadius:4, padding:"10px 12px", color:"#f0ede8", fontFamily:"'DM Sans',sans-serif", fontSize:14, outline:"none", boxSizing:"border-box", resize: multiline ? "vertical" : "none" };
    return (
      <div style={{ marginBottom: 20 }}>
        <label style={{ display:"block", fontFamily:"'DM Sans',sans-serif", fontSize:11, color:"#86bb68", letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:6 }}>{label}</label>
        {multiline ? <textarea value={val} onChange={e => updateData(path,e.target.value)} rows={4} style={style} /> : <input value={val} onChange={e => updateData(path,e.target.value)} style={style} />}
      </div>
    );
  };

  return (
    <div style={{ background:"#060d06", minHeight:"100vh", paddingTop:72, display:"flex" }}>
      <div style={{ width:220, background:"#0a120a", borderRight:"1px solid rgba(134,187,104,0.12)", flexShrink:0, position:"sticky", top:72, alignSelf:"flex-start", height:"calc(100vh - 72px)" }}>
        <div style={{ padding:"28px 24px 24px", borderBottom:"1px solid rgba(134,187,104,0.1)" }}>
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:18, color:"#f0ede8", fontWeight:700 }}>CMS Admin</div>
          <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#86bb68", marginTop:4 }}>Edit site content</div>
        </div>
        <div style={{ padding:"16px 0" }}>
          {[["site","Site Info"],["hero","Hero"],["about","About"],["services","Services"]].map(([id,label]) => (
            <button key={id} onClick={() => setSection(id)} style={{ width:"100%", textAlign:"left", padding:"12px 24px", background:section===id?"rgba(134,187,104,0.1)":"transparent", border:"none", borderLeft:section===id?"3px solid #86bb68":"3px solid transparent", color:section===id?"#86bb68":"rgba(240,237,232,0.6)", fontFamily:"'DM Sans',sans-serif", fontSize:14, fontWeight:section===id?600:400, cursor:"pointer" }}>{label}</button>
          ))}
        </div>
      </div>
      <div style={{ flex:1, padding:48, overflowY:"auto" }}>
        <div style={{ maxWidth:720 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:40 }}>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, color:"#f0ede8", margin:0 }}>{{site:"Site Info",hero:"Hero",about:"About",services:"Services"}[section]}</h2>
            <button onClick={() => { setSaved(true); setTimeout(()=>setSaved(false),2000); }} style={{ padding:"10px 28px", background:saved?"rgba(134,187,104,0.2)":"#86bb68", border:saved?"1px solid #86bb68":"none", borderRadius:4, color:saved?"#86bb68":"#0a120a", fontFamily:"'DM Sans',sans-serif", fontSize:14, fontWeight:700, cursor:"pointer" }}>{saved?"✓ Saved!":"Save Changes"}</button>
          </div>
          {section==="site" && <><Field label="Company Name" path="site.name"/><Field label="Tagline" path="site.tagline"/><Field label="Phone" path="site.phone"/><Field label="Email" path="site.email"/><Field label="Address" path="site.address"/></>}
          {section==="hero" && <><Field label="Main Headline" path="hero.headline"/><Field label="Subheadline" path="hero.subheadline" multiline/><Field label="Primary Button Text" path="hero.cta"/><Field label="Secondary Button Text" path="hero.ctaSecondary"/><Field label="Background Image URL" path="hero.image"/></>}
          {section==="about" && <><Field label="Headline" path="about.headline"/><Field label="Body Text" path="about.body" multiline/><Field label="Photo URL" path="about.image"/><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}><Field label="Stat 1 Value" path="about.stat1_value"/><Field label="Stat 1 Label" path="about.stat1_label"/><Field label="Stat 2 Value" path="about.stat2_value"/><Field label="Stat 2 Label" path="about.stat2_label"/><Field label="Stat 3 Value" path="about.stat3_value"/><Field label="Stat 3 Label" path="about.stat3_label"/></div></>}
          {section==="services" && <>
            {data.services.map((s,i) => (
              <div key={s.id} style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(134,187,104,0.12)", borderRadius:8, padding:28, marginBottom:24 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
                  <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"#86bb68", fontWeight:600 }}>Service #{i+1}</span>
                  <button onClick={() => removeService(s.id)} style={{ background:"rgba(255,80,80,0.1)", border:"1px solid rgba(255,80,80,0.3)", borderRadius:4, padding:"6px 14px", color:"#ff6666", fontFamily:"'DM Sans',sans-serif", fontSize:12, cursor:"pointer" }}>Remove</button>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"80px 1fr",gap:16}}><Field label="Icon" path={`services[${i}].icon`}/><Field label="Title" path={`services[${i}].title`}/></div>
                <Field label="Description" path={`services[${i}].description`} multiline/>
                <Field label="Price" path={`services[${i}].price`}/>
              </div>
            ))}
            <button onClick={addService} style={{ width:"100%", padding:14, background:"transparent", border:"1px dashed rgba(134,187,104,0.35)", borderRadius:8, color:"#86bb68", fontFamily:"'DM Sans',sans-serif", fontSize:14, fontWeight:600, cursor:"pointer" }}>+ Add New Service</button>
          </>}
        </div>
      </div>
    </div>
  );
}

function Footer({ data, setActivePage }) {
  return (
    <footer style={{ background:"#060d06", borderTop:"1px solid rgba(134,187,104,0.1)", padding:"64px 32px 32px" }}>
      <div style={{ maxWidth:1280, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gap:64, marginBottom:48 }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
              <div style={{ width:32, height:32, background:"linear-gradient(135deg,#86bb68,#4a8c2a)", borderRadius:"50% 20% 50% 20%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>🌿</div>
              <span style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:700, color:"#f0ede8" }}>{data.site.name}</span>
            </div>
            <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:15, color:"rgba(240,237,232,0.5)", lineHeight:1.7, maxWidth:320 }}>{data.site.tagline}. Serving Portland and the Pacific Northwest since 2009.</p>
          </div>
          <div>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#86bb68", letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:16 }}>Navigate</div>
            {["home","about","services","contact"].map(p => <button key={p} onClick={() => setActivePage(p)} style={{ display:"block", background:"none", border:"none", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontSize:15, color:"rgba(240,237,232,0.55)", marginBottom:10, padding:0, textTransform:"capitalize" }}>{p}</button>)}
          </div>
          <div>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:12, color:"#86bb68", letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:16 }}>Contact</div>
            <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:14, color:"rgba(240,237,232,0.55)", lineHeight:1.9 }}>{data.site.phone}<br/>{data.site.email}<br/><span style={{fontSize:13}}>{data.site.address}</span></div>
          </div>
        </div>
        <div style={{ borderTop:"1px solid rgba(134,187,104,0.08)", paddingTop:24, display:"flex", justifyContent:"space-between" }}>
          <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(240,237,232,0.25)" }}>© 2025 {data.site.name}. All rights reserved.</div>
          <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13, color:"rgba(240,237,232,0.25)" }}>Licensed & Insured · OR CCB #12345</div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [adminMode, setAdminMode] = useState(false);
  const { data, updateData, addService, removeService } = useCMS();

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activePage]);

  return (
    <div style={{ background: "#0a120a", minHeight: "100vh" }}>
      <style>{`* { box-sizing: border-box; margin: 0; padding: 0; } body { background: #0a120a; } ::placeholder { color: rgba(240,237,232,0.25) !important; } ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #060d06; } ::-webkit-scrollbar-thumb { background: rgba(134,187,104,0.3); border-radius: 3px; } select option { background: #0a120a; color: #f0ede8; }`}</style>
      <Nav data={data} activePage={activePage} setActivePage={setActivePage} adminMode={adminMode} setAdminMode={setAdminMode} />
      {adminMode ? (
        <AdminPanel data={data} updateData={updateData} addService={addService} removeService={removeService} />
      ) : (
        <>
          {activePage === "home" && <HomePage data={data} setActivePage={setActivePage} />}
          {activePage === "about" && <AboutPage data={data} />}
          {activePage === "services" && <ServicesPage data={data} setActivePage={setActivePage} />}
          {activePage === "contact" && <ContactPage data={data} />}
          <Footer data={data} setActivePage={setActivePage} />
        </>
      )}
    </div>
  );
}
