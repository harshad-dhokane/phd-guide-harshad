import { useState } from "react";

const countries = [
  {
    id: "uk",
    flag: "🇬🇧",
    name: "United Kingdom",
    color: "#3b82f6",
    duration: "3–4 years",
    funding: "Fully Funded (UKRI/EPSRC)",
    stipend: "£20,780/year + fees paid",
    deadline: "Dec–Mar (rolling)",
    fit: 92,
    topUnis: ["University of Edinburgh", "Imperial College London", "University of Surrey (AI/FER lab)", "Cambridge", "Oxford"],
    requirements: [
      { label: "Degree", value: "Bachelor's (1st/2:1) OR Master's preferred", status: "check" },
      { label: "CGPA", value: "3.5/4.0 or 70%+ equivalent", status: "check" },
      { label: "IELTS", value: "6.5–7.0 overall, min 5.5 per section", status: "check" },
      { label: "TOEFL", value: "92–100 (alternative to IELTS)", status: "check" },
      { label: "Research Proposal", value: "2–5 pages detailing PhD plan", status: "critical" },
      { label: "CV/Resume", value: "Academic CV with publications, projects", status: "critical" },
      { label: "References", value: "2–3 academic reference letters", status: "check" },
      { label: "GRE", value: "NOT required (UK doesn't use GRE)", status: "good" },
      { label: "Publications", value: "NOT mandatory but HUGE advantage", status: "bonus" },
      { label: "Supervisor Contact", value: "Email supervisor BEFORE applying", status: "critical" },
    ],
    notes: "UK is ideal — no GRE needed, 3–4 year funded programs, EPSRC/UKRI covers international fees. Surrey and Edinburgh have strong FER/CV groups. Contact supervisors directly first.",
  },
  {
    id: "eu",
    flag: "🇪🇺",
    name: "Europe (ELLIS / Germany / Netherlands)",
    color: "#8b5cf6",
    duration: "3–4 years",
    funding: "Fully Funded (DAAD, NWO, ELLIS)",
    stipend: "€1,500–2,500/month",
    deadline: "Oct–Jan for ELLIS",
    fit: 88,
    topUnis: ["INRIA (France)", "TU Delft", "TU Munich", "Amsterdam", "Max Planck Institute"],
    requirements: [
      { label: "Degree", value: "Bachelor's + Master's usually required", status: "check" },
      { label: "CGPA", value: "Top 20% of class", status: "check" },
      { label: "German/Dutch", value: "NOT needed — courses in English", status: "good" },
      { label: "IELTS/TOEFL", value: "6.5 IELTS or 92 TOEFL", status: "check" },
      { label: "Research Proposal", value: "3–5 pages required", status: "critical" },
      { label: "CV", value: "Europass format or academic CV", status: "critical" },
      { label: "References", value: "2–3 letters", status: "check" },
      { label: "GRE", value: "Generally NOT required", status: "good" },
      { label: "ELLIS Program", value: "International PhD program — very competitive", status: "bonus" },
    ],
    notes: "ELLIS program covers Human Behavior, Psychology & Emotion — perfect for FER. Germany (DAAD scholarship) offers full funding. Very research-focused culture.",
  },
  {
    id: "usa",
    flag: "🇺🇸",
    name: "United States",
    color: "#ef4444",
    duration: "4–6 years",
    funding: "TA/RA Assistantship (stipend + waiver)",
    stipend: "$20,000–$40,000/year",
    deadline: "Dec 1 – Jan 15 (strict)",
    fit: 78,
    topUnis: ["CMU", "MIT", "Stanford", "Georgia Tech", "University of Denver (AffectNet team)"],
    requirements: [
      { label: "Degree", value: "Bachelor's (Master's recommended for top schools)", status: "check" },
      { label: "GPA", value: "3.5/4.0 minimum, 3.7+ for top schools", status: "check" },
      { label: "GRE", value: "Optional at most schools (was required pre-2022)", status: "check" },
      { label: "TOEFL", value: "100+ (or IELTS 7.5+)", status: "check" },
      { label: "SOP", value: "Statement of Purpose (2 pages) — CRITICAL", status: "critical" },
      { label: "References", value: "3 strong letters (academics preferred)", status: "critical" },
      { label: "Research Experience", value: "Publications/research = HUGE advantage", status: "critical" },
      { label: "CV", value: "Academic CV emphasizing research output", status: "check" },
      { label: "Writing Sample", value: "Sometimes required (paper draft is ideal)", status: "bonus" },
    ],
    notes: "Most competitive globally. BUT your HSSN paper + from-scratch training = strong portfolio. University of Denver (AffectNet authors!) is achievable target. GRE now optional at most programs.",
  },
  {
    id: "canada",
    flag: "🇨🇦",
    name: "Canada",
    color: "#ef4444",
    duration: "4–5 years",
    funding: "TA/RA + NSERC scholarship",
    stipend: "CAD $18,000–$25,000/year",
    deadline: "Dec–Feb",
    fit: 85,
    topUnis: ["UofT", "McGill", "University of Waterloo", "UBC", "Mila (Montreal AI Institute)"],
    requirements: [
      { label: "Degree", value: "Bachelor's (Master's strongly preferred)", status: "check" },
      { label: "GPA", value: "3.5/4.0 or A- equivalent", status: "check" },
      { label: "IELTS", value: "6.5 overall", status: "check" },
      { label: "TOEFL", value: "90–100", status: "check" },
      { label: "GRE", value: "Optional at most schools", status: "good" },
      { label: "Research Proposal", value: "Required (2–3 pages)", status: "critical" },
      { label: "References", value: "3 letters", status: "check" },
      { label: "Supervisor Match", value: "Find supervisor FIRST — they sponsor you", status: "critical" },
      { label: "NSERC", value: "Can apply for NSERC scholarship as international", status: "bonus" },
    ],
    notes: "MILA in Montreal is a world-leading AI institute. Easier than USA, more funding, immigration-friendly. Supervisor-first model (supervisor decides, then university). Strong for AI/CV.",
  },
  {
    id: "australia",
    flag: "🇦🇺",
    name: "Australia",
    color: "#22c55e",
    duration: "3–4 years",
    funding: "RTP Scholarship (Research Training Program)",
    stipend: "AUD $30,000/year (tax-free)",
    deadline: "Oct–Mar (multiple intakes)",
    fit: 82,
    topUnis: ["ANU", "University of Melbourne", "UNSW", "University of Sydney", "Monash"],
    requirements: [
      { label: "Degree", value: "Bachelor's Honours or Master's", status: "check" },
      { label: "GPA", value: "3.5/4.0 or 75%+ (credit average)", status: "check" },
      { label: "IELTS", value: "6.5 overall (some need 7.0)", status: "check" },
      { label: "TOEFL", value: "90+", status: "check" },
      { label: "GRE", value: "NOT required", status: "good" },
      { label: "Research Proposal", value: "1–3 pages preferred", status: "critical" },
      { label: "References", value: "2–3 letters", status: "check" },
      { label: "Supervisor Contact", value: "Email supervisor before applying", status: "critical" },
      { label: "Publications", value: "Not required but very helpful", status: "bonus" },
    ],
    notes: "Very accessible for international students. RTP scholarship covers fees + stipend. Good QoL. Strong computer vision groups. Multiple intakes per year (more flexible deadlines).",
  },
  {
    id: "uae",
    flag: "🇦🇪",
    name: "UAE (MBZUAI)",
    color: "#f59e0b",
    duration: "4 years",
    funding: "Fully Funded + Housing + Visa",
    stipend: "AED 8,000–12,000/month (~₹1.8–2.7L/month!)",
    deadline: "Rolling (Dec 15 for major intake)",
    fit: 90,
    topUnis: ["MBZUAI (Mohamed bin Zayed Univ of AI)", "Khalifa University", "NYU Abu Dhabi"],
    requirements: [
      { label: "Degree", value: "Bachelor's OR Master's (either fine)", status: "check" },
      { label: "CGPA", value: "3.0–3.2/4.0 minimum", status: "check" },
      { label: "IELTS", value: "6.0 overall", status: "check" },
      { label: "TOEFL", value: "90 IBT", status: "check" },
      { label: "GRE", value: "Optional — NOT required", status: "good" },
      { label: "Research Statement", value: "Required (comprehensive)", status: "critical" },
      { label: "References", value: "2–3 letters", status: "check" },
      { label: "Publications", value: "Strong advantage, not required", status: "bonus" },
      { label: "Entry Test", value: "May require internal test", status: "check" },
    ],
    notes: "🔥 HIGHLY RECOMMENDED for you! MBZUAI is world-class AI university. Exceptional funding (tax-free UAE salary level). Strong AI/CV faculty. No GRE. Easier acceptance than USA/UK top schools. Perfect strategic choice.",
  },
];

const yourStrengths = [
  { item: "HSSN Architecture (novel for FER)", strength: 90, type: "strength", icon: "🏗️" },
  { item: "From-scratch training (no pretrained model)", strength: 85, type: "strength", icon: "⚡" },
  { item: "MediaPipe preprocessing pipeline", strength: 75, type: "strength", icon: "📷" },
  { item: "70% validation accuracy (competitive)", strength: 78, type: "strength", icon: "📊" },
  { item: "Awareness of AffectNet+ (very current)", strength: 80, type: "strength", icon: "🎯" },
  { item: "Publications (0 currently)", strength: 20, type: "gap", icon: "📄" },
  { item: "Master's degree (if you have one)", strength: 70, type: "check", icon: "🎓" },
  { item: "IELTS/TOEFL score", strength: 0, type: "todo", icon: "🗣️" },
  { item: "Research proposal written", strength: 0, type: "todo", icon: "📝" },
  { item: "Reference letters lined up", strength: 0, type: "todo", icon: "✉️" },
];

const actionPlan = [
  {
    phase: "Phase 1",
    title: "RIGHT NOW (Feb–Apr 2026)",
    color: "#ef4444",
    urgent: true,
    steps: [
      { step: "Fix overfitting → Train on full AffectNet 280k", time: "3–4 weeks", priority: "CRITICAL" },
      { step: "Submit Paper 1 (HSSN core) to WACV/FG 2027", time: "6–8 weeks", priority: "CRITICAL" },
      { step: "Book IELTS exam (need 6.5–7.0)", time: "Book now, exam in 4 weeks", priority: "CRITICAL" },
      { step: "Update academic CV with HSSN project", time: "1 week", priority: "HIGH" },
      { step: "Ask 2–3 professors for reference letters", time: "Immediately", priority: "HIGH" },
    ],
  },
  {
    phase: "Phase 2",
    title: "PREPARATION (May–Aug 2026)",
    color: "#f59e0b",
    urgent: false,
    steps: [
      { step: "Write Research Proposal (HSSN → PhD plan)", time: "3–4 weeks", priority: "CRITICAL" },
      { step: "Identify 10–15 target supervisors worldwide", time: "2 weeks", priority: "HIGH" },
      { step: "Email supervisors (cold email with proposal attached)", time: "Ongoing", priority: "HIGH" },
      { step: "Start AffectNet+ experiments (Paper 2 prep)", time: "Parallel", priority: "MEDIUM" },
      { step: "Prepare SOP (Statement of Purpose)", time: "2 weeks", priority: "HIGH" },
    ],
  },
  {
    phase: "Phase 3",
    title: "APPLICATIONS (Sep–Dec 2026)",
    color: "#22c55e",
    urgent: false,
    steps: [
      { step: "Apply to MBZUAI (rolling deadline, easiest funded)", time: "Sep 2026", priority: "HIGH" },
      { step: "Apply to UK universities (EPSRC funded positions)", time: "Oct–Nov 2026", priority: "HIGH" },
      { step: "Apply to Canada (MILA, Waterloo, UofT)", time: "Nov–Dec 2026", priority: "MEDIUM" },
      { step: "Apply to USA programs (if GPA qualifies)", time: "Dec 1–15, 2026", priority: "MEDIUM" },
      { step: "Ideally: Paper 1 accepted by now (huge boost!)", time: "Oct–Nov 2026", priority: "BONUS" },
    ],
  },
  {
    phase: "Phase 4",
    title: "INTERVIEWS (Jan–Mar 2027)",
    color: "#6366f1",
    urgent: false,
    steps: [
      { step: "PhD interviews (technical + research discussion)", time: "30–60 min video call", priority: "CRITICAL" },
      { step: "Demo your HSSN work live (visualizations help)", time: "Prepare demo", priority: "HIGH" },
      { step: "Discuss thesis plan confidently", time: "Use roadmap from earlier", priority: "HIGH" },
      { step: "Negotiate funding/stipend terms", time: "After offer", priority: "MEDIUM" },
      { step: "Start PhD! 🎉", time: "Sep/Oct 2027", priority: "GOAL" },
    ],
  },
];

const emailTemplate = `Subject: PhD Inquiry – Hierarchical Spectral-Spatial Networks for Facial Expression Recognition

Dear Professor [Name],

I am writing to express my strong interest in pursuing a PhD under your supervision in the area of facial expression recognition and affective computing.

I have recently developed HSSN (Hierarchical Spectral-Spatial Network), a novel lightweight architecture for facial expression recognition that combines FFT-based frequency domain features with hierarchical spatial processing. Trained entirely from scratch (no pretrained models), the architecture achieves competitive accuracy on AffectNet using only 2.6M parameters — approximately 17× more efficient than current state-of-the-art methods.

Key aspects of my work:
• Novel application of spectral-spatial fusion (proven in hyperspectral imaging) to FER
• From-scratch training on AffectNet with MediaPipe-based alignment preprocessing
• 66% accuracy on AffectNet-8 (test), 70% validation — targeting 68–69% with full dataset
• Currently preparing a paper for submission to [WACV/FG 2027]

My proposed PhD direction would extend HSSN to: (1) soft-label training with AffectNet+, (2) temporal/video-based expression recognition, and (3) real-world deployment in [specific application related to supervisor's work].

I would be grateful for the opportunity to discuss potential supervision. I have attached my CV and a brief research proposal for your consideration.

Thank you for your time.

Sincerely,
[Your Name]
[Email] | [LinkedIn] | [GitHub with HSSN code]`;

const researchProposalStructure = [
  { section: "Title", content: "Hierarchical Spectral-Spatial Networks for Robust Facial Expression Recognition", pages: "1 line" },
  { section: "Abstract", content: "150-word summary: problem, your approach, expected contributions, significance", pages: "0.5 page" },
  { section: "Problem Statement", content: "FER challenges: label noise, class imbalance, occlusion, deployment constraints", pages: "0.5 page" },
  { section: "Background & Literature", content: "Current FER methods, spectral-spatial in other domains, research gap", pages: "1 page" },
  { section: "Preliminary Work", content: "YOUR HSSN — architecture, methodology, results (66–70%)", pages: "1 page" },
  { section: "Research Objectives", content: "3–4 specific research questions you will answer in your PhD", pages: "0.5 page" },
  { section: "Methodology", content: "Year 1–4 plan: soft-labels, video FER, application study, theoretical analysis", pages: "1 page" },
  { section: "Expected Contributions", content: "3–5 novel contributions (publications, datasets, applications)", pages: "0.5 page" },
  { section: "References", content: "20–30 key citations from your bibliography", pages: "0.5 page" },
];

function ProgressBar({ value, color = "#6366f1", height = 8, animated = true }) {
  return (
    <div style={{ background: "#e2e8f0", borderRadius: 99, height, overflow: "hidden", width: "100%" }}>
      <div style={{
        width: `${value}%`, height: "100%",
        background: `linear-gradient(90deg, ${color}80, ${color})`,
        borderRadius: 99,
        transition: animated ? "width 1s ease" : "none",
      }} />
    </div>
  );
}

function StatusBadge({ status }) {
  const config = {
    check: { bg: "#e0e7ff", color: "#3b82f6", label: "Required" },
    critical: { bg: "#fee2e2", color: "#ef4444", label: "Critical" },
    good: { bg: "#dcfce7", color: "#10b981", label: "✓ Not Needed" },
    bonus: { bg: "#ede9fe", color: "#8b5cf6", label: "Bonus" },
  };
  const c = config[status] || config.check;
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, padding: "2px 8px",
      borderRadius: 99, background: c.bg, color: c.color,
      letterSpacing: 0.5, whiteSpace: "nowrap",
    }}>{c.label}</span>
  );
}

export default function PhDApplicationGuide() {
  const [tab, setTab] = useState("overview");
  const [selectedCountry, setSelectedCountry] = useState("uk");
  const country = countries.find(c => c.id === selectedCountry);

  const tabs = [
    { id: "overview", label: "📋 Your Strengths" },
    { id: "countries", label: "🌍 Countries" },
    { id: "action", label: "📅 Action Plan" },
    { id: "email", label: "📧 Email Template" },
    { id: "proposal", label: "📝 Research Proposal" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f8fafc",
      color: "#111827",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      padding: "40px 48px",
    }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", width: "100%" }}>

        {/* Header */}
        <div style={{
          background: "linear-gradient(135deg, #ffffff 0%, #f1f5f9 50%, #ffffff 100%)",
          border: "1px solid #3b82f633",
          borderRadius: 20,
          padding: "28px 24px",
          marginBottom: 20,
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(ellipse at 80% 50%, #3b82f615, transparent 70%)",
          }} />
          <div style={{ position: "relative" }}>
            <div style={{
              fontSize: 10, letterSpacing: 4, color: "#3b82f6",
              fontWeight: 700, marginBottom: 10, textTransform: "uppercase"
            }}>
              HSSN RESEARCH · PhD APPLICATION GUIDE 2026–2027
            </div>
            <h1 style={{
              fontSize: 26, fontWeight: 900, margin: "0 0 10px",
              background: "linear-gradient(135deg, #111827, #3b82f6)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              fontFamily: "'DM Sans', sans-serif",
            }}>Can You Apply for PhD With Your Current Work?</h1>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {[
                { label: "Short Answer", value: "YES, start now", color: "#22c55e" },
                { label: "Best Country", value: "UK / UAE / Canada", color: "#3b82f6" },
                { label: "Ideal Timeline", value: "Apply Sep–Dec 2026", color: "#f59e0b" },
                { label: "Biggest Asset", value: "HSSN Paper Draft", color: "#8b5cf6" },
              ].map((b, i) => (
                <div key={i} style={{
                  background: "#ffffff", border: `1px solid ${b.color}33`,
                  borderRadius: 10, padding: "8px 14px",
                }}>
                  <div style={{ fontSize: 9, color: "#64748b", letterSpacing: 1, textTransform: "uppercase" }}>{b.label}</div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: b.color, marginTop: 2 }}>{b.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 6, marginBottom: 20, overflowX: "auto", paddingBottom: 4 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: tab === t.id ? "linear-gradient(135deg, #3b82f6, #3b82f6)" : "#ffffff",
              border: `1px solid ${tab === t.id ? "#3b82f6" : "#111827"}`,
              color: tab === t.id ? "#fff" : "#64748b",
              padding: "8px 14px", borderRadius: 10,
              fontSize: 12, fontWeight: 700, cursor: "pointer",
              whiteSpace: "nowrap", flexShrink: 0,
              transition: "all 0.2s",
            }}>{t.label}</button>
          ))}
        </div>

        {/* YOUR STRENGTHS TAB */}
        {tab === "overview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{
              background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20,
            }}>
              <h3 style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 800, fontFamily: "sans-serif" }}>
                📋 How Strong Is Your PhD Application Right Now?
              </h3>
              <p style={{ margin: "0 0 16px", fontSize: 12, color: "#64748b" }}>
                Honest scoring of each element of a PhD application, based on your current work.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {yourStrengths.map((s, i) => {
                  const typeConfig = {
                    strength: { color: "#22c55e", label: "STRONG" },
                    gap: { color: "#ef4444", label: "GAP" },
                    check: { color: "#f59e0b", label: "VERIFY" },
                    todo: { color: "#64748b", label: "TODO" },
                  };
                  const tc = typeConfig[s.type];
                  return (
                    <div key={i} style={{
                      background: "#f8fafc", borderRadius: 10, padding: "12px 14px",
                      borderLeft: `3px solid ${tc.color}66`,
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ fontSize: 18 }}>{s.icon}</span>
                          <span style={{ fontSize: 13, fontWeight: 600, fontFamily: "sans-serif" }}>{s.item}</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{
                            fontSize: 10, fontWeight: 800, padding: "2px 8px", borderRadius: 99,
                            background: `${tc.color}22`, color: tc.color,
                          }}>{tc.label}</span>
                          <span style={{ fontSize: 13, fontWeight: 800, color: tc.color, minWidth: 32, textAlign: "right" }}>
                            {s.strength > 0 ? `${s.strength}%` : "—"}
                          </span>
                        </div>
                      </div>
                      {s.strength > 0 && <ProgressBar value={s.strength} color={tc.color} />}
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{
              display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12,
            }}>
              <div style={{
                background: "#dcfce715", border: "1px solid #22c55e33",
                borderRadius: 14, padding: 18,
              }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#22c55e", marginBottom: 10, fontFamily: "sans-serif" }}>
                  ✅ What You Already Have
                </div>
                {["Novel HSSN architecture for FER", "Competitive 66–70% accuracy results", "MediaPipe alignment pipeline", "Deep understanding of the field", "Knowledge of AffectNet+ (very current)", "Architecture code (GitHub-ready)"].map((x, i) => (
                  <div key={i} style={{ fontSize: 12, color: "#16a34a", padding: "4px 0", borderBottom: "1px solid #dcfce7" }}>
                    ✓ {x}
                  </div>
                ))}
              </div>
              <div style={{
                background: "#fee2e215", border: "1px solid #ef444433",
                borderRadius: 14, padding: 18,
              }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#ef4444", marginBottom: 10, fontFamily: "sans-serif" }}>
                  🔴 What You Still Need
                </div>
                {[
                  ["IELTS 6.5–7.0", "Book exam ASAP (4 weeks prep)"],
                  ["Published paper", "Submit HSSN to conference"],
                  ["Research proposal", "2–5 pages (template below)"],
                  ["Reference letters", "Ask professors now"],
                  ["Updated academic CV", "Add HSSN project + code link"],
                  ["Supervisor contact", "Email 10–15 supervisors"],
                ].map(([x, sub], i) => (
                  <div key={i} style={{ padding: "5px 0", borderBottom: "1px solid #fee2e2" }}>
                    <div style={{ fontSize: 12, color: "#dc2626" }}>✗ {x}</div>
                    <div style={{ fontSize: 10, color: "#64748b" }}>→ {sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* COUNTRIES TAB */}
        {tab === "countries" && (
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
              {countries.map(c => (
                <button key={c.id} onClick={() => setSelectedCountry(c.id)} style={{
                  background: selectedCountry === c.id ? `${c.color}22` : "#ffffff",
                  border: `1px solid ${selectedCountry === c.id ? c.color : "#111827"}`,
                  color: selectedCountry === c.id ? c.color : "#64748b",
                  padding: "8px 14px", borderRadius: 10,
                  fontSize: 12, fontWeight: 700, cursor: "pointer",
                  transition: "all 0.2s", display: "flex", alignItems: "center", gap: 6,
                }}>
                  <span>{c.flag}</span>
                  <span>{c.name.split(" ")[0]}</span>
                  <span style={{ fontSize: 11, opacity: 0.8 }}>{c.fit}%</span>
                </button>
              ))}
            </div>

            {country && (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {/* Country Header */}
                <div style={{
                  background: "#ffffff", border: `1px solid ${country.color}44`,
                  borderRadius: 14, padding: "20px",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                    <div>
                      <div style={{ fontSize: 24, marginBottom: 6 }}>{country.flag}</div>
                      <h3 style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 900, fontFamily: "sans-serif" }}>{country.name}</h3>
                      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                        <div><span style={{ fontSize: 10, color: "#64748b" }}>Duration: </span><span style={{ fontSize: 12, color: "#111827", fontWeight: 700 }}>{country.duration}</span></div>
                        <div><span style={{ fontSize: 10, color: "#64748b" }}>Funding: </span><span style={{ fontSize: 12, color: "#22c55e", fontWeight: 700 }}>{country.funding}</span></div>
                        <div><span style={{ fontSize: 10, color: "#64748b" }}>Stipend: </span><span style={{ fontSize: 12, color: "#22c55e", fontWeight: 700 }}>{country.stipend}</span></div>
                        <div><span style={{ fontSize: 10, color: "#64748b" }}>Deadline: </span><span style={{ fontSize: 12, color: "#f59e0b", fontWeight: 700 }}>{country.deadline}</span></div>
                      </div>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 32, fontWeight: 900, color: country.color }}>{country.fit}%</div>
                      <div style={{ fontSize: 11, color: "#64748b" }}>Your Fit Score</div>
                      <ProgressBar value={country.fit} color={country.color} height={6} />
                    </div>
                  </div>
                </div>

                {/* Requirements Table */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, overflow: "hidden" }}>
                  <div style={{ padding: "14px 16px", borderBottom: "1px solid #e2e8f0", background: "#f8fafc" }}>
                    <span style={{ fontSize: 13, fontWeight: 800, fontFamily: "sans-serif" }}>📋 Application Requirements</span>
                  </div>
                  {country.requirements.map((r, i) => (
                    <div key={i} style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      padding: "10px 16px",
                      borderBottom: i < country.requirements.length - 1 ? "1px solid #ffffff" : "none",
                      background: i % 2 === 0 ? "#ffffff" : "#f8fafc",
                      gap: 12, flexWrap: "wrap",
                    }}>
                      <div style={{ flex: 1, minWidth: 100 }}>
                        <div style={{ fontSize: 12, fontWeight: 700 }}>{r.label}</div>
                        <div style={{ fontSize: 11, color: "#64748b" }}>{r.value}</div>
                      </div>
                      <StatusBadge status={r.status} />
                    </div>
                  ))}
                </div>

                {/* Top Universities */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 16 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: "#111827", marginBottom: 12, fontFamily: "sans-serif" }}>
                    🏛️ Target Universities / Institutions
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {country.topUnis.map((uni, i) => (
                      <span key={i} style={{
                        fontSize: 11, padding: "5px 12px", borderRadius: 99,
                        background: `${country.color}15`, color: country.color,
                        border: `1px solid ${country.color}33`, fontWeight: 600,
                      }}>{uni}</span>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div style={{
                  background: `${country.color}10`, border: `1px solid ${country.color}33`,
                  borderRadius: 14, padding: 16,
                }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: country.color, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>
                    💡 Strategic Notes for You
                  </div>
                  <p style={{ margin: 0, fontSize: 12, color: "#64748b", lineHeight: 1.7, fontFamily: "sans-serif" }}>{country.notes}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ACTION PLAN TAB */}
        {tab === "action" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {actionPlan.map((phase, pi) => (
              <div key={pi} style={{
                background: "#ffffff", border: `1px solid ${phase.color}33`, borderRadius: 14,
                overflow: "hidden",
              }}>
                <div style={{
                  padding: "14px 18px",
                  background: `${phase.color}10`,
                  borderBottom: `1px solid ${phase.color}22`,
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                }}>
                  <div>
                    <span style={{ fontSize: 10, fontWeight: 700, color: `${phase.color}99`, letterSpacing: 2, textTransform: "uppercase" }}>
                      {phase.phase}
                    </span>
                    <h3 style={{ margin: "2px 0 0", fontSize: 14, fontWeight: 800, color: phase.color, fontFamily: "sans-serif" }}>
                      {phase.title}
                    </h3>
                  </div>
                  {phase.urgent && (
                    <span style={{
                      fontSize: 10, fontWeight: 800, padding: "4px 10px", borderRadius: 99,
                      background: "#ef444422", color: "#ef4444", border: "1px solid #ef444444",
                      animation: "pulse 2s infinite",
                    }}>🔥 URGENT</span>
                  )}
                </div>
                <div>
                  {phase.steps.map((s, si) => {
                    const pConfig = {
                      CRITICAL: { bg: "#fee2e211", color: "#ef4444", dot: "#ef4444" },
                      HIGH: { bg: "#3b2a0511", color: "#f59e0b", dot: "#f59e0b" },
                      MEDIUM: { bg: "#1a2b1a11", color: "#166534", dot: "#22c55e" },
                      BONUS: { bg: "#ede9fe11", color: "#c4b5fd", dot: "#8b5cf6" },
                      GOAL: { bg: "#dbeafe", color: "#3b82f6", dot: "#3b82f6" },
                    };
                    const pc = pConfig[s.priority] || pConfig.MEDIUM;
                    return (
                      <div key={si} style={{
                        display: "flex", gap: 12, padding: "11px 18px",
                        borderBottom: si < phase.steps.length - 1 ? "1px solid #111827" : "none",
                        alignItems: "flex-start",
                      }}>
                        <div style={{
                          width: 8, height: 8, borderRadius: "50%",
                          background: pc.dot, marginTop: 4, flexShrink: 0,
                        }} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13, fontWeight: 600, fontFamily: "sans-serif" }}>{s.step}</div>
                          <div style={{ fontSize: 10, color: "#64748b", marginTop: 2 }}>⏱ {s.time}</div>
                        </div>
                        <span style={{
                          fontSize: 9, fontWeight: 800, padding: "2px 8px", borderRadius: 99,
                          background: pc.bg, color: pc.color, letterSpacing: 0.5,
                          flexShrink: 0, alignSelf: "center", border: `1px solid ${pc.dot}22`,
                        }}>{s.priority}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* EMAIL TEMPLATE TAB */}
        {tab === "email" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20 }}>
              <h3 style={{ margin: "0 0 6px", fontSize: 15, fontWeight: 800, fontFamily: "sans-serif" }}>📧 Cold Email to Supervisor Template</h3>
              <p style={{ margin: "0 0 16px", fontSize: 12, color: "#64748b" }}>
                Copy, customize with professor's name and their specific research, and send. Short, direct, professional.
              </p>
              <div style={{
                background: "#f8fafc", border: "1px solid #334155",
                borderRadius: 10, padding: "16px", fontFamily: "monospace",
              }}>
                <pre style={{
                  margin: 0, fontSize: 11, color: "#64748b",
                  whiteSpace: "pre-wrap", lineHeight: 1.8,
                }}>{emailTemplate}</pre>
              </div>
            </div>

            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20 }}>
              <h3 style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 800, fontFamily: "sans-serif" }}>
                💡 Tips for Higher Response Rate
              </h3>
              {[
                ["Personalize every email", "Mention 1–2 specific papers the professor has written. Shows you actually read their work."],
                ["Keep it under 250 words", "Busy professors don't read long emails. Be concise."],
                ["Attach your CV + proposal", "Makes it easy for them to evaluate you immediately."],
                ["Mention HSSN specifically", "A concrete project shows you're already productive — rare for prospective students."],
                ["Follow up once after 2 weeks", "One polite follow-up is acceptable if no response."],
                ["Target University of Denver", "The AffectNet+ team! Direct relevance to your work. Perfect fit."],
                ["Apply to 10–15 supervisors", "Response rate is 10–30%. Volume matters."],
              ].map(([tip, detail], i) => (
                <div key={i} style={{
                  padding: "8px 0", borderBottom: i < 6 ? "1px solid #111827" : "none",
                }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#111827", fontFamily: "sans-serif" }}>→ {tip}</div>
                  <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>{detail}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20 }}>
              <h3 style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 800, fontFamily: "sans-serif" }}>
                🎯 Priority Supervisors to Email (FER / Affective Computing)
              </h3>
              {[
                { name: "Mohammad H. Mahoor", uni: "University of Denver, USA", reason: "Created AffectNet + AffectNet+ — perfect match!", fit: "★★★★★" },
                { name: "Maja Pantic", uni: "Imperial College London + Meta AI", reason: "World-leading affective computing researcher", fit: "★★★★★" },
                { name: "Ioannis Patras", uni: "Queen Mary University London", reason: "FER, action units, affective computing", fit: "★★★★☆" },
                { name: "Michel Valstar", uni: "University of Nottingham", reason: "FERA challenge organizer, facial AU expert", fit: "★★★★☆" },
                { name: "Any MBZUAI CV faculty", uni: "MBZUAI, UAE", reason: "Best funding, strong AI focus, achievable entry", fit: "★★★★★" },
                { name: "Any faculty @ MILA", uni: "Montreal Institute for Learning Algorithms", reason: "World-class AI research hub in Canada", fit: "★★★★☆" },
              ].map((s, i) => (
                <div key={i} style={{
                  padding: "10px 0", borderBottom: i < 5 ? "1px solid #111827" : "none",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#3b82f6", fontFamily: "sans-serif" }}>{s.name}</span>
                    <span style={{ fontSize: 12, color: "#f59e0b" }}>{s.fit}</span>
                  </div>
                  <div style={{ fontSize: 11, color: "#64748b" }}>{s.uni}</div>
                  <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>→ {s.reason}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* RESEARCH PROPOSAL TAB */}
        {tab === "proposal" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20 }}>
              <h3 style={{ margin: "0 0 6px", fontSize: 15, fontWeight: 800, fontFamily: "sans-serif" }}>
                📝 Research Proposal Structure (2–5 pages)
              </h3>
              <p style={{ margin: "0 0 16px", fontSize: 12, color: "#64748b" }}>
                Your HSSN work IS your preliminary data — most applicants don't have this. Use it as your biggest strength.
              </p>
              {researchProposalStructure.map((r, i) => (
                <div key={i} style={{
                  display: "flex", gap: 14, padding: "12px 0",
                  borderBottom: i < researchProposalStructure.length - 1 ? "1px solid #111827" : "none",
                  alignItems: "flex-start",
                }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                    background: "#6366f122",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 800, color: "#4f46e5",
                  }}>{i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 6 }}>
                      <span style={{ fontSize: 13, fontWeight: 800, color: "#111827", fontFamily: "sans-serif" }}>{r.section}</span>
                      <span style={{ fontSize: 10, color: "#64748b", fontStyle: "italic" }}>~{r.pages}</span>
                    </div>
                    <p style={{ margin: "4px 0 0", fontSize: 12, color: "#64748b", lineHeight: 1.6, fontFamily: "sans-serif" }}>{r.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              background: "#dcfce715", border: "1px solid #22c55e33",
              borderRadius: 14, padding: 20,
            }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#22c55e", marginBottom: 12, fontFamily: "sans-serif" }}>
                🌟 Your Secret Weapon: Preliminary Results
              </div>
              <p style={{ margin: "0 0 12px", fontSize: 13, color: "#166534", lineHeight: 1.7, fontFamily: "sans-serif" }}>
                Most PhD applicants write a proposal saying "I plan to do X." You already DID it. You have:
              </p>
              {[
                "Working HSSN architecture (code exists, results achieved)",
                "66–70% accuracy on AffectNet (actual numbers to show)",
                "Understanding of the field's gaps (AffectNet+, overfitting, etc.)",
                "Clear 5-year roadmap (video FER, soft-labels, applications)",
                "Literature understanding (70+ papers analyzed)",
              ].map((x, i) => (
                <div key={i} style={{
                  fontSize: 12, color: "#166534", padding: "5px 0",
                  borderBottom: i < 4 ? "1px solid #dcfce7" : "none",
                  fontFamily: "sans-serif",
                }}>
                  ✅ {x}
                </div>
              ))}
              <p style={{ margin: "12px 0 0", fontSize: 12, color: "#10b981", fontWeight: 700, fontFamily: "sans-serif" }}>
                → This is what "strong preliminary work" means. Put it front and center in your proposal.
              </p>
            </div>

            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 20 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#4f46e5", marginBottom: 12, fontFamily: "sans-serif" }}>
                📌 3 Research Questions to Include in Your Proposal
              </div>
              {[
                {
                  q: "RQ1: Can hierarchical spectral-spatial feature fusion outperform spatial-only FER methods under lightweight constraints (<5M parameters)?",
                  why: "Your current HSSN directly addresses this — you have preliminary results",
                },
                {
                  q: "RQ2: How do soft-probability labels (AffectNet+) affect the generalization of spectral-spatial models in capturing compound facial expressions?",
                  why: "Ties your work to the newest dataset, novelty of soft-labels",
                },
                {
                  q: "RQ3: Can temporal hierarchical spectral-spatial networks (video-HSSN) capture micro-expression dynamics in unconstrained real-world conditions?",
                  why: "Future direction — shows your PhD isn't just one paper",
                },
              ].map((rq, i) => (
                <div key={i} style={{
                  background: "#f8fafc", borderRadius: 10, padding: "12px 14px",
                  marginBottom: i < 2 ? 8 : 0, borderLeft: "3px solid #6366f1",
                }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#111827", marginBottom: 6, lineHeight: 1.5, fontFamily: "sans-serif" }}>
                    {rq.q}
                  </div>
                  <div style={{ fontSize: 11, color: "#64748b" }}>→ Why it works: {rq.why}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 11, color: "#111827", padding: "10px 0" }}>
          PhD Application Guide · HSSN FER Research · February 2026
        </div>
      </div>
    </div>
  );
}
