import { useState } from "react";

const institutes = [
  {
    id: "iisc",
    name: "IISc Bangalore",
    short: "IISc",
    rank: "#1 Research Institute India",
    color: "#f59e0b",
    icon: "🏛️",
    fit: 95,
    type: "Premier",
    location: "Bangalore",
    duration: "5–6 years (BTech entry) / 4–5 years (MTech entry)",
    stipend: "₹37,000/month → ₹42,000/month (after comprehensive exam)",
    deadline: "Feb–March (Aug cycle) | Oct–Nov (Jan cycle)",
    gate_required: true,
    departments: ["CSA (Computer Science)", "ECE (Electrical)", "CDS (Computational Data Science)"],
    requirements: [
      { label: "Qualifying Degree", value: "BTech/BE in CS/ECE/EE/IT OR MTech equivalent", critical: true },
      { label: "GATE Score", value: "Valid GATE (CS paper preferred) — 2023/24/25 valid", critical: true },
      { label: "GATE Alternative", value: "JRF (CSIR-UGC/UGC-NET) — better than GATE alone", critical: false },
      { label: "CGPA (BTech mode)", value: "No minimum but higher = better shortlisting", critical: false },
      { label: "CGPA (MTech mode)", value: "≥8.0 on 10 (or second class minimum for degree)", critical: true },
      { label: "CFTI Mode", value: "IIT/NIT graduates with CGPA ≥8.0 can bypass GATE", critical: false },
      { label: "Research Proposal", value: "Required at interview — prepare HSSN project well", critical: true },
      { label: "Interview", value: "In-person interview (May for Aug cycle) — CRITICAL", critical: true },
      { label: "Publications", value: "Not mandatory but HUGE advantage at interview", critical: false },
      { label: "English", value: "No IELTS/TOEFL needed (domestic institute)", critical: false },
    ],
    process: "Apply online → GATE shortlist → In-person interview (May) → Offer letter → Join August",
    cv_labs: ["DREAM:Lab (Prof. Venkatesh Babu — Computer Vision, Action Recognition)", "IISc CDS AI/ML group"],
    notes: "Dream destination. MTech mode (if you have MTech) = easier entry via CAM score (no GATE needed if CGPA ≥8.0). Prof. R. Venkatesh Babu's lab works on exactly your area — video understanding, deep learning, recognition.",
    bonus: "Best research environment in India. Alumni go to top global companies & universities.",
  },
  {
    id: "iitb",
    name: "IIT Bombay",
    short: "IIT-B",
    rank: "QS Rank: ~150 Global",
    color: "#3b82f6",
    icon: "🌊",
    fit: 88,
    type: "IIT",
    location: "Mumbai",
    duration: "4–6 years",
    stipend: "₹31,000/month (GATE fellows) → ₹37,000/month (after 2 years)",
    deadline: "March–April",
    gate_required: true,
    departments: ["CSE", "EE (Signal Processing)", "KReSIT (interdisciplinary AI)"],
    requirements: [
      { label: "Qualifying Degree", value: "BTech/MTech in CS/ECE/EE or equivalent", critical: true },
      { label: "GATE Score", value: "CS paper (CSE), or EC/EE paper (EE dept)", critical: true },
      { label: "CGPA", value: "Typically 7.5+ to be competitive (no hard cutoff)", critical: false },
      { label: "Written Test", value: "Some programs: 70% GATE + 30% interview", critical: true },
      { label: "Interview", value: "Research aptitude, CS fundamentals, your project", critical: true },
      { label: "SOP", value: "Statement of Purpose required (1–2 pages)", critical: true },
      { label: "References", value: "2 academic reference letters", critical: false },
      { label: "Publications", value: "Not mandatory — shows research readiness", critical: false },
    ],
    process: "Apply online (Mar–Apr) → Written test/shortlist → Interview (Apr–May) → Join July/August",
    cv_labs: ["Prof. Suyash Awate — Medical Imaging, Computer Vision", "Prof. Biplab Banerjee — Remote Sensing, Deep Learning", "Prof. Ganesh Ramakrishnan — ML/AI"],
    notes: "Strong CSE dept. Excellent for computer vision. Mumbai location = good industry connect. PMRF eligible if you qualify. Good for publishing in top venues.",
    bonus: "Excellent alumni network. Industry collaborations. Mumbai proximity to tech hub.",
  },
  {
    id: "iitd",
    name: "IIT Delhi",
    short: "IIT-D",
    rank: "QS Rank: ~197 Global",
    color: "#8b5cf6",
    icon: "🏙️",
    fit: 87,
    type: "IIT",
    location: "New Delhi",
    duration: "4–6 years",
    stipend: "₹31,000/month → ₹37,000 after 2 years",
    deadline: "March–May",
    gate_required: true,
    departments: ["CSE", "EE", "Yardi School of AI (YSoAI) — NEW, very relevant!"],
    requirements: [
      { label: "Qualifying Degree", value: "BTech/MTech in CS/ECE or equivalent", critical: true },
      { label: "GATE Score", value: "CS paper strongly preferred for CSE/YSoAI", critical: true },
      { label: "CGPA", value: "7.5+ out of 10 typically competitive", critical: false },
      { label: "Interview", value: "Technical interview — prepare your HSSN project demo", critical: true },
      { label: "SOP", value: "Required (1–2 pages)", critical: true },
      { label: "YSoAI Entry", value: "Yardi School of AI — dedicated AI PhD program!", critical: false },
    ],
    process: "Apply → GATE shortlist → Technical interview → Join August",
    cv_labs: ["Prof. Chetan Arora — 3D Vision, Deep Learning, Autonomous Systems", "Yardi School of AI (brand new AI institute within IIT Delhi)"],
    notes: "YSoAI is IIT Delhi's dedicated AI school — PERFECT for your work. Delhi location = top tech conferences happen here. Prof. Chetan Arora's work is very close to your area.",
    bonus: "YSoAI = India's first dedicated AI school. Strong industry connections in Delhi-NCR tech hub.",
  },
  {
    id: "iitm",
    name: "IIT Madras",
    short: "IIT-M",
    rank: "NIRF Rank #1 Engineering",
    color: "#22c55e",
    icon: "🌴",
    fit: 85,
    type: "IIT",
    location: "Chennai",
    duration: "4–6 years",
    stipend: "₹31,000–₹80,000/month (PMRF for top students)",
    deadline: "January–April (multiple intakes)",
    gate_required: true,
    departments: ["CSE", "EE", "Robert Bosch Centre for Data Science (RBCDS)"],
    requirements: [
      { label: "Qualifying Degree", value: "BTech/MTech CS/ECE or equivalent", critical: true },
      { label: "GATE Score", value: "CS or EC paper", critical: true },
      { label: "CGPA", value: "7.5+ competitive, 8.0+ for PMRF track", critical: false },
      { label: "Interview", value: "Comprehensive technical + research interview", critical: true },
      { label: "Research Proposal", value: "Expected at interview stage", critical: true },
      { label: "PMRF Eligibility", value: "Top IIT students can apply for ₹70–80K/month PMRF!", critical: false },
    ],
    process: "Apply (Jan–Apr) → Shortlist by GATE → Interview → Join July–August",
    cv_labs: ["Prof. Balasubramanian — Biometrics, Face Recognition", "Robert Bosch Centre AI group", "Prof. Mitesh Khapra — AI4Bharat"],
    notes: "NIRF #1 engineering institute. RBCDS has industrial funding. Face recognition/biometrics group very relevant. PMRF is achievable here.",
    bonus: "NIRF #1. Strong research output. PMRF fellowship available. Bosch industry connections.",
  },
  {
    id: "iiith",
    name: "IIIT Hyderabad",
    short: "IIIT-H",
    rank: "Top Computer Vision lab in India",
    color: "#ec4899",
    icon: "⭐",
    fit: 92,
    type: "IIIT",
    location: "Hyderabad",
    duration: "4–5 years",
    stipend: "₹25,000–₹32,000/month (project-based)",
    deadline: "December–March (Rolling)",
    gate_required: false,
    departments: ["CVIT (Centre for Visual Information Technology)", "SPCRC", "LTRC"],
    requirements: [
      { label: "Qualifying Degree", value: "BTech/MTech CS/ECE or equivalent", critical: true },
      { label: "GATE Score", value: "Helpful but NOT mandatory for IIIT-H!", critical: false },
      { label: "CGPA", value: "7.0–7.5+ minimum recommended", critical: false },
      { label: "Written Test", value: "IIIT-H conducts its own PhD entrance exam (PGEE)", critical: true },
      { label: "PGEE Exam", value: "Programming test + research aptitude", critical: true },
      { label: "Interview", value: "Technical interview with potential supervisor", critical: true },
      { label: "Research Proposal", value: "Prepare HSSN overview + future directions", critical: true },
      { label: "Prior Work", value: "Your HSSN project is VERY relevant here", critical: false },
    ],
    process: "Apply online → PGEE written exam → Technical interview → Offer",
    cv_labs: ["CVIT Lab — Prof. C.V. Jawahar (Computer Vision, Recognition)", "Prof. Vinay Namboodiri (Video, Action Recognition)", "Prof. Anoop Namboodiri (FER, Biometrics)"],
    notes: "🔥 TOP RECOMMENDATION! CVIT is India's best computer vision lab. Prof. Jawahar and team publish in CVPR/ICCV/ECCV regularly. No GATE needed. Your HSSN is directly relevant. Prof. Anoop Namboodiri works on face analysis — PERFECT FIT.",
    bonus: "India's best CV lab. Regular CVPR/ICCV publications. No GRE/GATE mandatory. Strong industry connections.",
  },
  {
    id: "iitk",
    name: "IIT Kanpur",
    short: "IIT-K",
    rank: "Strong AI/ML Research",
    color: "#f97316",
    icon: "🔬",
    fit: 82,
    type: "IIT",
    location: "Kanpur (UP)",
    duration: "4–6 years",
    stipend: "₹31,000–₹37,000/month",
    deadline: "March–April",
    gate_required: true,
    departments: ["CSE", "EE", "CICS (Centre for Intelligence and Cognitive Sciences)"],
    requirements: [
      { label: "Qualifying Degree", value: "BTech/MTech in CS/ECE/Math or equivalent", critical: true },
      { label: "GATE Score", value: "CS paper required", critical: true },
      { label: "CGPA", value: "7.0+ minimum, 7.5+ competitive", critical: false },
      { label: "Written Test", value: "Sometimes required by specific departments", critical: false },
      { label: "Interview", value: "Research interview — show your HSSN work", critical: true },
      { label: "SOP", value: "2 pages required", critical: true },
    ],
    process: "Apply (Mar–Apr) → GATE shortlist → Interview → Join July",
    cv_labs: ["Prof. Harish Karnick — ML, CV", "CICS lab — Cognitive systems, AI"],
    notes: "Strong fundamentals-focused. Good for ML theory + applications. CICS is interesting for affective computing. Known for strong academics.",
    bonus: "Strong alumni network. Solid CS fundamentals culture.",
  },
  {
    id: "nit",
    name: "Top NITs (Trichy / Warangal / Surathkal)",
    short: "NIT",
    rank: "National Institute — Good research",
    color: "#6b7280",
    icon: "🏫",
    fit: 68,
    type: "NIT",
    location: "Multiple cities",
    duration: "4–5 years",
    stipend: "₹28,000–₹31,000/month",
    deadline: "March–May",
    gate_required: true,
    departments: ["CSE", "ECE"],
    requirements: [
      { label: "Qualifying Degree", value: "BTech/MTech CS/ECE", critical: true },
      { label: "GATE Score", value: "CS or EC paper required", critical: true },
      { label: "CGPA", value: "6.5–7.0+ minimum", critical: false },
      { label: "Interview", value: "Technical + research aptitude", critical: true },
      { label: "SOP", value: "Sometimes required", critical: false },
    ],
    process: "Apply → GATE-based shortlist → Interview → Admission",
    cv_labs: ["Varies by NIT and department"],
    notes: "Easier admission than IITs. Decent research environment. Good stepping stone. NIT Trichy and NIT Warangal have strongest research in CS.",
    bonus: "More accessible. Good for building research experience before applying to IITs/IISc.",
  },
];

const fellowships = [
  {
    name: "PMRF (Prime Minister Research Fellowship)",
    amount: "₹70,000–₹80,000/month + ₹2L/year research grant",
    total: "Up to ₹48L over 5 years",
    color: "#f59e0b",
    eligibility: "Admitted to PhD at IIT/IISc/IISER. Strong academic record (CGPA ≥8.0). Selected post-admission by institute.",
    process: "Get admitted to PhD → Institute nominates you → PMRF committee selects (May/Dec)",
    note: "Most prestigious PhD fellowship in India. NO interview — purely based on academic record + research proposal.",
    fit: "HIGH — Your HSSN work is strong preliminary research",
    icon: "🏆",
  },
  {
    name: "GATE Fellowship (Institute Research Fellowship)",
    amount: "₹31,000/month (JRF) → ₹37,000/month (SRF after 2 years)",
    total: "~₹18–22L over 5 years",
    color: "#3b82f6",
    eligibility: "Valid GATE score. Admitted to PhD at IIT/IISc/NIT.",
    process: "Clear GATE → Get admitted → Fellowship automatically given",
    note: "Default fellowship for most PhD students in India. Reliable, guaranteed with GATE qualifying.",
    fit: "STANDARD — Most students get this",
    icon: "📋",
  },
  {
    name: "CSIR-UGC JRF (Junior Research Fellowship)",
    amount: "₹37,000/month (JRF) → ₹42,000/month (SRF)",
    total: "₹22–25L over 5 years",
    color: "#22c55e",
    eligibility: "Clear CSIR-NET/UGC-NET JRF exam. Top percentile in CS/Engineering.",
    process: "Appear in CSIR-NET exam → Clear JRF → Admitted to PhD anywhere in India",
    note: "JRF is BETTER than GATE for IISc/IIT admission — considered stronger qualification. Take this exam!",
    fit: "VERY GOOD — Higher stipend, better than GATE for admissions",
    icon: "🎯",
  },
  {
    name: "DST INSPIRE Fellowship",
    amount: "₹31,000–₹70,000/month (varies)",
    total: "Up to ₹35L",
    color: "#8b5cf6",
    eligibility: "Top rankers (top 1% in graduation/post-graduation). Nominated by institute.",
    process: "Institute nominates → DST evaluation → Selection",
    note: "For exceptionally bright students. If you're top of your class, ask your HOD about INSPIRE.",
    fit: "POSSIBLE — Depends on your graduation rank",
    icon: "⭐",
  },
];

const gateInfo = {
  exam: "GATE (Graduate Aptitude Test in Engineering)",
  paper: "CS — Computer Science and Information Technology",
  pattern: "65 questions (100 marks): 10 GA questions (15 marks) + 55 CS questions (85 marks). MCQ + MSQ + NAT.",
  duration: "3 hours",
  frequency: "Once a year (February)",
  validity: "3 years from exam year",
  score: "GATE score (out of 100) + GATE rank (normalized)",
  cutoff: "General category: typically 25–35 marks to qualify. IIT/IISc shortlist: usually 650+ score (out of 1000 normalized).",
  syllabus: ["Engineering Mathematics (Linear Algebra, Calculus, Probability, Discrete Math)", "Digital Logic", "Computer Organization & Architecture", "Programming & Data Structures", "Algorithms", "Theory of Computation", "Compiler Design", "Operating Systems", "Databases", "Computer Networks"],
  tips: ["Algorithms and Data Structures = highest weightage (15–20 marks)", "Engineering Math = reliable scoring area", "Mock tests from GATE official + Made Easy + ACE Academy", "6 months dedicated prep from basics"],
  for_you: "If you have CS/ECE background, GATE CS is your exam. Strong in programming + algorithms = doable.",
};

const roadmap = [
  {
    phase: "Phase 1: Foundation (NOW – June 2026)",
    color: "#ef4444",
    steps: [
      { task: "Prepare and register for GATE 2027 (Feb 2027)", urgency: "CRITICAL", detail: "Start preparation now. 8–10 months prep time. CS paper." },
      { task: "Submit HSSN paper to a conference (WACV/FG/ICVGIP)", urgency: "CRITICAL", detail: "Published paper = massive advantage in PhD interview. ICVGIP is India's premier CV conference." },
      { task: "Update academic CV with HSSN project", urgency: "HIGH", detail: "Include: architecture, accuracy (66–70%), code link, methodology." },
      { task: "Contact IIIT-H CVIT professors directly", urgency: "HIGH", detail: "Email Prof. Anoop Namboodiri / Prof. C.V. Jawahar about your FER work." },
      { task: "Strengthen HSSN: full AffectNet training", urgency: "HIGH", detail: "68–69% accuracy = much stronger for interviews." },
    ],
  },
  {
    phase: "Phase 2: Preparation (July – Nov 2026)",
    color: "#f59e0b",
    steps: [
      { task: "Write Research Proposal (2–3 pages)", urgency: "CRITICAL", detail: "HSSN as preliminary work → PhD plan: soft-labels, video FER, applications." },
      { task: "Apply to IIIT-H (PGEE exam — no GATE needed)", urgency: "HIGH", detail: "December intake. PGEE is manageable if strong in CS/programming." },
      { task: "Identify PhD supervisors at IISc/IITs", urgency: "HIGH", detail: "Prof. Venkatesh Babu (IISc), Chetan Arora (IIT-D), Jawahar (IIIT-H)." },
      { task: "Email professors with your HSSN project summary", urgency: "HIGH", detail: "One email, personalized. Attach CV + proposal. Ask if they're taking students." },
      { task: "Continue GATE preparation (mock tests phase)", urgency: "HIGH", detail: "Give mock tests every weekend. Track weak areas." },
    ],
  },
  {
    phase: "Phase 3: Applications (Dec 2026 – April 2027)",
    color: "#22c55e",
    steps: [
      { task: "Apply to IISc (Feb–March deadline)", urgency: "CRITICAL", detail: "Two modes: BTech mode (GATE) or MTech mode (CAM). Apply under MTech mode if you have MTech." },
      { task: "Apply to IIT Bombay, Delhi, Madras, Kanpur (March–April)", urgency: "CRITICAL", detail: "Apply to 4–5 IITs simultaneously. Most portals open March." },
      { task: "Appear for GATE 2027 (February)", urgency: "CRITICAL", detail: "Your ticket to IIT/IISc. Target 700+ score for competitive shortlisting." },
      { task: "Appear for IIIT-H PGEE exam", urgency: "HIGH", detail: "Computer Science fundamentals + programming." },
      { task: "Prepare interview answers", urgency: "HIGH", detail: "Explain HSSN clearly. Know FFT, spectral-spatial, overfitting solutions." },
    ],
  },
  {
    phase: "Phase 4: Interviews (April – June 2027)",
    color: "#6366f1",
    steps: [
      { task: "IISc interview (May cycle)", urgency: "CRITICAL", detail: "In-person in Bangalore. Deep CS knowledge + research discussion. Bring HSSN visuals." },
      { task: "IIT interviews (April–May)", urgency: "CRITICAL", detail: "Technical + research aptitude. Show your preliminary results confidently." },
      { task: "IIIT-H interview (ongoing throughout year)", urgency: "HIGH", detail: "More research-focused. Prof. Jawahar/Namboodiri will love your FER work." },
      { task: "Accept offer and apply for PMRF", urgency: "HIGH", detail: "Once admitted, get nominated by professor for PMRF (₹70–80K/month)." },
      { task: "Start PhD (July–August 2027)! 🎉", urgency: "GOAL", detail: "You're officially a PhD student in India's best institutions." },
    ],
  },
];

function Bar({ v, color, h = 8 }) {
  return (
    <div style={{ background: "#1e293b", borderRadius: 99, height: h, overflow: "hidden" }}>
      <div style={{ width: `${v}%`, height: "100%", background: `linear-gradient(90deg, ${color}66, ${color})`, borderRadius: 99 }} />
    </div>
  );
}

function Chip({ label, color, solid }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 700, padding: "3px 9px", borderRadius: 99,
      background: solid ? color : `${color}18`,
      color: solid ? "#fff" : color,
      border: `1px solid ${color}44`,
      letterSpacing: 0.4, whiteSpace: "nowrap",
    }}>{label}</span>
  );
}

export default function IndiaPhDGuide() {
  const [tab, setTab] = useState("institutes");
  const [selected, setSelected] = useState("iisc");
  const [reqTab, setReqTab] = useState("inst");
  const inst = institutes.find(i => i.id === selected);

  const tabs = [
    { id: "institutes", label: "🏛️ Institutes" },
    { id: "gate", label: "📝 GATE Exam" },
    { id: "fellowships", label: "💰 Funding" },
    { id: "roadmap", label: "🗺️ Roadmap" },
    { id: "your_profile", label: "✅ Your Profile" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#030712",
      color: "#e2e8f0",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
      padding: "20px 14px",
    }}>
      <div style={{ maxWidth: 920, margin: "0 auto" }}>

        {/* Header */}
        <div style={{
          background: "linear-gradient(135deg, #0c1445, #0f2027)",
          border: "1px solid #ff671766",
          borderRadius: 20,
          padding: "28px 24px 22px",
          marginBottom: 18,
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: 0, right: 0, bottom: 0,
            width: "35%",
            background: "linear-gradient(135deg, transparent, #ff671711)",
          }} />
          <div style={{ position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
              <span style={{ fontSize: 32 }}>🇮🇳</span>
              <div>
                <div style={{ fontSize: 10, letterSpacing: 3, color: "#ff9933", fontWeight: 700, textTransform: "uppercase" }}>
                  PhD in India — Complete Guide
                </div>
                <h1 style={{
                  margin: 0, fontSize: 24, fontWeight: 900,
                  background: "linear-gradient(135deg, #fff, #fbbf24)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}>IISc · IIT · IIIT-H</h1>
              </div>
            </div>
            <p style={{ margin: "0 0 16px", fontSize: 12, color: "#94a3b8", lineHeight: 1.6 }}>
              Everything you need to apply for a PhD at India's premier AI/Computer Vision institutes with your HSSN Facial Expression Recognition work.
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {[
                { label: "No IELTS/TOEFL", icon: "✅", color: "#22c55e" },
                { label: "GATE is key requirement", icon: "📝", color: "#f59e0b" },
                { label: "₹31K–₹80K/month stipend", icon: "💰", color: "#22c55e" },
                { label: "Your HSSN = strong advantage", icon: "🚀", color: "#6366f1" },
              ].map((b, i) => (
                <div key={i} style={{
                  background: "#0f172a", border: `1px solid ${b.color}33`,
                  borderRadius: 10, padding: "7px 12px",
                  display: "flex", alignItems: "center", gap: 6,
                }}>
                  <span style={{ fontSize: 14 }}>{b.icon}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: b.color }}>{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 6, marginBottom: 18, overflowX: "auto", paddingBottom: 4 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: tab === t.id ? "linear-gradient(135deg, #ff6717, #ff9933)" : "#0f172a",
              border: `1px solid ${tab === t.id ? "#ff9933" : "#1e293b"}`,
              color: tab === t.id ? "#fff" : "#94a3b8",
              padding: "8px 14px", borderRadius: 10,
              fontSize: 12, fontWeight: 700, cursor: "pointer",
              whiteSpace: "nowrap", flexShrink: 0, transition: "all 0.2s",
            }}>{t.label}</button>
          ))}
        </div>

        {/* INSTITUTES TAB */}
        {tab === "institutes" && (
          <div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
              {institutes.map(i => (
                <button key={i.id} onClick={() => setSelected(i.id)} style={{
                  background: selected === i.id ? `${i.color}22` : "#0f172a",
                  border: `1px solid ${selected === i.id ? i.color : "#1e293b"}`,
                  color: selected === i.id ? i.color : "#94a3b8",
                  padding: "7px 12px", borderRadius: 10,
                  fontSize: 11, fontWeight: 700, cursor: "pointer",
                  transition: "all 0.2s", display: "flex", gap: 5, alignItems: "center",
                  flexShrink: 0,
                }}>
                  <span>{i.icon}</span>
                  <span>{i.short}</span>
                  <span style={{ opacity: 0.7, fontSize: 10 }}>{i.fit}%</span>
                </button>
              ))}
            </div>

            {inst && (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {/* Institute card */}
                <div style={{
                  background: "#0f172a", border: `1px solid ${inst.color}44`,
                  borderRadius: 16, padding: "20px",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                        <span style={{ fontSize: 28 }}>{inst.icon}</span>
                        <div>
                          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 900 }}>{inst.name}</h3>
                          <div style={{ fontSize: 11, color: "#64748b" }}>{inst.rank} · {inst.location}</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
                        <Chip label={inst.type} color={inst.color} />
                        {inst.gate_required ? <Chip label="GATE Required" color="#f59e0b" /> : <Chip label="GATE Optional" color="#22c55e" />}
                        <Chip label={`${inst.fit}% Fit`} color={inst.fit > 88 ? "#22c55e" : "#6366f1"} />
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 13, fontWeight: 800, color: "#22c55e" }}>{inst.stipend}</div>
                      <div style={{ fontSize: 11, color: "#64748b", marginTop: 2 }}>Monthly Stipend</div>
                      <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>{inst.duration}</div>
                    </div>
                  </div>
                  <Bar v={inst.fit} color={inst.color} h={6} />
                </div>

                {/* Requirements table */}
                <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 14, overflow: "hidden" }}>
                  <div style={{ background: "#020812", padding: "12px 16px", borderBottom: "1px solid #1e293b" }}>
                    <span style={{ fontSize: 13, fontWeight: 800 }}>📋 Admission Requirements</span>
                  </div>
                  {inst.requirements.map((r, i) => (
                    <div key={i} style={{
                      display: "flex", justifyContent: "space-between", alignItems: "flex-start",
                      padding: "10px 16px",
                      background: i % 2 === 0 ? "#0f172a" : "#070d1e",
                      borderBottom: i < inst.requirements.length - 1 ? "1px solid #0f172a" : "none",
                      gap: 12, flexWrap: "wrap",
                    }}>
                      <div style={{ flex: 1 }}>
                        <span style={{ fontSize: 12, fontWeight: 700 }}>{r.label}: </span>
                        <span style={{ fontSize: 12, color: "#94a3b8" }}>{r.value}</span>
                      </div>
                      <span style={{
                        fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 99, flexShrink: 0,
                        background: r.critical ? "#3b151511" : "#14532d11",
                        color: r.critical ? "#f87171" : "#4ade80",
                        border: `1px solid ${r.critical ? "#ef444433" : "#22c55e33"}`,
                      }}>{r.critical ? "CRITICAL" : "✓ Helpful"}</span>
                    </div>
                  ))}
                </div>

                {/* Labs & Process */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 14, padding: 16 }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: "#93c5fd", marginBottom: 10 }}>🔬 Relevant Labs</div>
                    {inst.cv_labs.map((lab, i) => (
                      <div key={i} style={{
                        fontSize: 11, color: "#94a3b8", padding: "5px 0",
                        borderBottom: i < inst.cv_labs.length - 1 ? "1px solid #1e293b" : "none", lineHeight: 1.4,
                      }}>→ {lab}</div>
                    ))}
                  </div>
                  <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 14, padding: 16 }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: "#fbbf24", marginBottom: 10 }}>📅 Process</div>
                    <div style={{ fontSize: 11, color: "#94a3b8", lineHeight: 1.7 }}>{inst.process}</div>
                  </div>
                </div>

                {/* Notes */}
                <div style={{
                  background: `${inst.color}0e`, border: `1px solid ${inst.color}33`,
                  borderRadius: 14, padding: 16,
                }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: inst.color, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>
                    💡 Strategic Notes for Your Application
                  </div>
                  <p style={{ margin: "0 0 8px", fontSize: 12, color: "#94a3b8", lineHeight: 1.7 }}>{inst.notes}</p>
                  <div style={{
                    fontSize: 11, color: "#fbbf24", fontWeight: 600,
                    background: "#ff930011", padding: "6px 12px", borderRadius: 8, display: "inline-block"
                  }}>⭐ Bonus: {inst.bonus}</div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* GATE TAB */}
        {tab === "gate" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "#0f172a", border: "1px solid #f59e0b44", borderRadius: 16, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                <div>
                  <h3 style={{ margin: "0 0 4px", fontSize: 16, fontWeight: 900 }}>📝 {gateInfo.exam}</h3>
                  <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>
                    Your primary entry ticket to IIT/IISc PhD programs
                  </p>
                </div>
                <div style={{
                  background: "#f59e0b22", border: "1px solid #f59e0b44",
                  borderRadius: 10, padding: "10px 16px", textAlign: "center",
                }}>
                  <div style={{ fontSize: 20, fontWeight: 900, color: "#f59e0b" }}>GATE CS</div>
                  <div style={{ fontSize: 10, color: "#64748b" }}>Your target paper</div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10 }}>
                {[
                  { label: "Paper", value: gateInfo.paper, color: "#6366f1" },
                  { label: "Pattern", value: "65 Q / 100 marks / 3 hours", color: "#3b82f6" },
                  { label: "Frequency", value: "Once a year (February)", color: "#22c55e" },
                  { label: "Validity", value: "3 years from exam year", color: "#22c55e" },
                  { label: "IIT Cutoff", value: "650+ score (normalized)", color: "#f59e0b" },
                  { label: "IISc Cutoff", value: "700+ score competitive", color: "#ef4444" },
                ].map((b, i) => (
                  <div key={i} style={{
                    background: "#020812", borderRadius: 10, padding: "10px 14px",
                    borderLeft: `3px solid ${b.color}66`,
                  }}>
                    <div style={{ fontSize: 10, color: "#64748b" }}>{b.label}</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: b.color, marginTop: 2 }}>{b.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 14, padding: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 800, marginBottom: 10, color: "#e2e8f0" }}>📚 GATE CS Syllabus</div>
                {gateInfo.syllabus.map((s, i) => (
                  <div key={i} style={{
                    fontSize: 11, color: "#94a3b8", padding: "4px 0",
                    borderBottom: i < gateInfo.syllabus.length - 1 ? "1px solid #1e293b" : "none",
                  }}>• {s}</div>
                ))}
              </div>
              <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 14, padding: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 800, marginBottom: 10, color: "#e2e8f0" }}>💡 Preparation Tips</div>
                {gateInfo.tips.map((s, i) => (
                  <div key={i} style={{
                    fontSize: 11, color: "#94a3b8", padding: "5px 0", lineHeight: 1.5,
                    borderBottom: i < gateInfo.tips.length - 1 ? "1px solid #1e293b" : "none",
                  }}>→ {s}</div>
                ))}
                <div style={{
                  marginTop: 12, background: "#14532d22", border: "1px solid #22c55e33",
                  borderRadius: 8, padding: "8px 10px", fontSize: 11, color: "#4ade80", lineHeight: 1.5,
                }}>
                  ✅ For you: With CS/ECE background + coding skills, 6–8 months of focused prep = 700+ score possible.
                </div>
              </div>
            </div>

            <div style={{ background: "#0f172a", border: "1px solid #22c55e33", borderRadius: 14, padding: 18 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#22c55e", marginBottom: 12 }}>
                🎯 GATE Alternative: CSIR-NET/UGC-NET JRF
              </div>
              <p style={{ margin: "0 0 10px", fontSize: 12, color: "#94a3b8", lineHeight: 1.7 }}>
                If you have a CS/IT background, you can also appear for <strong style={{ color: "#e2e8f0" }}>CSIR-UGC NET (JRF)</strong>.
                JRF qualification is actually <strong style={{ color: "#fbbf24" }}>preferred over GATE</strong> by IISc for admission —
                higher stipend (₹37K vs ₹31K) and considered a stronger credential.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { label: "Conducting Body", value: "NTA (National Testing Agency)" },
                  { label: "Frequency", value: "June + December (twice/year)" },
                  { label: "JRF Stipend", value: "₹37,000/month (vs ₹31K for GATE)" },
                  { label: "Better For", value: "IISc PhD — explicitly preferred" },
                ].map((b, i) => (
                  <div key={i} style={{ background: "#020812", borderRadius: 8, padding: "8px 12px" }}>
                    <div style={{ fontSize: 10, color: "#64748b" }}>{b.label}</div>
                    <div style={{ fontSize: 12, color: "#4ade80", fontWeight: 600 }}>{b.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* FELLOWSHIPS TAB */}
        {tab === "fellowships" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 14, padding: 16, marginBottom: 4 }}>
              <h3 style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 800 }}>💰 PhD Funding in India</h3>
              <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>
                All PhD positions at IIT/IISc are FUNDED. You don't pay fees — you get paid to research.
              </p>
            </div>
            {fellowships.map((f, i) => (
              <div key={i} style={{
                background: "#0f172a",
                border: `1px solid ${f.color}33`,
                borderRadius: 14, padding: "18px 20px",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10, marginBottom: 12 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ fontSize: 24 }}>{f.icon}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 800 }}>{f.name}</div>
                      <div style={{ fontSize: 12, color: "#22c55e", fontWeight: 700, marginTop: 2 }}>{f.amount}</div>
                    </div>
                  </div>
                  <div style={{
                    background: `${f.color}15`, border: `1px solid ${f.color}33`,
                    borderRadius: 8, padding: "4px 10px",
                    fontSize: 11, fontWeight: 700, color: f.color,
                  }}>{f.total}</div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: "#64748b", marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>Eligibility</div>
                    <div style={{ fontSize: 11, color: "#94a3b8", lineHeight: 1.5 }}>{f.eligibility}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: "#64748b", marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>Process</div>
                    <div style={{ fontSize: 11, color: "#94a3b8", lineHeight: 1.5 }}>{f.process}</div>
                  </div>
                </div>
                <div style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  background: "#020812", borderRadius: 8, padding: "8px 12px", flexWrap: "wrap", gap: 8,
                }}>
                  <div style={{ fontSize: 11, color: "#94a3b8" }}>{f.note}</div>
                  <span style={{
                    fontSize: 10, fontWeight: 700, padding: "2px 10px", borderRadius: 99,
                    background: `${f.color}22`, color: f.color, border: `1px solid ${f.color}33`,
                    flexShrink: 0,
                  }}>Your Fit: {f.fit}</span>
                </div>
              </div>
            ))}

            <div style={{
              background: "#14532d22", border: "1px solid #22c55e44",
              borderRadius: 14, padding: 18,
            }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#22c55e", marginBottom: 10 }}>
                💡 PhD Economics in India — Honest Picture
              </div>
              {[
                ["Regular GATE fellowship", "₹31,000/month = ₹3.72L/year — decent living in most cities"],
                ["After 2 years (SRF)", "₹37,000/month — comfortably liveable"],
                ["With PMRF", "₹70,000–80,000/month — very comfortable"],
                ["Fees", "IIT/IISc PhD = zero fees. Some small semester charges (₹5–15K)"],
                ["Hostel", "Heavily subsidized (₹1,000–3,000/month at IITs)"],
                ["Effective Take-home", "After hostel/mess, ~₹22,000–28,000/month disposable income"],
              ].map(([label, val], i) => (
                <div key={i} style={{
                  display: "flex", gap: 10, padding: "6px 0",
                  borderBottom: i < 5 ? "1px solid #14532d" : "none",
                }}>
                  <span style={{ fontSize: 11, color: "#64748b", minWidth: 160, flexShrink: 0 }}>{label}:</span>
                  <span style={{ fontSize: 11, color: "#a7f3d0" }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ROADMAP TAB */}
        {tab === "roadmap" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {roadmap.map((phase, pi) => (
              <div key={pi} style={{
                background: "#0f172a", border: `1px solid ${phase.color}33`,
                borderRadius: 14, overflow: "hidden",
              }}>
                <div style={{
                  background: `${phase.color}10`, padding: "12px 18px",
                  borderBottom: `1px solid ${phase.color}22`,
                }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: phase.color }}>{phase.phase}</div>
                </div>
                {phase.steps.map((s, si) => {
                  const uc = {
                    CRITICAL: { c: "#ef4444", bg: "#3b151511" },
                    HIGH: { c: "#f59e0b", bg: "#3b2a0511" },
                    GOAL: { c: "#22c55e", bg: "#14532d11" },
                  }[s.urgency] || { c: "#6366f1", bg: "#1e1b4b11" };
                  return (
                    <div key={si} style={{
                      display: "flex", gap: 12, padding: "11px 18px",
                      borderBottom: si < phase.steps.length - 1 ? "1px solid #1e293b" : "none",
                    }}>
                      <div style={{
                        width: 7, height: 7, borderRadius: "50%",
                        background: uc.c, marginTop: 5, flexShrink: 0,
                      }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 700 }}>{s.task}</div>
                        <div style={{ fontSize: 11, color: "#64748b", marginTop: 2, lineHeight: 1.5 }}>{s.detail}</div>
                      </div>
                      <span style={{
                        fontSize: 9, fontWeight: 800, padding: "2px 8px", borderRadius: 99,
                        background: uc.bg, color: uc.c, border: `1px solid ${uc.c}22`,
                        flexShrink: 0, alignSelf: "center", letterSpacing: 0.5,
                      }}>{s.urgency}</span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* YOUR PROFILE TAB */}
        {tab === "your_profile" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 14, padding: 20 }}>
              <h3 style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 800 }}>✅ How Your HSSN Work Helps in Indian PhD Interviews</h3>
              <p style={{ margin: "0 0 16px", fontSize: 12, color: "#64748b" }}>
                India's top institute interviews focus heavily on: 1) CS fundamentals, 2) Research aptitude, 3) Existing work.
              </p>
              {[
                {
                  question: "\"Tell me about your research experience\"",
                  answer: "Describe HSSN architecture: FFT-based spectral features + hierarchical spatial processing. Show 66–70% accuracy on AffectNet. Explain the novelty vs existing work.",
                  strength: 92,
                  color: "#22c55e",
                },
                {
                  question: "\"Why do you want to do a PhD in this area?\"",
                  answer: "FER is critical for HCI, mental health AI, autonomous systems. Spectral-spatial methods are proven in hyperspectral imaging — applying them to FER is a gap I'm uniquely positioned to fill.",
                  strength: 88,
                  color: "#22c55e",
                },
                {
                  question: "\"What is your research plan for the next 5 years?\"",
                  answer: "Year 1: HSSN on full AffectNet + soft-labels. Year 2: Video/temporal FER. Year 3: Real-world application. Year 4–5: Thesis + publications.",
                  strength: 85,
                  color: "#22c55e",
                },
                {
                  question: "\"Explain the technical details of your architecture\"",
                  answer: "Must explain: FFT for frequency features, multi-scale spatial branches, hierarchical fusion, gated attention mechanism. Practice explaining to a professor.",
                  strength: 78,
                  color: "#f59e0b",
                },
                {
                  question: "\"What are the limitations of your work?\"",
                  answer: "13% overfitting gap (train 83% vs test 66%). Trained on 30k subset. Video FER not yet addressed. Be honest — shows research maturity.",
                  strength: 80,
                  color: "#22c55e",
                },
                {
                  question: "\"CS Fundamentals\" (Data Structures, Algorithms, OS etc.)",
                  answer: "⚠️ Must prepare separately. Even if your research is strong, IIT/IISc interviewers will test OS, DSA, algorithms, databases. This is where many candidates fail.",
                  strength: 50,
                  color: "#ef4444",
                },
              ].map((q, i) => (
                <div key={i} style={{
                  background: "#020812", borderRadius: 10, padding: "12px 14px",
                  marginBottom: 8, borderLeft: `3px solid ${q.color}66`,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 6 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#e2e8f0", flex: 1 }}>{q.question}</div>
                    <span style={{
                      fontSize: 11, fontWeight: 800, color: q.color, flexShrink: 0,
                    }}>{q.strength}%</span>
                  </div>
                  <p style={{ margin: "0 0 6px", fontSize: 11, color: "#94a3b8", lineHeight: 1.6 }}>{q.answer}</p>
                  <Bar v={q.strength} color={q.color} h={4} />
                </div>
              ))}
            </div>

            <div style={{
              background: "#0c1445", border: "1px solid #3b82f644",
              borderRadius: 14, padding: 20,
            }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#93c5fd", marginBottom: 12 }}>
                🎯 Your #1 Strategic Recommendation: IIIT-H CVIT + IISc
              </div>
              <p style={{ margin: "0 0 12px", fontSize: 12, color: "#94a3b8", lineHeight: 1.7 }}>
                <strong style={{ color: "#e2e8f0" }}>Target 1 (Apply immediately):</strong> IIIT Hyderabad CVIT Lab. 
                Best CV lab in India, no GATE required, Prof. Anoop Namboodiri works on face analysis 
                — your HSSN is directly relevant. Apply for their next PGEE cycle (typically Dec–March).
              </p>
              <p style={{ margin: "0 0 12px", fontSize: 12, color: "#94a3b8", lineHeight: 1.7 }}>
                <strong style={{ color: "#e2e8f0" }}>Target 2 (Apply after GATE 2027):</strong> IISc Bangalore CSA/CDS. 
                India's best research environment. Prof. Venkatesh Babu's lab. Apply through MTech mode 
                (CAM) if you have an MTech — bypasses GATE requirement.
              </p>
              <p style={{ margin: 0, fontSize: 12, color: "#fbbf24", fontWeight: 600 }}>
                → Publish HSSN paper first. A publication transforms your application from "good student" to "ready researcher."
              </p>
            </div>

            <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 14, padding: 18 }}>
              <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 12 }}>📋 Checklist: What to Do Right Now</div>
              {[
                { done: false, task: "Register for GATE 2027 (registration opens ~August 2026)", urgency: "High" },
                { done: false, task: "Contact Prof. Anoop Namboodiri at IIIT-H about FER work", urgency: "Immediate" },
                { done: false, task: "Start GATE CS preparation (Algorithms + DSA + Math)", urgency: "High" },
                { done: false, task: "Finalize HSSN paper + submit to ICVGIP 2026 (Indian CV conference)", urgency: "Immediate" },
                { done: false, task: "Train HSSN on full AffectNet 280k (get 68–69% accuracy)", urgency: "High" },
                { done: false, task: "Prepare 5-min HSSN demo (for interview — visualizations)", urgency: "Medium" },
                { done: false, task: "Write 2-page research proposal", urgency: "Medium" },
                { done: false, task: "Ask 2–3 professors for recommendation letters", urgency: "Medium" },
              ].map((c, i) => (
                <div key={i} style={{
                  display: "flex", gap: 10, padding: "8px 0",
                  borderBottom: i < 7 ? "1px solid #1e293b" : "none",
                }}>
                  <div style={{
                    width: 18, height: 18, borderRadius: 4, flexShrink: 0,
                    border: "2px solid #334155", marginTop: 1,
                    background: c.done ? "#22c55e" : "transparent",
                  }} />
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: 12, color: "#e2e8f0" }}>{c.task}</span>
                  </div>
                  <span style={{
                    fontSize: 9, fontWeight: 700, padding: "2px 8px", borderRadius: 99,
                    background: c.urgency === "Immediate" ? "#ef444422" : c.urgency === "High" ? "#f59e0b22" : "#6366f122",
                    color: c.urgency === "Immediate" ? "#ef4444" : c.urgency === "High" ? "#f59e0b" : "#a5b4fc",
                    border: "1px solid transparent", flexShrink: 0, alignSelf: "center",
                  }}>{c.urgency}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 10, color: "#1e293b", padding: "8px 0" }}>
          India PhD Guide · HSSN FER Research · Feb 2026 · IISc · IIT · IIIT-H
        </div>
      </div>
    </div>
  );
}
