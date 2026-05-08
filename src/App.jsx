import { useState, useEffect, useRef } from "react";

const COLORS = {
  dark: {
    bg: "#0a0a0f",
    bgCard: "#111118",
    bgCardHover: "#16161f",
    bgNav: "rgba(10,10,15,0.92)",
    border: "rgba(255,255,255,0.08)",
    borderHover: "rgba(99,102,241,0.5)",
    text: "#f0f0f8",
    textMuted: "#8888aa",
    textDim: "#55556a",
    accent: "#6366f1",
    accentGlow: "rgba(99,102,241,0.3)",
    accentSoft: "rgba(99,102,241,0.12)",
    accentText: "#a5b4fc",
    green: "#22d3a5",
    greenSoft: "rgba(34,211,165,0.12)",
    orange: "#fb923c",
    orangeSoft: "rgba(251,146,60,0.12)",
    red: "#f87171",
    pill: "#1e1e2e",
  },
  light: {
    bg: "#f5f5fa",
    bgCard: "#ffffff",
    bgCardHover: "#f0f0fa",
    bgNav: "rgba(245,245,250,0.92)",
    border: "rgba(0,0,0,0.08)",
    borderHover: "rgba(99,102,241,0.4)",
    text: "#1a1a2e",
    textMuted: "#555577",
    textDim: "#9999bb",
    accent: "#4f46e5",
    accentGlow: "rgba(79,70,229,0.2)",
    accentSoft: "rgba(79,70,229,0.08)",
    accentText: "#4f46e5",
    green: "#059669",
    greenSoft: "rgba(5,150,105,0.1)",
    orange: "#d97706",
    orangeSoft: "rgba(217,119,6,0.1)",
    red: "#dc2626",
    pill: "#ececf8",
  },
};

const teamMembers = [
  { name: "Arjun Reddy", role: "President", year: "3rd Year", branch: "CSE", bio: "Full-stack dev passionate about open source and system design." },
  { name: "Priya Sharma", role: "Vice President", year: "3rd Year", branch: "IT", bio: "AI/ML enthusiast with a love for Python and research." },
  { name: "Kiran Naidu", role: "Tech Lead", year: "2nd Year", branch: "CSE", bio: "Loves building developer tools and contributing to Linux." },
  { name: "Sneha Patel", role: "Design Lead", year: "2nd Year", branch: "CSE", bio: "UI/UX wizard who believes design is problem-solving." },
  { name: "Rahul Varma", role: "Events Coordinator", year: "3rd Year", branch: "ECE", bio: "Organizes hackathons and workshops across campus." },
  { name: "Divya Menon", role: "Content Head", year: "2nd Year", branch: "IT", bio: "Technical writer and community builder." },
  { name: "Aditya Kumar", role: "Dev Member", year: "1st Year", branch: "CSE", bio: "Enthusiastic coder exploring web dev and competitive programming." },
  { name: "Meghana Iyer", role: "Dev Member", year: "1st Year", branch: "CSE", bio: "Passionate about open source and hackathons." },
];

const events = [
  {
    id: 1,
    title: "HackOSCode 2025",
    tag: "Hackathon",
    tagColor: "accent",
    date: "June 15–16, 2025",
    teamSize: "2–4 members",
    shortDesc: "48-hour hackathon to build impactful open-source solutions.",
    fullDesc: "HackOSCode is our flagship 48-hour hackathon where teams compete to build meaningful open-source projects. Themes include EdTech, HealthTech, and Sustainability.",
    eligibility: "All years eligible",
    requirements: ["Laptop with internet", "GitHub account", "Basic programming knowledge"],
    rounds: [
      { name: "Round 1 – Idea Submission", desc: "Submit a 2-page project brief with tech stack and problem statement." },
      { name: "Round 2 – Build Phase", desc: "48 hours of building. Mentors available on Discord." },
      { name: "Round 3 – Finale & Demo", desc: "Top 10 teams present to a panel of judges. Live Q&A session." },
    ],
  },
  {
    id: 2,
    title: "Linux & Shell Scripting Workshop",
    tag: "Workshop",
    tagColor: "green",
    date: "May 22, 2025",
    teamSize: "Individual",
    shortDesc: "Hands-on workshop covering Linux internals and shell scripting from scratch.",
    fullDesc: "A full-day workshop covering Linux file systems, process management, bash scripting, and practical DevOps workflows. Perfect for beginners and intermediates.",
    eligibility: "1st and 2nd year preferred",
    requirements: ["Laptop with VirtualBox or WSL installed", "Basic command line familiarity helpful"],
    rounds: [
      { name: "Session 1 – Linux Fundamentals", desc: "Filesystem hierarchy, permissions, processes." },
      { name: "Session 2 – Shell Scripting", desc: "Variables, loops, conditionals, real-world scripts." },
      { name: "Session 3 – Hands-on Lab", desc: "Build a backup automation script from scratch." },
    ],
  },
  {
    id: 3,
    title: "Open Source Contribution Sprint",
    tag: "Sprint",
    tagColor: "orange",
    date: "July 5–7, 2025",
    teamSize: "1–2 members",
    shortDesc: "3-day sprint to make your first open source contribution to real projects.",
    fullDesc: "Guided by senior mentors, participants pick issues from curated GitHub repos and submit pull requests. Great for building a real portfolio.",
    eligibility: "All years eligible",
    requirements: ["Git & GitHub account", "Understanding of at least one language", "VS Code or preferred editor"],
    rounds: [
      { name: "Day 1 – Orientation", desc: "Intro to open source, forking, branching workflows." },
      { name: "Day 2 – Issue Sprint", desc: "Pick issues, work on PRs, mentor review sessions." },
      { name: "Day 3 – Merge Day", desc: "Final PR polish, submissions, showcase your contribution." },
    ],
  },
  {
    id: 4,
    title: "CP Bootcamp – Season 2",
    tag: "Bootcamp",
    tagColor: "accent",
    date: "August 10–30, 2025",
    teamSize: "Individual",
    shortDesc: "3-week competitive programming bootcamp covering DSA fundamentals to advanced topics.",
    fullDesc: "An intensive 3-week bootcamp covering arrays, linked lists, trees, graphs, DP, and more. Weekly contests on Codeforces with leaderboard tracking.",
    eligibility: "1st and 2nd year preferred",
    requirements: ["C++, Java, or Python knowledge", "Codeforces account", "Commitment for 3 weeks"],
    rounds: [
      { name: "Week 1 – Foundations", desc: "Arrays, strings, sorting, searching, time complexity." },
      { name: "Week 2 – Intermediate DSA", desc: "Trees, graphs, BFS/DFS, recursion." },
      { name: "Week 3 – Advanced + Contest", desc: "DP, segment trees, final Codeforces contest." },
    ],
  },
];

function getInitials(name) {
  return name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

function getAvatarColor(name, c) {
  const palettes = [
    { bg: c.accentSoft, text: c.accentText },
    { bg: c.greenSoft, text: c.green },
    { bg: c.orangeSoft, text: c.orange },
    { bg: "rgba(244,114,182,0.12)", text: "#f472b6" },
    { bg: "rgba(34,211,211,0.12)", text: "#22d3ee" },
  ];
  const idx = name.charCodeAt(0) % palettes.length;
  return palettes[idx];
}

const TAG_COLORS = {
  accent: { bg: "rgba(99,102,241,0.15)", text: "#a5b4fc", border: "rgba(99,102,241,0.3)" },
  green: { bg: "rgba(34,211,165,0.15)", text: "#22d3a5", border: "rgba(34,211,165,0.3)" },
  orange: { bg: "rgba(251,146,60,0.15)", text: "#fb923c", border: "rgba(251,146,60,0.3)" },
};

function useIntersect(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, style = {} }) {
  const [ref, visible] = useIntersect();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      ...style
    }}>{children}</div>
  );
}

function Tag({ label, colorKey }) {
  const tc = TAG_COLORS[colorKey] || TAG_COLORS.accent;
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase",
      background: tc.bg, color: tc.text, border: `1px solid ${tc.border}`,
      padding: "3px 10px", borderRadius: 20,
    }}>{label}</span>
  );
}

function Footer({ c, setPage }) {
  return (
    <footer style={{ background: c.bgCard, borderTop: `1px solid ${c.border}`, padding: "48px 0 28px", marginTop: 80 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 32, marginBottom: 40 }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, color: c.accent, letterSpacing: "-0.5px", marginBottom: 10 }}>
              ⟨ OSCode /⟩
            </div>
            <p style={{ fontSize: 13, color: c.textMuted, lineHeight: 1.7, margin: 0 }}>
              The official open source & coding club of our college. Building tomorrow's engineers today.
            </p>
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: c.textDim, marginBottom: 12 }}>Quick Links</p>
            {["Home", "About Us", "Events", "Contact"].map((l, i) => {
              const pages = ["home", "about", "events", "contact"];
              return (
                <div key={l} onClick={() => setPage(pages[i])} style={{ fontSize: 13, color: c.textMuted, marginBottom: 8, cursor: "pointer", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = c.accentText}
                  onMouseLeave={e => e.target.style.color = c.textMuted}
                >{l}</div>
              );
            })}
          </div>
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: c.textDim, marginBottom: 12 }}>Contact Us</p>
            <p style={{ fontSize: 13, color: c.textMuted, marginBottom: 6 }}>📞 9091234567 (Primary)</p>
            <p style={{ fontSize: 13, color: c.textMuted, marginBottom: 6 }}>📞 9099876543 (Secondary)</p>
            <p style={{ fontSize: 13, color: c.textMuted, marginBottom: 6 }}>✉ oscode@college.edu.in</p>
            <p style={{ fontSize: 13, color: c.textMuted }}>📍 Room 204, CS Block, College Campus</p>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: 20, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontSize: 12, color: c.textDim }}>© 2025 OSCode Club. All rights reserved.</span>
          <span style={{ fontSize: 12, color: c.textDim }}>Made with ❤ by OSCode</span>
        </div>
      </div>
    </footer>
  );
}

function Navbar({ c, dark, setDark, page, setPage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = [
    { label: "About Us", key: "about" },
    { label: "Events", key: "events" },
    { label: "Contact", key: "contact" },
  ];
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: scrolled ? c.bgNav : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? `1px solid ${c.border}` : "1px solid transparent",
      transition: "all 0.3s ease",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div onClick={() => setPage("home")} style={{ fontSize: 20, fontWeight: 800, color: c.accent, letterSpacing: "-0.5px", cursor: "pointer", fontFamily: "'Courier New', monospace" }}>
          ⟨ OSCode /⟩
        </div>
        {/* Desktop links */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }} className="desk-nav">
          {links.map(l => (
            <button key={l.key} onClick={() => setPage(l.key)} style={{
              background: page === l.key ? c.accentSoft : "transparent",
              border: page === l.key ? `1px solid ${c.borderHover}` : "1px solid transparent",
              color: page === l.key ? c.accentText : c.textMuted,
              padding: "7px 16px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 500,
              transition: "all 0.2s",
            }}
              onMouseEnter={e => { if (page !== l.key) { e.currentTarget.style.color = c.text; e.currentTarget.style.background = c.accentSoft; } }}
              onMouseLeave={e => { if (page !== l.key) { e.currentTarget.style.color = c.textMuted; e.currentTarget.style.background = "transparent"; } }}
            >{l.label}</button>
          ))}
          {/* Dark mode toggle */}
          <button onClick={() => setDark(!dark)} style={{
            background: c.accentSoft, border: `1px solid ${c.borderHover}`, color: c.accentText,
            padding: "7px 14px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600,
            transition: "all 0.2s", marginLeft: 4,
          }}>{dark ? "☀ Light" : "🌙 Dark"}</button>
        </div>
        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} style={{
          display: "none", background: "transparent", border: `1px solid ${c.border}`,
          color: c.text, padding: "6px 10px", borderRadius: 8, cursor: "pointer", fontSize: 20,
        }} className="ham-btn">☰</button>
      </div>
      {/* Mobile menu */}
      <div style={{
        maxHeight: open ? 300 : 0, overflow: "hidden",
        transition: "max-height 0.3s ease", background: c.bgNav,
        borderBottom: open ? `1px solid ${c.border}` : "none",
      }}>
        <div style={{ padding: "8px 24px 16px" }}>
          {links.map(l => (
            <div key={l.key} onClick={() => { setPage(l.key); setOpen(false); }} style={{
              padding: "12px 0", borderBottom: `1px solid ${c.border}`, color: page === l.key ? c.accentText : c.textMuted,
              cursor: "pointer", fontSize: 15, fontWeight: 500,
            }}>{l.label}</div>
          ))}
          <div onClick={() => setDark(!dark)} style={{ padding: "12px 0", color: c.accentText, cursor: "pointer", fontSize: 15, fontWeight: 500 }}>
            {dark ? "☀ Switch to Light Mode" : "🌙 Switch to Dark Mode"}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .desk-nav { display: none !important; }
          .ham-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}

function HomePage({ c, setPage }) {
  const heroRef = useRef(null);
  useEffect(() => {
    let frame;
    const move = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
      heroRef.current.style.setProperty("--mx", `${x}px`);
      heroRef.current.style.setProperty("--my", `${y}px`);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div>
      {/* Hero */}
      <div ref={heroRef} style={{
        minHeight: "92vh", display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden", padding: "80px 24px",
      }}>
        {/* Animated bg orbs */}
        <div style={{
          position: "absolute", width: 500, height: 500, borderRadius: "50%",
          background: `radial-gradient(circle, ${c.accentGlow} 0%, transparent 70%)`,
          top: "10%", left: "50%", transform: "translate(-50%,-50%) translate(var(--mx,0), var(--my,0))",
          transition: "transform 0.1s ease", pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", width: 300, height: 300, borderRadius: "50%",
          background: `radial-gradient(circle, rgba(34,211,165,0.15) 0%, transparent 70%)`,
          bottom: "20%", right: "15%", pointerEvents: "none",
          animation: "float2 7s ease-in-out infinite",
        }} />
        <div style={{ maxWidth: 860, textAlign: "center", position: "relative", zIndex: 1 }}>
          <FadeIn>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8, background: c.accentSoft,
              border: `1px solid ${c.borderHover}`, borderRadius: 24, padding: "6px 16px", marginBottom: 28,
            }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: c.green, display: "inline-block", animation: "pulse 2s infinite" }} />
              <span style={{ fontSize: 13, color: c.accentText, fontWeight: 500 }}>Open Source & Coding Club</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 style={{
              fontSize: "clamp(2.8rem, 7vw, 5rem)", fontWeight: 900, lineHeight: 1.05,
              margin: "0 0 20px", color: c.text, letterSpacing: "-2px",
              fontFamily: "'Courier New', monospace",
            }}>
              Where Code Meets<br />
              <span style={{ color: c.accent, WebkitTextFillColor: "transparent", WebkitBackgroundClip: "text",
                backgroundImage: `linear-gradient(135deg, ${c.accent}, ${c.green})`,
                backgroundClip: "text",
              }}>Community</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p style={{ fontSize: "clamp(1rem, 2.5vw, 1.25rem)", color: c.textMuted, lineHeight: 1.7, marginBottom: 40, maxWidth: 600, margin: "0 auto 40px" }}>
              OSCode is your launchpad into open source, competitive programming, and real-world software engineering. Join 200+ members building, learning, and growing together.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => setPage("about")} style={{
                background: c.accent, color: "#fff", border: "none",
                padding: "14px 32px", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer",
                boxShadow: `0 0 32px ${c.accentGlow}`, transition: "all 0.25s",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 40px ${c.accentGlow}`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 0 32px ${c.accentGlow}`; }}
              >Meet the Team →</button>
              <button onClick={() => setPage("events")} style={{
                background: "transparent", color: c.text, border: `1px solid ${c.border}`,
                padding: "14px 32px", borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: "pointer",
                transition: "all 0.25s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = c.accent; e.currentTarget.style.color = c.accentText; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.color = c.text; }}
              >Upcoming Events ↗</button>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Stats */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 80px" }}>
        <FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16, marginBottom: 80 }}>
            {[["200+", "Active Members"], ["15+", "Events Yearly"], ["8", "Core Team"], ["3", "Years Running"]].map(([n, l]) => (
              <div key={l} style={{
                background: c.bgCard, border: `1px solid ${c.border}`, borderRadius: 16,
                padding: "24px 20px", textAlign: "center",
                transition: "all 0.25s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = c.borderHover; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ fontSize: 32, fontWeight: 900, color: c.accent, marginBottom: 4, fontFamily: "'Courier New', monospace" }}>{n}</div>
                <div style={{ fontSize: 13, color: c.textMuted }}>{l}</div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* About snippet */}
        <FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, marginBottom: 80 }}>
            <div style={{ background: c.bgCard, border: `1px solid ${c.border}`, borderRadius: 20, padding: 32 }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>🚀</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: c.text, margin: "0 0 10px" }}>Who We Are</h3>
              <p style={{ fontSize: 14, color: c.textMuted, lineHeight: 1.7, margin: 0 }}>
                OSCode is the official open-source and coding club, fostering a culture of collaboration, innovation, and continuous learning through workshops, hackathons, and sprints.
              </p>
            </div>
            <div style={{ background: c.bgCard, border: `1px solid ${c.border}`, borderRadius: 20, padding: 32 }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>💡</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: c.text, margin: "0 0 10px" }}>What We Do</h3>
              <p style={{ fontSize: 14, color: c.textMuted, lineHeight: 1.7, margin: 0 }}>
                From Linux workshops to competitive programming bootcamps, OSCode runs year-round events that help students bridge the gap between academics and industry.
              </p>
            </div>
            <div style={{ background: c.bgCard, border: `1px solid ${c.border}`, borderRadius: 20, padding: 32 }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>🌐</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: c.text, margin: "0 0 10px" }}>Open Source First</h3>
              <p style={{ fontSize: 14, color: c.textMuted, lineHeight: 1.7, margin: 0 }}>
                We believe in the power of open source. Every student should contribute to real projects, build a public portfolio, and grow with the global dev community.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Featured Events */}
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: c.text, margin: 0, letterSpacing: "-0.5px" }}>Upcoming Highlights</h2>
            <button onClick={() => setPage("events")} style={{
              background: c.accentSoft, color: c.accentText, border: `1px solid ${c.borderHover}`,
              padding: "8px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: "pointer",
              transition: "all 0.2s",
            }}>Explore All →</button>
          </div>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 20 }}>
          {events.slice(0, 3).map((ev, i) => (
            <FadeIn key={ev.id} delay={i * 0.08}>
              <div style={{
                background: c.bgCard, border: `1px solid ${c.border}`, borderRadius: 18, padding: 24,
                cursor: "pointer", transition: "all 0.3s", height: "100%", display: "flex", flexDirection: "column",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = c.borderHover; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 40px ${c.accentGlow}`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                onClick={() => setPage("events")}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <Tag label={ev.tag} colorKey={ev.tagColor} />
                  <span style={{ fontSize: 12, color: c.textDim }}>{ev.date}</span>
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: c.text, margin: "0 0 10px", lineHeight: 1.3 }}>{ev.title}</h3>
                <p style={{ fontSize: 13, color: c.textMuted, lineHeight: 1.6, margin: "0 0 16px", flex: 1 }}>{ev.shortDesc}</p>
                <div style={{ fontSize: 12, color: c.textDim, display: "flex", alignItems: "center", gap: 6 }}>
                  <span>👥</span> {ev.teamSize}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* CTA Banner */}
        <FadeIn>
          <div style={{
            marginTop: 80, background: `linear-gradient(135deg, ${c.accentSoft}, ${c.greenSoft})`,
            border: `1px solid ${c.borderHover}`, borderRadius: 24, padding: "48px 40px",
            textAlign: "center", position: "relative", overflow: "hidden",
          }}>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: c.text, margin: "0 0 12px", letterSpacing: "-1px" }}>Ready to join the community?</h2>
            <p style={{ fontSize: 15, color: c.textMuted, margin: "0 0 28px" }}>All branches. All years. One community.</p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => setPage("contact")} style={{
                background: c.accent, color: "#fff", border: "none", padding: "13px 28px",
                borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer", transition: "all 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >Contact Us</button>
              <button onClick={() => setPage("events")} style={{
                background: "transparent", color: c.text, border: `1px solid ${c.border}`,
                padding: "13px 28px", borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = c.accent; e.currentTarget.style.color = c.accentText; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.color = c.text; }}
              >View Events</button>
            </div>
          </div>
        </FadeIn>
      </div>

      <style>{`
        @keyframes float2 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-15px,20px)} }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.85)} }
      `}</style>
    </div>
  );
}

function AboutPage({ c }) {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 24px" }}>
      <FadeIn>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <Tag label="The Team" colorKey="accent" />
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 900, color: c.text, margin: "16px 0 14px", letterSpacing: "-1.5px" }}>
            Meet the People Behind OSCode
          </h1>
          <p style={{ fontSize: 16, color: c.textMuted, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            A passionate group of students dedicated to building a strong tech community on campus.
          </p>
        </div>
      </FadeIn>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 }}>
        {teamMembers.map((m, i) => {
          const av = getAvatarColor(m.name, c);
          return (
            <FadeIn key={m.name} delay={i * 0.06}>
              <div style={{
                background: c.bgCard, border: `1px solid ${c.border}`, borderRadius: 20, padding: 28,
                transition: "all 0.3s", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = c.borderHover; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{
                  width: 72, height: 72, borderRadius: "50%", background: av.bg,
                  border: `2px solid ${c.borderHover}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, fontWeight: 800, color: av.text, marginBottom: 16,
                  fontFamily: "'Courier New', monospace",
                }}>{getInitials(m.name)}</div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: c.text, margin: "0 0 4px" }}>{m.name}</h3>
                <div style={{ marginBottom: 8 }}><Tag label={m.role} colorKey="accent" /></div>
                <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", justifyContent: "center" }}>
                  <span style={{ fontSize: 11, background: c.greenSoft, color: c.green, padding: "3px 10px", borderRadius: 12, fontWeight: 600 }}>{m.year}</span>
                  <span style={{ fontSize: 11, background: c.orangeSoft, color: c.orange, padding: "3px 10px", borderRadius: 12, fontWeight: 600 }}>{m.branch}</span>
                </div>
                <p style={{ fontSize: 13, color: c.textMuted, lineHeight: 1.6, margin: 0 }}>{m.bio}</p>
              </div>
            </FadeIn>
          );
        })}
      </div>

      <FadeIn>
        <div style={{
          marginTop: 60, background: c.bgCard, border: `1px solid ${c.border}`,
          borderRadius: 20, padding: "36px 32px", textAlign: "center",
        }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: c.text, margin: "0 0 10px" }}>Want to be part of the team?</h2>
          <p style={{ fontSize: 14, color: c.textMuted, margin: "0 0 20px" }}>Core team applications open every semester. Watch our announcements for updates.</p>
          <Tag label="Applications Open Every Semester" colorKey="green" />
        </div>
      </FadeIn>
    </div>
  );
}

function EventsPage({ c }) {
  const [selected, setSelected] = useState(null);

  if (selected) {
    const ev = events.find(e => e.id === selected);
    return (
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "60px 24px" }}>
        <button onClick={() => setSelected(null)} style={{
          background: "transparent", border: `1px solid ${c.border}`, color: c.textMuted,
          padding: "8px 16px", borderRadius: 10, fontSize: 13, cursor: "pointer", marginBottom: 32,
          display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s",
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = c.accent; e.currentTarget.style.color = c.accentText; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.color = c.textMuted; }}
        >← Back to Events</button>

        <FadeIn>
          <div style={{ marginBottom: 12 }}><Tag label={ev.tag} colorKey={ev.tagColor} /></div>
          <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, color: c.text, margin: "0 0 16px", letterSpacing: "-1px" }}>{ev.title}</h1>
          <p style={{ fontSize: 16, color: c.textMuted, lineHeight: 1.7, marginBottom: 32 }}>{ev.fullDesc}</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 36 }}>
            {[["📅 Date", ev.date], ["👥 Team Size", ev.teamSize], ["🎓 Eligibility", ev.eligibility]].map(([k, v]) => (
              <div key={k} style={{ background: c.bgCard, border: `1px solid ${c.border}`, borderRadius: 14, padding: "18px 20px" }}>
                <div style={{ fontSize: 12, color: c.textDim, marginBottom: 6 }}>{k}</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: c.text }}>{v}</div>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: 20, fontWeight: 700, color: c.text, margin: "0 0 16px" }}>Requirements</h2>
          <div style={{ background: c.bgCard, border: `1px solid ${c.border}`, borderRadius: 16, padding: 24, marginBottom: 32 }}>
            {ev.requirements.map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: i < ev.requirements.length - 1 ? 12 : 0 }}>
                <span style={{ color: c.green, fontWeight: 700, marginTop: 1 }}>✓</span>
                <span style={{ fontSize: 14, color: c.textMuted, lineHeight: 1.6 }}>{r}</span>
              </div>
            ))}
          </div>

          <h2 style={{ fontSize: 20, fontWeight: 700, color: c.text, margin: "0 0 16px" }}>Round Structure</h2>
          {ev.rounds.map((r, i) => (
            <div key={i} style={{ display: "flex", gap: 16, marginBottom: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%", background: c.accentSoft,
                  border: `2px solid ${c.borderHover}`, display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 13, fontWeight: 800, color: c.accentText, flexShrink: 0,
                }}>{i + 1}</div>
                {i < ev.rounds.length - 1 && <div style={{ width: 2, flex: 1, background: c.border, marginTop: 6 }} />}
              </div>
              <div style={{ background: c.bgCard, border: `1px solid ${c.border}`, borderRadius: 14, padding: "16px 20px", flex: 1, marginBottom: i < ev.rounds.length - 1 ? 0 : 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: c.text, marginBottom: 6 }}>{r.name}</div>
                <div style={{ fontSize: 13, color: c.textMuted, lineHeight: 1.6 }}>{r.desc}</div>
              </div>
            </div>
          ))}
        </FadeIn>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 24px" }}>
      <FadeIn>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <Tag label="Events & Workshops" colorKey="green" />
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 900, color: c.text, margin: "16px 0 14px", letterSpacing: "-1.5px" }}>
            Upcoming Events
          </h1>
          <p style={{ fontSize: 16, color: c.textMuted, maxWidth: 500, margin: "0 auto" }}>
            Click any event to see full details, requirements, and round structure.
          </p>
        </div>
      </FadeIn>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 22 }}>
        {events.map((ev, i) => (
          <FadeIn key={ev.id} delay={i * 0.07}>
            <div onClick={() => setSelected(ev.id)} style={{
              background: c.bgCard, border: `1px solid ${c.border}`, borderRadius: 20, padding: 28,
              cursor: "pointer", transition: "all 0.3s", display: "flex", flexDirection: "column",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = c.borderHover; e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = `0 16px 48px ${c.accentGlow}`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <Tag label={ev.tag} colorKey={ev.tagColor} />
                <span style={{ fontSize: 12, color: c.textDim }}>{ev.date}</span>
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: c.text, margin: "0 0 10px", lineHeight: 1.3 }}>{ev.title}</h3>
              <p style={{ fontSize: 13, color: c.textMuted, lineHeight: 1.6, margin: "0 0 20px", flex: 1 }}>{ev.shortDesc}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid ${c.border}`, paddingTop: 16 }}>
                <div style={{ fontSize: 12, color: c.textDim }}>👥 {ev.teamSize}</div>
                <div style={{ fontSize: 12, color: c.accentText, fontWeight: 600 }}>View Details →</div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

function ContactPage({ c }) {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "60px 24px" }}>
      <FadeIn>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <Tag label="Get In Touch" colorKey="orange" />
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 900, color: c.text, margin: "16px 0 14px", letterSpacing: "-1.5px" }}>
            Contact Us
          </h1>
          <p style={{ fontSize: 16, color: c.textMuted, maxWidth: 460, margin: "0 auto" }}>
            Have a question, want to join, or partner with us? Reach out anytime.
          </p>
        </div>
      </FadeIn>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 22, marginBottom: 40 }}>
        {[
          { icon: "📞", label: "Primary Contact", value: "+91 9091234567", sub: "Mon–Fri, 9AM–6PM" },
          { icon: "📱", label: "Secondary Contact", value: "+91 9099876543", sub: "For urgent queries" },
          { icon: "✉", label: "Email", value: "oscode@college.edu.in", sub: "Response within 24hrs" },
          { icon: "📍", label: "Location", value: "Room 204, CS Block", sub: "College Campus, Vijayawada" },
        ].map((item, i) => (
          <FadeIn key={item.label} delay={i * 0.07}>
            <div style={{
              background: c.bgCard, border: `1px solid ${c.border}`, borderRadius: 18, padding: 28,
              transition: "all 0.3s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = c.borderHover; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ fontSize: 28, marginBottom: 14 }}>{item.icon}</div>
              <div style={{ fontSize: 12, color: c.textDim, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{item.label}</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: c.text, marginBottom: 4 }}>{item.value}</div>
              <div style={{ fontSize: 12, color: c.textMuted }}>{item.sub}</div>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 22 }}>
          <div style={{ background: c.bgCard, border: `1px solid ${c.border}`, borderRadius: 18, padding: 28 }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: c.text, margin: "0 0 16px" }}>Social & Community</h3>
            {[
              ["GitHub", "github.com/oscode-club"],
              ["Discord", "discord.gg/oscode"],
              ["LinkedIn", "linkedin.com/company/oscode"],
              ["Instagram", "@oscode_club"],
            ].map(([pl, handle]) => (
              <div key={pl} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${c.border}` }}>
                <span style={{ fontSize: 14, color: c.textMuted, fontWeight: 500 }}>{pl}</span>
                <span style={{ fontSize: 13, color: c.accentText }}>{handle}</span>
              </div>
            ))}
          </div>
          <div style={{ background: c.bgCard, border: `1px solid ${c.border}`, borderRadius: 18, padding: 28 }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: c.text, margin: "0 0 16px" }}>Club Hours</h3>
            {[
              ["Monday–Friday", "10:00 AM – 5:00 PM"],
              ["Saturday", "10:00 AM – 2:00 PM"],
              ["Sunday", "Closed"],
              ["During Events", "Extended hours apply"],
            ].map(([day, time]) => (
              <div key={day} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${c.border}` }}>
                <span style={{ fontSize: 14, color: c.textMuted }}>{day}</span>
                <span style={{ fontSize: 13, color: c.text, fontWeight: 600 }}>{time}</span>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(true);
  const [page, setPage] = useState("home");
  const c = dark ? COLORS.dark : COLORS.light;

  const setPageAndScroll = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: c.bg,
      color: c.text,
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      transition: "background 0.3s ease, color 0.3s ease",
    }}>
      <Navbar c={c} dark={dark} setDark={setDark} page={page} setPage={setPageAndScroll} />

      <div style={{ animation: "pageIn 0.4s ease" }} key={page}>
        {page === "home" && <HomePage c={c} setPage={setPageAndScroll} />}
        {page === "about" && <AboutPage c={c} />}
        {page === "events" && <EventsPage c={c} />}
        {page === "contact" && <ContactPage c={c} />}
      </div>

      <Footer c={c} setPage={setPageAndScroll} />

      <style>{`
        @keyframes pageIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${c.border}; border-radius: 3px; }
        button { font-family: inherit; }
      `}</style>
    </div>
  );
}
