import { useState, useEffect } from "react";

const subjects = [
  {
    id: "prob",
    name: "Probability & Statistics",
    icon: "📊",
    color: "#f59e0b",
    glow: "#f59e0b40",
    resources: [
      { name: "Dr. Gajendra Purohit", desc: "Complete Probability & Stats (Hindi)", url: "https://www.youtube.com/@drgajendrapurohit", tag: "Best for Math" },
      { name: "Gate Smashers", desc: "Statistics for GATE - Hindi Playlist", url: "https://www.youtube.com/@GateSmashers", tag: "GATE Focused" },
      { name: "Mathematics by Akhil Anand", desc: "Probability & Distributions Hindi", url: "https://www.youtube.com/@AkhilAnand", tag: "Concept Clear" },
    ],
    topics: [
      { id: "p1", name: "Counting – Permutations & Combinations" },
      { id: "p2", name: "Probability Axioms" },
      { id: "p3", name: "Sample Space & Events" },
      { id: "p4", name: "Independent & Mutually Exclusive Events" },
      { id: "p5", name: "Marginal, Conditional & Joint Probability" },
      { id: "p6", name: "Bayes Theorem" },
      { id: "p7", name: "Conditional Expectation & Variance" },
      { id: "p8", name: "Mean, Median, Mode, Standard Deviation" },
      { id: "p9", name: "Correlation & Covariance" },
      { id: "p10", name: "Random Variables & PMF" },
      { id: "p11", name: "Discrete: Uniform, Bernoulli, Binomial" },
      { id: "p12", name: "Continuous Random Variables & PDF" },
      { id: "p13", name: "Continuous: Uniform, Exponential, Poisson" },
      { id: "p14", name: "Normal & Standard Normal Distribution" },
      { id: "p15", name: "t-Distribution & Chi-Squared Distribution" },
      { id: "p16", name: "Cumulative Distribution Function (CDF)" },
      { id: "p17", name: "Conditional PDF" },
      { id: "p18", name: "Central Limit Theorem" },
      { id: "p19", name: "Confidence Interval" },
      { id: "p20", name: "z-test, t-test, Chi-Squared Test" },
    ],
  },
  {
    id: "la",
    name: "Linear Algebra",
    icon: "🔢",
    color: "#6366f1",
    glow: "#6366f140",
    resources: [
      { name: "Dr. Gajendra Purohit", desc: "Linear Algebra Complete (Hindi)", url: "https://www.youtube.com/@drgajendrapurohit", tag: "Most Popular" },
      { name: "Pradeep Kshetrapal", desc: "Matrix & Vectors Hindi Lectures", url: "https://www.youtube.com/@pradeepkshetrapal", tag: "Deep Concepts" },
      { name: "Gate Smashers", desc: "Linear Algebra GATE Pyqs (Hindi)", url: "https://www.youtube.com/@GateSmashers", tag: "GATE PYQs" },
    ],
    topics: [
      { id: "l1", name: "Vector Space & Subspaces" },
      { id: "l2", name: "Linear Dependence & Independence" },
      { id: "l3", name: "Matrices & Properties" },
      { id: "l4", name: "Projection Matrix" },
      { id: "l5", name: "Orthogonal Matrix" },
      { id: "l6", name: "Idempotent Matrix" },
      { id: "l7", name: "Partition Matrix" },
      { id: "l8", name: "Quadratic Forms" },
      { id: "l9", name: "Systems of Linear Equations & Solutions" },
      { id: "l10", name: "Gaussian Elimination" },
      { id: "l11", name: "Eigenvalues & Eigenvectors" },
      { id: "l12", name: "Determinant" },
      { id: "l13", name: "Rank & Nullity" },
      { id: "l14", name: "Projections" },
      { id: "l15", name: "LU Decomposition" },
      { id: "l16", name: "Singular Value Decomposition (SVD)" },
    ],
  },
  {
    id: "calc",
    name: "Calculus & Optimization",
    icon: "∫",
    color: "#10b981",
    glow: "#10b98140",
    resources: [
      { name: "Dr. Gajendra Purohit", desc: "Calculus Complete Series Hindi", url: "https://www.youtube.com/@drgajendrapurohit", tag: "Go-To Channel" },
      { name: "Mathur Sir (Physics Wallah)", desc: "Calculus in Hindi for Engineering", url: "https://www.youtube.com/@PhysicsWallah", tag: "Concept Build" },
    ],
    topics: [
      { id: "c1", name: "Functions of a Single Variable" },
      { id: "c2", name: "Limits & Continuity" },
      { id: "c3", name: "Differentiability" },
      { id: "c4", name: "Taylor Series" },
      { id: "c5", name: "Maxima & Minima" },
      { id: "c6", name: "Optimization – Single Variable" },
    ],
  },
  {
    id: "prog",
    name: "Programming, DSA & Algorithms",
    icon: "💻",
    color: "#f43f5e",
    glow: "#f43f5e40",
    resources: [
      { name: "Jenny's Lectures CS/IT", desc: "DSA Full Course in Hindi (Best)", url: "https://www.youtube.com/@JennyslecturesCSIT", tag: "Top DSA Hindi" },
      { name: "CodeWithHarry", desc: "Python Hindi - Complete Tutorials", url: "https://www.youtube.com/@CodeWithHarry", tag: "Python Hindi" },
      { name: "Apna College (Abdul & Shreya)", desc: "DSA Java/Python Hindi Bootcamp", url: "https://www.youtube.com/@ApnaCollegeOfficial", tag: "Trending" },
      { name: "Gate Smashers", desc: "Graph Theory & Algorithms (GATE Hindi)", url: "https://www.youtube.com/@GateSmashers", tag: "GATE Focus" },
    ],
    topics: [
      { id: "pr1", name: "Python Programming Basics" },
      { id: "pr2", name: "Stacks & Queues" },
      { id: "pr3", name: "Linked Lists" },
      { id: "pr4", name: "Trees" },
      { id: "pr5", name: "Hash Tables" },
      { id: "pr6", name: "Linear Search & Binary Search" },
      { id: "pr7", name: "Selection, Bubble & Insertion Sort" },
      { id: "pr8", name: "Merge Sort (Divide & Conquer)" },
      { id: "pr9", name: "Quick Sort" },
      { id: "pr10", name: "Introduction to Graph Theory" },
      { id: "pr11", name: "Graph Traversals (BFS/DFS)" },
      { id: "pr12", name: "Shortest Path Algorithms" },
    ],
  },
  {
    id: "db",
    name: "Database Management & Warehousing",
    icon: "🗄️",
    color: "#0ea5e9",
    glow: "#0ea5e940",
    resources: [
      { name: "Gate Smashers (Sanchit Jain)", desc: "DBMS Complete in Hindi – Best GATE Resource", url: "https://www.youtube.com/@GateSmashers", tag: "🏆 Best GATE" },
      { name: "CodeWithHarry", desc: "SQL in Hindi – Beginner to Advanced", url: "https://www.youtube.com/@CodeWithHarry", tag: "SQL Hindi" },
      { name: "Knowledge Gate", desc: "Data Warehouse & Normalization Hindi", url: "https://www.youtube.com/@KnowledgeGATEofficial", tag: "DW Concepts" },
    ],
    topics: [
      { id: "d1", name: "ER Model" },
      { id: "d2", name: "Relational Model & Relational Algebra" },
      { id: "d3", name: "Tuple Relational Calculus" },
      { id: "d4", name: "SQL (DDL, DML, DCL)" },
      { id: "d5", name: "Integrity Constraints" },
      { id: "d6", name: "Normal Forms (1NF – BCNF)" },
      { id: "d7", name: "File Organization & Indexing" },
      { id: "d8", name: "Data Types & Transformation" },
      { id: "d9", name: "Normalization, Discretization, Sampling, Compression" },
      { id: "d10", name: "Data Warehouse Modelling" },
      { id: "d11", name: "Multidimensional Data Models (Star, Snowflake)" },
      { id: "d12", name: "Concept Hierarchies & Measures" },
    ],
  },
  {
    id: "ml",
    name: "Machine Learning",
    icon: "🤖",
    color: "#a855f7",
    glow: "#a855f740",
    resources: [
      { name: "CampusX (Nitish Kumar)", desc: "ML in Hindi – Most Comprehensive Playlist", url: "https://www.youtube.com/@campusx-official", tag: "🏆 Best ML Hindi" },
      { name: "Krish Naik", desc: "Machine Learning Hindi Playlist", url: "https://www.youtube.com/@krishnaik06", tag: "Industry Expert" },
      { name: "CodeWithHarry", desc: "Scikit-learn & ML Projects Hindi", url: "https://www.youtube.com/@CodeWithHarry", tag: "Projects" },
      { name: "Gate Smashers", desc: "ML for GATE DA (Hindi)", url: "https://www.youtube.com/@GateSmashers", tag: "GATE Focused" },
    ],
    topics: [
      { id: "m1", name: "Regression & Classification Problems" },
      { id: "m2", name: "Simple Linear Regression" },
      { id: "m3", name: "Multiple Linear Regression" },
      { id: "m4", name: "Ridge Regression" },
      { id: "m5", name: "Logistic Regression" },
      { id: "m6", name: "K-Nearest Neighbour (KNN)" },
      { id: "m7", name: "Naive Bayes Classifier" },
      { id: "m8", name: "Linear Discriminant Analysis (LDA)" },
      { id: "m9", name: "Support Vector Machine (SVM)" },
      { id: "m10", name: "Decision Trees" },
      { id: "m11", name: "Bias-Variance Trade-off" },
      { id: "m12", name: "LOO & K-Fold Cross-Validation" },
      { id: "m13", name: "Multi-Layer Perceptron (MLP)" },
      { id: "m14", name: "Feed-Forward Neural Network" },
      { id: "m15", name: "Clustering: K-Means & K-Medoid" },
      { id: "m16", name: "Hierarchical Clustering (Single & Multi-Linkage)" },
      { id: "m17", name: "Dimensionality Reduction – PCA" },
    ],
  },
  {
    id: "ai",
    name: "Artificial Intelligence",
    icon: "🧠",
    color: "#ec4899",
    glow: "#ec489940",
    resources: [
      { name: "Gate Smashers", desc: "AI – Search, Logic & Reasoning Hindi", url: "https://www.youtube.com/@GateSmashers", tag: "GATE Perfect" },
      { name: "Saurabh Shukla (CS Dojo Hindi)", desc: "AI Concepts – Propositional & Predicate Logic", url: "https://www.youtube.com/@SaurabhShuklaCSE", tag: "Logic Hindi" },
      { name: "Knowledge Gate", desc: "Bayesian Reasoning & Inference Hindi", url: "https://www.youtube.com/@KnowledgeGATEofficial", tag: "Inference" },
    ],
    topics: [
      { id: "a1", name: "Uninformed Search (BFS, DFS, UCS)" },
      { id: "a2", name: "Informed Search (A*, Greedy Best-First)" },
      { id: "a3", name: "Adversarial Search (Minimax, Alpha-Beta)" },
      { id: "a4", name: "Propositional Logic" },
      { id: "a5", name: "Predicate Logic (First-Order Logic)" },
      { id: "a6", name: "Conditional Independence Representation" },
      { id: "a7", name: "Exact Inference – Variable Elimination" },
      { id: "a8", name: "Approximate Inference – Sampling" },
    ],
  },
];

const STORAGE_KEY = "gate_dsml_tracker_v2";

export default function GATETracker() {
  const [activeSubject, setActiveSubject] = useState("prob");
  const [checked, setChecked] = useState({});
  const [showResources, setShowResources] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setChecked(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {}
  }, [checked]);

  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }));

  const getProgress = (subjectId) => {
    const sub = subjects.find((s) => s.id === subjectId);
    const done = sub.topics.filter((t) => checked[t.id]).length;
    return { done, total: sub.topics.length, pct: Math.round((done / sub.topics.length) * 100) };
  };

  const totalProgress = () => {
    const all = subjects.flatMap((s) => s.topics);
    const done = all.filter((t) => checked[t.id]).length;
    return { done, total: all.length, pct: Math.round((done / all.length) * 100) };
  };

  const activeSub = subjects.find((s) => s.id === activeSubject);
  const prog = getProgress(activeSubject);
  const total = totalProgress();

  const filteredTopics = activeSub.topics.filter((t) => {
    if (filter === "done") return checked[t.id];
    if (filter === "todo") return !checked[t.id];
    return true;
  });

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      fontFamily: "'Segoe UI', 'Noto Sans', sans-serif",
      color: "#e2e8f0",
      padding: "0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }

        .header-title { font-family: 'Syne', sans-serif; }
        .mono { font-family: 'JetBrains Mono', monospace; }

        .sub-btn {
          background: #111118;
          border: 1px solid #1e1e2e;
          border-radius: 12px;
          padding: 10px 14px;
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
          color: #94a3b8;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-family: 'Segoe UI', sans-serif;
        }
        .sub-btn:hover { border-color: #333; color: #e2e8f0; transform: translateX(2px); }
        .sub-btn.active { color: #fff; transform: translateX(4px); }

        .topic-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          border-radius: 10px;
          background: #111118;
          border: 1px solid #1e1e2e;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 8px;
        }
        .topic-item:hover { border-color: #333; background: #16161f; }
        .topic-item.done { background: #111118; }

        .check-circle {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 2px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s;
          font-size: 11px;
        }

        .resource-card {
          background: #111118;
          border: 1px solid #1e1e2e;
          border-radius: 14px;
          padding: 16px;
          margin-bottom: 12px;
          transition: all 0.2s;
        }
        .resource-card:hover { border-color: #333; transform: translateY(-2px); }

        .res-link {
          color: inherit;
          text-decoration: none;
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .filter-btn {
          padding: 6px 14px;
          border-radius: 20px;
          border: 1px solid #1e1e2e;
          background: transparent;
          color: #64748b;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'JetBrains Mono', monospace;
        }
        .filter-btn.active-filter {
          background: #1e1e2e;
          color: #e2e8f0;
        }

        .progress-bar-bg {
          width: 100%;
          height: 6px;
          background: #1e1e2e;
          border-radius: 3px;
          overflow: hidden;
        }
        .progress-bar-fill {
          height: 100%;
          border-radius: 3px;
          transition: width 0.4s ease;
        }

        .big-prog-ring {
          position: relative;
          width: 90px;
          height: 90px;
          flex-shrink: 0;
        }

        .tab-bar {
          display: flex;
          gap: 8px;
          margin-bottom: 16px;
        }

        @media (max-width: 768px) {
          .layout { flex-direction: column !important; }
          .sidebar { width: 100% !important; flex-direction: row !important; overflow-x: auto !important; flex-wrap: wrap !important; }
          .sub-btn { flex: 1; min-width: 140px; }
          .main-panel { width: 100% !important; }
        }
      `}</style>

      {/* TOP HEADER */}
      <div style={{ background: "#0d0d15", borderBottom: "1px solid #1e1e2e", padding: "20px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div>
          <div className="header-title" style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.5px" }}>
            🎯 GATE DS&ML Tracker
          </div>
          <div style={{ color: "#64748b", fontSize: 12, marginTop: 4 }} className="mono">
            Hindi Resources · Complete Syllabus · Progress Tracker
          </div>
        </div>

        {/* Global Progress */}
        <div style={{ display: "flex", alignItems: "center", gap: 20, background: "#111118", border: "1px solid #1e1e2e", borderRadius: 14, padding: "12px 20px" }}>
          <div>
            <div style={{ fontSize: 11, color: "#64748b", marginBottom: 4 }} className="mono">OVERALL PROGRESS</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
              <span className="header-title" style={{ fontSize: 28, fontWeight: 800, color: "#f59e0b" }}>{total.pct}%</span>
              <span style={{ fontSize: 12, color: "#64748b" }} className="mono">{total.done}/{total.total}</span>
            </div>
            <div className="progress-bar-bg" style={{ marginTop: 6, width: 160 }}>
              <div className="progress-bar-fill" style={{ width: `${total.pct}%`, background: "linear-gradient(90deg, #f59e0b, #ef4444)" }} />
            </div>
          </div>
          <div style={{ fontSize: 32 }}>📚</div>
        </div>
      </div>

      {/* SUBJECT MINI PROGRESS BAR ROW */}
      <div style={{ background: "#0d0d15", borderBottom: "1px solid #1e1e2e", padding: "10px 28px", display: "flex", gap: 12, overflowX: "auto" }}>
        {subjects.map((s) => {
          const p = getProgress(s.id);
          return (
            <div key={s.id} onClick={() => { setActiveSubject(s.id); setShowResources(false); }}
              style={{ cursor: "pointer", minWidth: 80, textAlign: "center" }}>
              <div style={{ fontSize: 10, color: activeSubject === s.id ? s.color : "#64748b", marginBottom: 3, transition: "color 0.2s", fontWeight: activeSubject === s.id ? 700 : 400 }} className="mono">
                {p.pct}%
              </div>
              <div className="progress-bar-bg" style={{ height: 3 }}>
                <div className="progress-bar-fill" style={{ width: `${p.pct}%`, background: s.color }} />
              </div>
              <div style={{ fontSize: 10, color: "#475569", marginTop: 2 }}>{s.icon}</div>
            </div>
          );
        })}
      </div>

      {/* MAIN LAYOUT */}
      <div className="layout" style={{ display: "flex", padding: "20px", gap: 16, maxWidth: 1100, margin: "0 auto" }}>
        {/* SIDEBAR */}
        <div className="sidebar" style={{ width: 240, flexShrink: 0, display: "flex", flexDirection: "column", gap: 6 }}>
          {subjects.map((s) => {
            const p = getProgress(s.id);
            const isActive = activeSubject === s.id;
            return (
              <button key={s.id} className={`sub-btn ${isActive ? "active" : ""}`}
                onClick={() => { setActiveSubject(s.id); setShowResources(false); }}
                style={isActive ? { borderColor: s.color + "60", background: s.glow, color: "#fff" } : {}}>
                <span style={{ fontSize: 18 }}>{s.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.name}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
                    <div className="progress-bar-bg" style={{ flex: 1, height: 3 }}>
                      <div className="progress-bar-fill" style={{ width: `${p.pct}%`, background: s.color }} />
                    </div>
                    <span className="mono" style={{ fontSize: 10, color: s.color, flexShrink: 0 }}>{p.pct}%</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* MAIN PANEL */}
        <div className="main-panel" style={{ flex: 1 }}>
          {/* Subject Header */}
          <div style={{
            background: "#111118",
            border: `1px solid ${activeSub.color}40`,
            borderRadius: 16,
            padding: "20px 24px",
            marginBottom: 16,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}>
            <div>
              <div className="header-title" style={{ fontSize: 22, fontWeight: 800, color: activeSub.color }}>
                {activeSub.icon} {activeSub.name}
              </div>
              <div style={{ color: "#64748b", fontSize: 12, marginTop: 4 }} className="mono">
                {prog.done} of {prog.total} topics completed · {activeSub.resources.length} Hindi resources
              </div>
              <div className="progress-bar-bg" style={{ marginTop: 10, width: 200 }}>
                <div className="progress-bar-fill" style={{ width: `${prog.pct}%`, background: activeSub.color }} />
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ textAlign: "center" }}>
                <div className="header-title" style={{ fontSize: 36, fontWeight: 800, color: activeSub.color }}>{prog.pct}%</div>
                <div style={{ fontSize: 10, color: "#64748b" }} className="mono">DONE</div>
              </div>
              <button onClick={() => setShowResources(!showResources)}
                style={{
                  padding: "8px 16px",
                  borderRadius: 10,
                  border: `1px solid ${activeSub.color}60`,
                  background: showResources ? activeSub.glow : "transparent",
                  color: activeSub.color,
                  cursor: "pointer",
                  fontSize: 12,
                  fontWeight: 600,
                  transition: "all 0.2s",
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                {showResources ? "📚 Hide Resources" : "📚 Hindi Resources"}
              </button>
            </div>
          </div>

          {/* Resources Panel */}
          {showResources && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: "#64748b", marginBottom: 10 }} className="mono">
                🎥 BEST HINDI YOUTUBE RESOURCES
              </div>
              {activeSub.resources.map((r, i) => (
                <div key={i} className="resource-card">
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="res-link">
                    <div style={{
                      width: 40, height: 40, borderRadius: 10, background: activeSub.glow,
                      border: `1px solid ${activeSub.color}40`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 18, flexShrink: 0
                    }}>🎬</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 6 }}>
                        <div style={{ fontWeight: 600, fontSize: 14, color: "#e2e8f0" }}>{r.name}</div>
                        <span style={{
                          fontSize: 10, padding: "2px 8px", borderRadius: 20,
                          background: activeSub.glow, color: activeSub.color,
                          border: `1px solid ${activeSub.color}40`,
                          fontWeight: 600, whiteSpace: "nowrap",
                        }} className="mono">{r.tag}</span>
                      </div>
                      <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 4 }}>{r.desc}</div>
                      <div style={{ color: activeSub.color, fontSize: 11, marginTop: 6 }} className="mono">
                        ↗ youtube.com · Click to Open
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* Filter Tabs */}
          <div className="tab-bar">
            {["all", "todo", "done"].map((f) => (
              <button key={f} className={`filter-btn ${filter === f ? "active-filter" : ""}`}
                onClick={() => setFilter(f)}>
                {f === "all" ? `All (${activeSub.topics.length})` : f === "todo" ? `Pending (${activeSub.topics.filter(t => !checked[t.id]).length})` : `Done (${activeSub.topics.filter(t => checked[t.id]).length})`}
              </button>
            ))}
            <button className="filter-btn" onClick={() => {
              const allDone = activeSub.topics.every(t => checked[t.id]);
              const updates = {};
              activeSub.topics.forEach(t => { updates[t.id] = !allDone; });
              setChecked(p => ({ ...p, ...updates }));
            }} style={{ marginLeft: "auto", color: activeSub.color, borderColor: activeSub.color + "40" }}>
              {activeSub.topics.every(t => checked[t.id]) ? "☐ Unmark All" : "✓ Mark All"}
            </button>
          </div>

          {/* Topics List */}
          <div>
            {filteredTopics.length === 0 && (
              <div style={{ textAlign: "center", padding: "40px", color: "#475569" }}>
                <div style={{ fontSize: 32 }}>🎉</div>
                <div style={{ marginTop: 8 }} className="mono">No topics here!</div>
              </div>
            )}
            {filteredTopics.map((t, i) => {
              const isDone = checked[t.id];
              return (
                <div key={t.id} className={`topic-item ${isDone ? "done" : ""}`}
                  onClick={() => toggle(t.id)}
                  style={isDone ? { borderColor: activeSub.color + "30", background: activeSub.glow } : {}}>
                  <div className="check-circle"
                    style={{
                      borderColor: isDone ? activeSub.color : "#334155",
                      background: isDone ? activeSub.color : "transparent",
                      color: isDone ? "#fff" : "transparent",
                    }}>
                    ✓
                  </div>
                  <span style={{ flex: 1, fontSize: 13.5, color: isDone ? "#e2e8f0" : "#94a3b8", textDecoration: isDone ? "none" : "none", fontWeight: isDone ? 500 : 400 }}>
                    {t.name}
                  </span>
                  <span className="mono" style={{ fontSize: 10, color: "#334155" }}>
                    #{String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div style={{ borderTop: "1px solid #1e1e2e", padding: "16px 28px", textAlign: "center", color: "#334155", fontSize: 11 }} className="mono">
        GATE DA 2025 · Data Science & Machine Learning · Progress saves in browser · All resources are free Hindi YouTube channels
      </div>
    </div>
  );
}
