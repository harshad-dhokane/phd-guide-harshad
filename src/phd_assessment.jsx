import { useState } from "react";

const data = {
  overallVerdict: {
    score: 72,
    label: "STRONG FOUNDATION",
    sublabel: "PhD-Worthy with Expansion",
    color: "#22c55e",
  },
  criteria: [
    {
      id: "novelty",
      label: "Novelty & Originality",
      score: 78,
      weight: "25%",
      icon: "💡",
      color: "#6366f1",
      verdict: "STRONG",
      current: "HSSN for FER — no prior implementation found. Domain adaptation of proven spectral-spatial paradigm.",
      gap: "Single architecture on single dataset. PhD requires 3–5 novel contributions.",
      detail: [
        "✅ First hierarchical spectral-spatial network for FER",
        "✅ Novel FFT-based frequency extraction for faces",
        "✅ From-scratch training (no ImageNet bias)",
        "⚠️ Architecture pattern exists in hyperspectral literature",
        "⚠️ Needs 2–3 more original angles for full PhD",
      ],
    },
    {
      id: "technical",
      label: "Technical Depth",
      score: 70,
      weight: "20%",
      icon: "⚙️",
      color: "#0ea5e9",
      verdict: "GOOD",
      current: "HSSN built from scratch with MediaPipe alignment. Spectral-spatial fusion with hierarchical processing.",
      gap: "Limited theoretical analysis. No ablations, limited multi-dataset validation.",
      detail: [
        "✅ Custom architecture from scratch (impressive!)",
        "✅ MediaPipe preprocessing pipeline",
        "✅ FFT-based spectral feature extraction",
        "⚠️ Need rigorous ablation studies",
        "⚠️ Need theoretical analysis of spectral features",
        "⚠️ Need multi-dataset validation (RAF-DB, FER2013)",
      ],
    },
    {
      id: "scope",
      label: "Research Scope",
      score: 55,
      weight: "20%",
      icon: "🔭",
      color: "#f59e0b",
      verdict: "NEEDS WORK",
      current: "One model, one dataset (30k subset), single architecture. Good starting point but too narrow.",
      gap: "PhD = 4–5 years. Need to expand to video FER, multimodal, real-world applications, or theoretical contributions.",
      detail: [
        "⚠️ Currently only AffectNet subset (30k)",
        "⚠️ Only static image FER (no video)",
        "⚠️ Single architecture variant",
        "❌ No real-world application study",
        "❌ No multimodal extension",
        "🎯 Need to define 3–5 research questions for full thesis",
      ],
    },
    {
      id: "publications",
      label: "Publication Potential",
      score: 80,
      weight: "20%",
      icon: "📄",
      color: "#22c55e",
      verdict: "STRONG",
      current: "1 publishable paper (Tier 2–3) with current results. Full AffectNet + soft-labels = Tier 1–2 potential.",
      gap: "PhD requires 3–5 publications. Need roadmap for multiple papers.",
      detail: [
        "✅ Paper 1: HSSN on AffectNet (WACV/FG, 85% chance)",
        "✅ Paper 2: HSSN + AffectNet+ soft-labels",
        "🎯 Paper 3: Video/temporal extension",
        "🎯 Paper 4: Real-world application (healthcare/HRI)",
        "🎯 Paper 5: Comprehensive survey or dataset contribution",
      ],
    },
    {
      id: "field",
      label: "Field Relevance & Impact",
      score: 85,
      weight: "15%",
      icon: "🌍",
      color: "#ec4899",
      verdict: "EXCELLENT",
      current: "FER is a hot, growing field. Mental health, HCI, autonomous vehicles, education — massive real-world demand.",
      gap: "Need to connect research to specific high-impact applications.",
      detail: [
        "✅ FER market growing 15%+ annually",
        "✅ Applications: mental health, HCI, autism therapy",
        "✅ AffectNet+ timing is perfect (brand new dataset)",
        "✅ Spectral-spatial is rising paradigm",
        "✅ Lightweight models needed for edge deployment",
        "✅ Ethical AI in FER is emerging hot topic",
      ],
    },
  ],

  thesisStructure: [
    {
      chapter: "Chapter 1",
      title: "Introduction",
      content: "Problem statement, motivation, objectives, contributions overview",
      status: "ready",
      duration: "1 month",
    },
    {
      chapter: "Chapter 2",
      title: "Literature Review",
      content: "FER survey, spectral-spatial methods, frequency domain, attention mechanisms, datasets",
      status: "ready",
      duration: "2 months",
    },
    {
      chapter: "Chapter 3",
      title: "HSSN: Core Architecture",
      content: "Your current work — HSSN design, FFT features, hierarchical fusion, AffectNet results",
      status: "in-progress",
      duration: "3 months",
    },
    {
      chapter: "Chapter 4",
      title: "Soft-Label Extension",
      content: "HSSN + AffectNet+ soft-labels. Compound emotion modeling, soft-label loss functions",
      status: "planned",
      duration: "4 months",
    },
    {
      chapter: "Chapter 5",
      title: "Temporal HSSN (Video FER)",
      content: "Extend HSSN to video sequences. Temporal spectral-spatial features, micro-expression detection",
      status: "planned",
      duration: "6 months",
    },
    {
      chapter: "Chapter 6",
      title: "Real-World Application",
      content: "Deploy HSSN for mental health monitoring / human-robot interaction. Real-world evaluation.",
      status: "planned",
      duration: "5 months",
    },
    {
      chapter: "Chapter 7",
      title: "Conclusion",
      content: "Summary, contributions, limitations, future directions",
      status: "planned",
      duration: "1 month",
    },
  ],

  careerPaths: [
    {
      path: "Academia / Professor",
      demand: 65,
      salary: "₹8–20L (India) / $80K–$150K (abroad)",
      timeline: "PhD → PostDoc (2yr) → Assistant Prof",
      pros: ["Research freedom", "Publication focus", "International opportunities"],
      cons: ["Competitive", "Slow progression", "Low initial pay"],
      fit: 85,
    },
    {
      path: "Industry Research (AI Labs)",
      demand: 90,
      salary: "₹25–80L (India) / $150K–$300K (US)",
      timeline: "PhD → Research Scientist at Google, Meta, Microsoft",
      pros: ["Top salary", "Real-world impact", "Resources"],
      cons: ["Less publication freedom", "Product focus"],
      fit: 90,
    },
    {
      path: "AI Engineer / ML Engineer",
      demand: 95,
      salary: "₹15–50L (India) / $120K–$200K (abroad)",
      timeline: "PhD → Senior ML Engineer at product companies",
      pros: ["High demand", "Great salary", "Diverse projects"],
      cons: ["Less research", "More engineering"],
      fit: 80,
    },
    {
      path: "Healthcare AI Specialist",
      demand: 75,
      salary: "₹12–35L (India) / $100K–$180K (abroad)",
      timeline: "PhD (FER/affective computing) → Healthcare AI roles",
      pros: ["Meaningful work", "Growing field", "Interdisciplinary"],
      cons: ["Regulatory constraints", "Slower adoption"],
      fit: 88,
    },
    {
      path: "Startup / Entrepreneur",
      demand: 70,
      salary: "Varies widely (₹0 → crores)",
      timeline: "PhD → Found AI startup in emotion recognition",
      pros: ["Full control", "High upside", "Direct impact"],
      cons: ["High risk", "Funding challenges"],
      fit: 72,
    },
  ],

  openProblems: [
    { problem: "Cross-cultural FER bias", difficulty: "HIGH", novelty: "HIGH", impact: "HIGH", status: "Unsolved" },
    { problem: "Micro-expression detection", difficulty: "HIGH", novelty: "HIGH", impact: "HIGH", status: "Active" },
    { problem: "Video-based spectral FER", difficulty: "MED", novelty: "HIGH", impact: "HIGH", status: "Unsolved" },
    { problem: "Compound emotion soft-label training", difficulty: "MED", novelty: "HIGH", impact: "MED", status: "Very New" },
    { problem: "FER in low-resource / edge devices", difficulty: "MED", novelty: "MED", impact: "HIGH", status: "Active" },
    { problem: "Explainable FER (XAI)", difficulty: "MED", novelty: "MED", impact: "HIGH", status: "Growing" },
    { problem: "Multimodal FER (face + voice + body)", difficulty: "HIGH", novelty: "MED", impact: "HIGH", status: "Active" },
    { problem: "Synthetic FER data (GAN / diffusion)", difficulty: "MED", novelty: "HIGH", impact: "MED", status: "Emerging" },
    { problem: "Privacy-preserving FER (federated)", difficulty: "HIGH", novelty: "HIGH", impact: "HIGH", status: "Very New" },
    { problem: "Spectral-spatial for video FER", difficulty: "MED", novelty: "VERY HIGH", impact: "HIGH", status: "UNTOUCHED" },
  ],

  honestyMatrix: [
    { aspect: "Is your CURRENT work PhD-level?", answer: "NO — it's a strong master's thesis foundation", color: "#f59e0b" },
    { aspect: "Can this BECOME a PhD?", answer: "YES — with 3–4 more research contributions over 4 years", color: "#22c55e" },
    { aspect: "Is FER a valid PhD topic?", answer: "YES — hundreds of active PhD students worldwide in this field", color: "#22c55e" },
    { aspect: "Will a PhD in this area get you a job?", answer: "YES — AI/ML PhD is extremely sought after globally", color: "#22c55e" },
    { aspect: "Is the field saturated?", answer: "PARTIALLY — but your spectral-spatial angle is novel and under-explored", color: "#6366f1" },
    { aspect: "Do you need a supervisor?", answer: "YES — critical for PhD. Find one aligned with CV / affective computing", color: "#f59e0b" },
    { aspect: "How many years will this take?", answer: "3–5 years (full-time) or 5–7 years (part-time)", color: "#6366f1" },
    { aspect: "What grade is your current work?", answer: "Strong Master's level → publishable at Tier 2 right now", color: "#0ea5e9" },
  ],

  roadmap: [
    { year: "Year 1 (2026)", milestone: "Fix overfitting, train on full AffectNet, publish Paper 1 (HSSN core), start AffectNet+ experiments", papers: 1 },
    { year: "Year 2 (2027)", milestone: "Publish Paper 2 (soft-labels), extend to video FER (temporal HSSN), develop ablation studies", papers: 2 },
    { year: "Year 3 (2028)", milestone: "Publish Paper 3 (video/temporal HSSN), start real-world application (mental health / HRI), conference presentations", papers: 3 },
    { year: "Year 4 (2029)", milestone: "Publish Paper 4 (application study), compile thesis, final experiments, international collaborations", papers: 4 },
    { year: "Year 5 (2030)", milestone: "Thesis writing, defense preparation, Paper 5 (survey/dataset), PhD graduation!", papers: 5 },
  ],
};

function ScoreGauge({ score, size = 80, color = "#6366f1" }) {
  const r = size / 2 - 8;
  const circ = 2 * Math.PI * r;
  const filled = (score / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#111827" strokeWidth={7} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={color} strokeWidth={7}
        strokeDasharray={`${filled} ${circ}`}
        strokeLinecap="round"
        style={{ transition: "stroke-dasharray 1s ease" }}
      />
      <text
        x="50%" y="54%"
        textAnchor="middle"
        fill={color}
        fontSize={size * 0.22}
        fontWeight="800"
        style={{ transform: "rotate(90deg)", transformOrigin: "center", fontFamily: "monospace" }}
      >
        {score}
      </text>
    </svg>
  );
}

function BarMeter({ value, color = "#6366f1", height = 8 }) {
  return (
    <div style={{ background: "#e2e8f0", borderRadius: 99, height, width: "100%", overflow: "hidden" }}>
      <div style={{
        width: `${value}%`, height: "100%",
        background: `linear-gradient(90deg, ${color}88, ${color})`,
        borderRadius: 99,
        transition: "width 1s ease"
      }} />
    </div>
  );
}

function Tag({ label, color }) {
  const bg = { HIGH: "#ef444422", MED: "#f59e0b22", "VERY HIGH": "#8b5cf622", UNTOUCHED: "#22c55e22" };
  const fg = { HIGH: "#ef4444", MED: "#f59e0b", "VERY HIGH": "#8b5cf6", UNTOUCHED: "#22c55e" };
  return (
    <span style={{
      background: bg[label] || "#33415522",
      color: fg[label] || "#64748b",
      fontSize: 10, fontWeight: 700,
      padding: "2px 7px", borderRadius: 99,
      letterSpacing: 0.5,
    }}>{label}</span>
  );
}

export default function PhDAssessment() {
  const [tab, setTab] = useState("overview");
  const [expanded, setExpanded] = useState(null);

  const tabs = [
    { id: "overview", label: "🎯 Verdict" },
    { id: "criteria", label: "📊 Criteria" },
    { id: "thesis", label: "📚 Thesis Plan" },
    { id: "problems", label: "🔬 Open Problems" },
    { id: "careers", label: "💼 Careers" },
    { id: "roadmap", label: "🗺️ Roadmap" },
    { id: "honest", label: "🪞 Honest Check" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f8fafc",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      color: "#111827",
      padding: "40px 48px",
    }}>
      {/* Header */}
      <div style={{ maxWidth: "1400px", margin: "0 auto", width: "100%" }}>
        <div style={{
          background: "linear-gradient(135deg, #ffffff 0%, #f1f5f9 50%, #ffffff 100%)",
          border: "1px solid #e2e8f0",
          borderRadius: 20,
          padding: "32px 28px 24px",
          marginBottom: 20,
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: -40, right: -40,
            width: 200, height: 200,
            background: "radial-gradient(circle, #6366f133, transparent 70%)",
            borderRadius: "50%",
          }} />
          <div style={{ display: "flex", alignItems: "flex-start", gap: 24, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 220 }}>
              <div style={{
                fontSize: 11, fontWeight: 700, letterSpacing: 3,
                color: "#6366f1", marginBottom: 8, textTransform: "uppercase"
              }}>
                HSSN FACIAL EXPRESSION RECOGNITION
              </div>
              <h1 style={{
                fontSize: 28, fontWeight: 900, lineHeight: 1.2,
                margin: "0 0 8px",
                background: "linear-gradient(135deg, #111827, #a5b4fc)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>
                PhD Readiness Assessment
              </h1>
              <p style={{ color: "#64748b", fontSize: 14, margin: 0, lineHeight: 1.6 }}>
                Comprehensive analysis of your research's PhD potential, publication readiness, career impact, and 5-year development roadmap.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <ScoreGauge score={data.overallVerdict.score} size={100} color={data.overallVerdict.color} />
              <div style={{ fontSize: 12, fontWeight: 800, color: data.overallVerdict.color, letterSpacing: 1 }}>
                {data.overallVerdict.label}
              </div>
              <div style={{ fontSize: 11, color: "#64748b" }}>{data.overallVerdict.sublabel}</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: 6, marginBottom: 20,
          overflowX: "auto", paddingBottom: 4,
        }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: tab === t.id
                ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                : "#ffffff",
              border: `1px solid ${tab === t.id ? "#6366f1" : "#111827"}`,
              color: tab === t.id ? "#fff" : "#64748b",
              padding: "8px 14px", borderRadius: 10,
              fontSize: 12, fontWeight: 700, cursor: "pointer",
              whiteSpace: "nowrap", transition: "all 0.2s",
              flexShrink: 0,
            }}>{t.label}</button>
          ))}
        </div>

        {/* OVERVIEW TAB */}
        {tab === "overview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Big verdict cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
              {[
                { q: "Is it PhD-grade NOW?", a: "Not Yet", sub: "Strong master's foundation", color: "#f59e0b", icon: "⚠️" },
                { q: "CAN it become PhD?", a: "Absolutely", sub: "With 3–4 more contributions", color: "#22c55e", icon: "✅" },
                { q: "Is FER a valid PhD topic?", a: "Yes", sub: "Hundreds of active PhD students", color: "#22c55e", icon: "✅" },
                { q: "Will PhD get you a job?", a: "100% Yes", sub: "AI PhD is gold globally", color: "#22c55e", icon: "🚀" },
              ].map((c, i) => (
                <div key={i} style={{
                  background: "#ffffff", border: `1px solid ${c.color}33`,
                  borderRadius: 14, padding: "18px 16px",
                }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{c.icon}</div>
                  <div style={{ fontSize: 11, color: "#64748b", marginBottom: 4 }}>{c.q}</div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: c.color, marginBottom: 4 }}>{c.a}</div>
                  <div style={{ fontSize: 11, color: "#64748b" }}>{c.sub}</div>
                </div>
              ))}
            </div>

            {/* Current vs PhD required */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20 }}>
              <h3 style={{ margin: "0 0 16px", fontSize: 14, color: "#111827", fontWeight: 700 }}>
                📐 Current Work vs PhD Requirement
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { label: "Publications", current: "0 (1 ready to submit)", required: "3–5 publications" },
                  { label: "Architecture", current: "HSSN (novel for FER)", required: "2–3 architectural variants" },
                  { label: "Datasets", current: "AffectNet 30k subset", required: "3+ datasets, multiple conditions" },
                  { label: "Application", current: "None yet", required: "Real-world deployment study" },
                  { label: "Theory", current: "Empirical only", required: "Theoretical analysis + ablations" },
                  { label: "Novelty angles", current: "1 (spectral-spatial FER)", required: "3–5 distinct contributions" },
                ].map((r, i) => (
                  <div key={i} style={{
                    background: "#f8fafc", borderRadius: 10, padding: "12px 14px",
                    borderLeft: "3px solid #6366f1"
                  }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#6366f1", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>
                      {r.label}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      <div style={{ fontSize: 11 }}>
                        <span style={{ color: "#64748b" }}>Current: </span>
                        <span style={{ color: "#f59e0b", fontWeight: 600 }}>{r.current}</span>
                      </div>
                      <div style={{ fontSize: 11 }}>
                        <span style={{ color: "#64748b" }}>Required: </span>
                        <span style={{ color: "#22c55e", fontWeight: 600 }}>{r.required}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom line */}
            <div style={{
              background: "linear-gradient(135deg, #dcfce722, #10b98122)",
              border: "1px solid #22c55e44",
              borderRadius: 14, padding: 20,
            }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#22c55e", marginBottom: 8 }}>🎯 THE HONEST BOTTOM LINE</div>
              <p style={{ margin: 0, fontSize: 13, color: "#111827", lineHeight: 1.8 }}>
                Your HSSN work is <strong>publishable right now</strong> (Tier 2–3 level). It is <strong>NOT yet a complete PhD</strong> — 
                but it's a <strong>genuinely strong foundation</strong> for one. FER is a legitimate, growing, well-funded PhD research area. 
                With 4 more years, 3–4 more contributions (video FER, soft-labels, applications, theoretical analysis), 
                and the right supervisor, you have everything needed to complete a strong PhD. The spectral-spatial angle 
                is <strong>genuinely novel in FER</strong>, and the field has open problems that align perfectly with your direction.
              </p>
            </div>
          </div>
        )}

        {/* CRITERIA TAB */}
        {tab === "criteria" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {data.criteria.map((c, i) => (
              <div key={c.id} style={{
                background: "#ffffff", border: `1px solid ${c.color}33`,
                borderRadius: 14, overflow: "hidden",
              }}>
                <div
                  style={{ padding: "16px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 16 }}
                  onClick={() => setExpanded(expanded === c.id ? null : c.id)}
                >
                  <div style={{ fontSize: 28 }}>{c.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                      <div>
                        <span style={{ fontSize: 14, fontWeight: 700 }}>{c.label}</span>
                        <span style={{ fontSize: 11, color: "#64748b", marginLeft: 8 }}>Weight: {c.weight}</span>
                      </div>
                      <span style={{
                        fontSize: 11, fontWeight: 800, padding: "3px 10px", borderRadius: 99,
                        background: c.score >= 75 ? "#22c55e22" : c.score >= 60 ? "#f59e0b22" : "#ef444422",
                        color: c.score >= 75 ? "#22c55e" : c.score >= 60 ? "#f59e0b" : "#ef4444",
                        letterSpacing: 1,
                      }}>{c.verdict}</span>
                    </div>
                    <BarMeter value={c.score} color={c.color} />
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                      <span style={{ fontSize: 11, color: "#64748b" }}>{c.current.substring(0, 60)}...</span>
                      <span style={{ fontSize: 13, fontWeight: 800, color: c.color }}>{c.score}/100</span>
                    </div>
                  </div>
                </div>
                {expanded === c.id && (
                  <div style={{ padding: "0 20px 20px", borderTop: `1px solid ${c.color}22` }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
                      <div style={{ background: "#f8fafc", borderRadius: 10, padding: 14 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: "#22c55e", marginBottom: 8 }}>CURRENT STATE</div>
                        <p style={{ margin: 0, fontSize: 12, color: "#64748b", lineHeight: 1.6 }}>{c.current}</p>
                      </div>
                      <div style={{ background: "#f8fafc", borderRadius: 10, padding: 14 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: "#f59e0b", marginBottom: 8 }}>GAP TO CLOSE</div>
                        <p style={{ margin: 0, fontSize: 12, color: "#64748b", lineHeight: 1.6 }}>{c.gap}</p>
                      </div>
                    </div>
                    <div style={{ background: "#f8fafc", borderRadius: 10, padding: 14, marginTop: 12 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: c.color, marginBottom: 10 }}>DETAILED BREAKDOWN</div>
                      {c.detail.map((d, j) => (
                        <div key={j} style={{ fontSize: 12, color: "#64748b", padding: "4px 0", borderBottom: "1px solid #e2e8f0" }}>
                          {d}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* THESIS PLAN TAB */}
        {tab === "thesis" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20, marginBottom: 4 }}>
              <h3 style={{ margin: "0 0 4px", fontSize: 16, fontWeight: 800 }}>🎓 Proposed PhD Thesis Structure</h3>
              <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>
                "Hierarchical Spectral-Spatial Networks for Robust and Efficient Facial Expression Recognition in the Wild"
              </p>
            </div>
            {data.thesisStructure.map((ch, i) => {
              const statusColors = { ready: "#22c55e", "in-progress": "#f59e0b", planned: "#6366f1" };
              const statusLabels = { ready: "READY", "in-progress": "IN PROGRESS", planned: "PLANNED" };
              return (
                <div key={i} style={{
                  background: "#ffffff",
                  border: `1px solid ${statusColors[ch.status]}33`,
                  borderRadius: 14, padding: "16px 20px",
                  display: "flex", gap: 16, alignItems: "flex-start",
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                    background: `${statusColors[ch.status]}22`,
                    border: `2px solid ${statusColors[ch.status]}44`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 14, fontWeight: 800, color: statusColors[ch.status],
                  }}>{i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
                      <div>
                        <span style={{ fontSize: 10, color: "#64748b", marginRight: 8 }}>{ch.chapter}</span>
                        <span style={{ fontSize: 14, fontWeight: 800 }}>{ch.title}</span>
                      </div>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <span style={{
                          fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 99,
                          background: `${statusColors[ch.status]}22`, color: statusColors[ch.status],
                        }}>{statusLabels[ch.status]}</span>
                        <span style={{ fontSize: 10, color: "#64748b" }}>~{ch.duration}</span>
                      </div>
                    </div>
                    <p style={{ margin: 0, fontSize: 12, color: "#64748b", lineHeight: 1.6 }}>{ch.content}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* OPEN PROBLEMS TAB */}
        {tab === "problems" && (
          <div>
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20, marginBottom: 12 }}>
              <h3 style={{ margin: "0 0 6px", fontSize: 15, fontWeight: 800 }}>🔬 Open Research Problems in FER (2026)</h3>
              <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>
                Problems you could tackle in your PhD. "UNTOUCHED" = blue ocean opportunity for you specifically.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {data.openProblems.map((p, i) => (
                <div key={i} style={{
                  background: p.status === "UNTOUCHED" ? "#dcfce715" : "#ffffff",
                  border: `1px solid ${p.status === "UNTOUCHED" ? "#22c55e44" : "#e2e8f0"}`,
                  borderRadius: 12, padding: "12px 16px",
                  display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap",
                }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: 6, flexShrink: 0,
                    background: "#e2e8f0", display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#64748b"
                  }}>{i + 1}</div>
                  <div style={{ flex: 1, minWidth: 140 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 2 }}>{p.problem}</div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 10, color: "#64748b" }}>Difficulty:</span><Tag label={p.difficulty} />
                      <span style={{ fontSize: 10, color: "#64748b" }}>Novelty:</span><Tag label={p.novelty} />
                      <span style={{ fontSize: 10, color: "#64748b" }}>Impact:</span><Tag label={p.impact} />
                    </div>
                  </div>
                  <span style={{
                    fontSize: 10, fontWeight: 800, padding: "4px 10px", borderRadius: 99,
                    background: p.status === "UNTOUCHED" ? "#dcfce7" : p.status === "Very New" ? "#ede9fe" : "#f1f5f9",
                    color: p.status === "UNTOUCHED" ? "#22c55e" : p.status === "Very New" ? "#8b5cf6" : "#64748b",
                    border: `1px solid ${p.status === "UNTOUCHED" ? "#22c55e44" : p.status === "Very New" ? "#8b5cf644" : "#e2e8f0"}`,
                    letterSpacing: 0.5, flexShrink: 0,
                  }}>{p.status}</span>
                </div>
              ))}
            </div>
            <div style={{
              background: "#dcfce722", border: "1px solid #22c55e44",
              borderRadius: 12, padding: 16, marginTop: 12,
            }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#22c55e" }}>🎯 Best fit for your HSSN work: </span>
              <span style={{ fontSize: 12, color: "#16a34a" }}>
                "Spectral-spatial for video FER" is UNTOUCHED territory — perfect for your PhD thesis core contribution.
              </span>
            </div>
          </div>
        )}

        {/* CAREERS TAB */}
        {tab === "careers" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20, marginBottom: 4 }}>
              <h3 style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 800 }}>💼 Career Paths After PhD in FER / Affective AI</h3>
              <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>
                "Fit Score" = how well your spectral-spatial FER specialization matches this path
              </p>
            </div>
            {data.careerPaths.map((c, i) => (
              <div key={i} style={{
                background: "#ffffff", border: "1px solid #e2e8f0",
                borderRadius: 14, padding: "16px 20px",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10, marginBottom: 12 }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 800 }}>{c.path}</div>
                    <div style={{ fontSize: 12, color: "#22c55e", marginTop: 2, fontWeight: 600 }}>{c.salary}</div>
                  </div>
                  <div style={{ display: "flex", gap: 12 }}>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 20, fontWeight: 900, color: "#6366f1" }}>{c.demand}%</div>
                      <div style={{ fontSize: 10, color: "#64748b" }}>Demand</div>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 20, fontWeight: 900, color: "#22c55e" }}>{c.fit}%</div>
                      <div style={{ fontSize: 10, color: "#64748b" }}>Your Fit</div>
                    </div>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#22c55e", marginBottom: 4 }}>PROS</div>
                    {c.pros.map((p, j) => <div key={j} style={{ fontSize: 11, color: "#64748b", padding: "2px 0" }}>✅ {p}</div>)}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#f59e0b", marginBottom: 4 }}>CONS</div>
                    {c.cons.map((p, j) => <div key={j} style={{ fontSize: 11, color: "#64748b", padding: "2px 0" }}>⚠️ {p}</div>)}
                  </div>
                </div>
                <div style={{ fontSize: 11, color: "#64748b", marginBottom: 8 }}>
                  📍 Path: <span style={{ color: "#4f46e5" }}>{c.timeline}</span>
                </div>
                <BarMeter value={c.fit} color="#22c55e" height={6} />
              </div>
            ))}
          </div>
        )}

        {/* ROADMAP TAB */}
        {tab === "roadmap" && (
          <div>
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20, marginBottom: 12 }}>
              <h3 style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 800 }}>🗺️ 5-Year PhD Roadmap</h3>
              <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>From your current work to PhD completion</p>
            </div>
            <div style={{ position: "relative" }}>
              {data.roadmap.map((r, i) => (
                <div key={i} style={{
                  display: "flex", gap: 16, marginBottom: 12, alignItems: "flex-start",
                }}>
                  <div style={{
                    display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0,
                  }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 12,
                      background: `linear-gradient(135deg, #6366f1, #8b5cf6)`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14, fontWeight: 900, color: "#fff",
                    }}>Y{i + 1}</div>
                    {i < data.roadmap.length - 1 && (
                      <div style={{ width: 2, flex: 1, minHeight: 20, background: "#e2e8f0", margin: "4px 0" }} />
                    )}
                  </div>
                  <div style={{
                    flex: 1, background: "#ffffff", border: "1px solid #e2e8f0",
                    borderRadius: 14, padding: "14px 16px",
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, flexWrap: "wrap", gap: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 800, color: "#4f46e5" }}>{r.year}</span>
                      <span style={{
                        fontSize: 10, fontWeight: 700, background: "#22c55e22",
                        color: "#22c55e", padding: "2px 8px", borderRadius: 99,
                      }}>📄 {r.papers} Paper{r.papers > 1 ? "s" : ""} cumulative</span>
                    </div>
                    <p style={{ margin: 0, fontSize: 12, color: "#64748b", lineHeight: 1.7 }}>{r.milestone}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{
              background: "#ffffff", border: "1px solid #6366f144",
              borderRadius: 14, padding: 20, marginTop: 4,
            }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#6366f1", marginBottom: 12 }}>
                🎓 Supervisor Search Strategy
              </div>
              {[
                { tip: "Search for supervisors at UK, EU, Canada, Australia universities", reason: "Funded PhD programs, strong FER groups" },
                { tip: "Look for labs working on: Affective Computing, Computer Vision, HCI", reason: "Direct alignment with your work" },
                { tip: "Email with your HSSN paper draft attached", reason: "Shows you're already productive" },
                { tip: "Target: University of Denver (AffectNet team!), Imperial College, Surrey, INRIA", reason: "Home of AffectNet+ — perfect collaboration" },
                { tip: "Apply to 10–15 supervisors simultaneously", reason: "PhD acceptance is competitive" },
              ].map((t, i) => (
                <div key={i} style={{
                  display: "flex", gap: 10, padding: "8px 0",
                  borderBottom: i < 4 ? "1px solid #e2e8f0" : "none",
                }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: 6, flexShrink: 0,
                    background: "#6366f122", display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: 10, fontWeight: 800, color: "#6366f1"
                  }}>{i + 1}</div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{t.tip}</div>
                    <div style={{ fontSize: 11, color: "#64748b" }}>→ {t.reason}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HONEST CHECK TAB */}
        {tab === "honest" && (
          <div>
            <div style={{ background: "#ffffff", border: "1px solid #f59e0b44", borderRadius: 14, padding: 20, marginBottom: 12 }}>
              <h3 style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 800 }}>🪞 Honest Reality Check</h3>
              <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>
                No sugar-coating. These are the real answers to the hard questions.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {data.honestyMatrix.map((h, i) => (
                <div key={i} style={{
                  background: "#ffffff",
                  border: `1px solid ${h.color}33`,
                  borderRadius: 12, padding: "14px 16px",
                  display: "flex", gap: 14, alignItems: "flex-start",
                }}>
                  <div style={{
                    width: 6, height: 6, borderRadius: "50%",
                    background: h.color, marginTop: 6, flexShrink: 0,
                  }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, color: "#64748b", marginBottom: 4 }}>Q: {h.aspect}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: h.color }}>A: {h.answer}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              background: "linear-gradient(135deg, #ffffff, #1e1b4b)",
              border: "1px solid #6366f144",
              borderRadius: 14, padding: 24, marginTop: 12,
            }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: "#6366f1", marginBottom: 12 }}>
                💬 Personal Assessment
              </div>
              <p style={{ margin: "0 0 12px", fontSize: 13, color: "#64748b", lineHeight: 1.8 }}>
                <strong style={{ color: "#111827" }}>The hard truth:</strong> Your current HSSN work — training from scratch on a 30k subset of AffectNet, 
                achieving 66% with a novel spectral-spatial architecture — is genuinely impressive and publishable. 
                But it is one experiment, not a PhD.
              </p>
              <p style={{ margin: "0 0 12px", fontSize: 13, color: "#64748b", lineHeight: 1.8 }}>
                <strong style={{ color: "#22c55e" }}>The good truth:</strong> You've done the hardest part — built something that works. 
                Most PhD students spend their first year just trying to replicate existing work. 
                You've already created a novel architecture from scratch. That's rare.
              </p>
              <p style={{ margin: 0, fontSize: 13, color: "#64748b", lineHeight: 1.8 }}>
                <strong style={{ color: "#f59e0b" }}>The path forward:</strong> Publish Paper 1 first. 
                Use that to approach PhD supervisors. The combination of your published work + 
                novel architecture + FER background = strong PhD application. 
                Is it worth it? <strong style={{ color: "#22c55e" }}>Yes — an AI PhD opens doors that nothing else does in 2026.</strong>
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{
          textAlign: "center", marginTop: 20,
          fontSize: 11, color: "#334155", padding: "12px 0"
        }}>
          PhD Assessment · HSSN Facial Expression Recognition · February 2026
        </div>
      </div>
    </div>
  );
}
