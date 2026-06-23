const personas = {
  data: {
    title: "Data Product Manager",
    copy: "Built analytics products with Power BI, BigQuery, GCP, user stories, KPI alignment, and stakeholder-backed prioritization."
  },
  technical: {
    title: "Technical Product Manager",
    copy: "Bridges engineering and business teams through technical fluency in SQL, cloud data platforms, Agile delivery, and system performance tradeoffs."
  },
  enterprise: {
    title: "Enterprise Product Manager",
    copy: "Understands complex operational workflows, governance, cross-functional adoption, and measurable efficiency improvements in large organizations."
  }
};

const cases = {
  audit: {
    kicker: "Analytics product",
    title: "UPS Audit Fee Dashboard",
    summary: "Converted a slow, manual reporting workflow into a self-service analytics experience for finance and operations stakeholders.",
    metrics: [["<1 sec", "load time"], ["Power BI", "front end"], ["BigQuery", "data layer"]],
    problem: "Stakeholders needed reliable visibility into audit fee performance, but reporting was slow, fragmented, and difficult to use for business decisions.",
    moves: [
      "Translated stakeholder asks into clear requirements, user stories, and acceptance criteria.",
      "Prioritized dashboard pages, filters, and metrics around decision value.",
      "Partnered with data/engineering to improve performance and reliability."
    ],
    outcome: "Reduced load time from over one minute to under one second and created a cleaner reporting experience for operational decision-making.",
    deep: [
      "Discovery: interviewed finance and operations stakeholders to clarify what decisions the dashboard needed to support.",
      "Scope: focused on Region, District, Account, Time Period, POD, FT/PT, Job Type, Keep Rate %, TY/LY, YTD, Top/Bottom 10 views.",
      "Tradeoff: balanced more filters and pages against usability and performance.",
      "Result: turned reporting into a faster, more self-service experience."
    ]
  },
  migration: {
    kicker: "Platform modernization",
    title: "SQL → BigQuery Migration",
    summary: "Helped move long-running reporting logic into a faster cloud data foundation for analytics scale.",
    metrics: [["2+ hrs → 30 sec", "runtime shift"], ["GCP", "cloud platform"], ["SQL", "logic modernization"]],
    problem: "Legacy workflows were too slow for business users and created friction for analytics teams that needed repeatable, scalable data access.",
    moves: [
      "Mapped legacy logic and dependencies before migration.",
      "Worked through data model changes, validation, and stakeholder expectations.",
      "Positioned the migration as a product/platform improvement, not just a technical rewrite."
    ],
    outcome: "Improved speed, reliability, and future-readiness of analytics delivery.",
    deep: [
      "Discovery: identified where slow runtime was blocking business decision-making.",
      "Execution: supported migration from SQL-heavy workflows into BigQuery-based processing.",
      "Risk control: emphasized validation, data trust, and business continuity.",
      "Result: improved analytics speed and created a better foundation for future reporting products."
    ]
  },
  sogs: {
    kicker: "Risk + customer validation",
    title: "SOGS Customer Validation / Fraud Control",
    summary: "Defined product requirements to reduce fraudulent package purchases while keeping customer friction low.",
    metrics: [["Fraud risk", "business problem"], ["Rules", "product logic"], ["CX balance", "tradeoff"]],
    problem: "Unlimited package purchases created fraud risk and operational exposure, but heavy-handed controls could damage the customer experience.",
    moves: [
      "Clarified fraud patterns, business rules, and ideal customer experience.",
      "Defined user stories and acceptance criteria across multiple systems.",
      "Balanced prevention, false positives, support volume, and technical feasibility."
    ],
    outcome: "Created a clearer product path for fraud reduction while protecting usability and operational reliability.",
    deep: [
      "Discovery: reviewed current/future state and aligned teams around the actual risk.",
      "Product judgment: balanced fraud prevention with customer friction.",
      "Delivery: converted business rules into implementable stories and acceptance criteria.",
      "Measurement: proposed fraud prevention, false positives, adoption, support tickets, and reliability as success metrics."
    ]
  }
};

const backlogItems = [
  { title: "Self-service KPI drilldowns", impact: 5, effort: 3, risk: 2, why: "High user value; moderate build complexity." },
  { title: "Automated anomaly alerts", impact: 4, effort: 4, risk: 4, why: "Strong proactive value; needs clean thresholds and trust." },
  { title: "Data dictionary + metric owner map", impact: 4, effort: 2, risk: 2, why: "Improves trust and adoption with low engineering lift." },
  { title: "AI summary for weekly reporting", impact: 3, effort: 3, risk: 3, why: "Useful, but only after data quality and governance are strong." }
];

const roadmap = {
  discover: {
    title: "Discover",
    copy: "I start by interviewing stakeholders, mapping workflows, identifying pain points, and separating symptoms from root causes."
  },
  define: {
    title: "Define",
    copy: "I convert messy needs into problem statements, target users, success metrics, user stories, and clear acceptance criteria."
  },
  prioritize: {
    title: "Prioritize",
    copy: "I rank work by business impact, user pain, feasibility, risk, dependencies, and timing. I explain tradeoffs clearly."
  },
  deliver: {
    title: "Deliver",
    copy: "I partner with engineering, data, design, compliance, finance, and operations through Agile ceremonies, demos, UAT, and launch readiness."
  },
  measure: {
    title: "Measure",
    copy: "I track adoption, performance, reliability, stakeholder feedback, time saved, and whether the product changed the decision-making process."
  }
};

const labs = {
  linkedin: {
    title: "LinkedIn PM teardown",
    copy: "Prompt: How could LinkedIn help early PM creators build trust faster? Define the user segment, pain point, success metrics, and one low-risk experiment.",
    bullets: ["Metric: meaningful profile visits", "Risk: engagement bait", "Experiment: credibility prompts before posting"]
  },
  fanduel: {
    title: "FanDuel Data PM teardown",
    copy: "Prompt: How should a Data PM balance personalization, prediction accuracy, and responsible engagement in a sports product?",
    bullets: ["Metric: safe repeat engagement", "Risk: over-optimization", "Experiment: transparent preference controls"]
  },
  delta: {
    title: "Delta travel disruption teardown",
    copy: "Prompt: How can an airline app reduce customer anxiety during delays, cancellations, and bag issues?",
    bullets: ["Metric: self-service resolution", "Risk: unclear ETAs", "Experiment: proactive next-best-action cards"]
  },
  ups: {
    title: "UPS enterprise analytics teardown",
    copy: "Prompt: How can a logistics company turn manual reporting into workflow-integrated decision support?",
    bullets: ["Metric: time to insight", "Risk: low adoption", "Experiment: role-based dashboard landing pages"]
  }
};

function qs(selector) { return document.querySelector(selector); }
function qsa(selector) { return [...document.querySelectorAll(selector)]; }

qsa(".proof-card").forEach(btn => {
  btn.addEventListener("click", () => {
    qsa(".proof-card").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const persona = personas[btn.dataset.persona];
    qs("#personaTitle").textContent = persona.title;
    qs("#personaCopy").textContent = persona.copy;
  });
});

function renderCase(key) {
  const c = cases[key];
  qs("#caseKicker").textContent = c.kicker;
  qs("#caseTitle").textContent = c.title;
  qs("#caseSummary").textContent = c.summary;
  qs("#caseProblem").textContent = c.problem;
  qs("#caseOutcome").textContent = c.outcome;
  qs("#caseMetrics").innerHTML = c.metrics.map(m => `<div><strong>${m[0]}</strong><span>${m[1]}</span></div>`).join("");
  qs("#caseMoves").innerHTML = c.moves.map(move => `<li>${move}</li>`).join("");
}

qsa(".case-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    qsa(".case-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    renderCase(tab.dataset.case);
  });
});

function getActiveCase() {
  return qs(".case-tab.active")?.dataset.case || "audit";
}

qs("#openDeepDive").addEventListener("click", () => {
  const c = cases[getActiveCase()];
  qs("#deepDiveContent").innerHTML = `
    <p class="eyebrow">Case study deep dive</p>
    <h2>${c.title}</h2>
    <p>${c.summary}</p>
    <ul>${c.deep.map(item => `<li>${item}</li>`).join("")}</ul>
    <p><b>How to use in an interview:</b> Frame this as a PM story about finding the right problem, aligning stakeholders, making tradeoffs, and driving a measurable outcome.</p>
  `;
  qs("#deepDiveDialog").showModal();
});

qs("#closeDeepDive").addEventListener("click", () => qs("#deepDiveDialog").close());

function renderBacklog() {
  const iw = +qs("#impactWeight").value;
  const ew = +qs("#effortWeight").value;
  const rw = +qs("#riskWeight").value;

  const scored = backlogItems.map(item => ({
    ...item,
    score: (item.impact * iw) + (item.risk * rw) - (item.effort * ew)
  })).sort((a, b) => b.score - a.score);

  qs("#backlog").innerHTML = scored.map((item, index) => `
    <article class="backlog-card">
      <div>
        <span class="backlog-score">#${index + 1} · ${item.score}</span>
        <h3>${item.title}</h3>
        <p>${item.why}</p>
      </div>
      <small>Impact ${item.impact} · Effort ${item.effort} · Risk ${item.risk}</small>
    </article>
  `).join("");
}

["impactWeight", "effortWeight", "riskWeight"].forEach(id => qs("#" + id).addEventListener("input", renderBacklog));
renderBacklog();

qsa(".road-step").forEach(step => {
  step.addEventListener("click", () => {
    qsa(".road-step").forEach(s => s.classList.remove("active"));
    step.classList.add("active");
    const item = roadmap[step.dataset.step];
    qs("#roadDetail").innerHTML = `<h3>${item.title}</h3><p>${item.copy}</p>`;
  });
});

qsa(".lab-card").forEach(card => {
  card.addEventListener("click", () => {
    const lab = labs[card.dataset.lab];
    qs("#labOutput").innerHTML = `
      <h3>${lab.title}</h3>
      <p>${lab.copy}</p>
      <ul>${lab.bullets.map(b => `<li>${b}</li>`).join("")}</ul>
    `;
  });
});

qsa(".accordion-item").forEach(item => {
  item.addEventListener("click", () => {
    const panel = item.nextElementSibling;
    panel.classList.toggle("open");
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

qsa(".reveal").forEach(el => observer.observe(el));

qs("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

const dot = qs(".cursor-dot");
const ring = qs(".cursor-ring");

window.addEventListener("mousemove", (e) => {
  dot.style.left = e.clientX + "px";
  dot.style.top = e.clientY + "px";
  ring.style.left = e.clientX + "px";
  ring.style.top = e.clientY + "px";
});

qsa(".magnet, .lab-card, .case-tab, .proof-card, .road-step").forEach(el => {
  el.addEventListener("mouseenter", () => {
    ring.style.width = "56px";
    ring.style.height = "56px";
    ring.style.opacity = "1";
  });
  el.addEventListener("mouseleave", () => {
    ring.style.width = "36px";
    ring.style.height = "36px";
    ring.style.opacity = ".65";
  });
});

qsa(".command-center, .case-card, .resume-card").forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 7;
    const rotateX = ((y / rect.height) - 0.5) * -7;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
  });
});


// --- Jiya PM Match Engine ---
const roleProfiles = {
  data: {
    label: "Data PM",
    headline: "Strong Data PM Fit",
    desc: "Prioritizes SQL, BigQuery, Power BI, metrics, dashboards, stakeholder reporting, and analytics product judgment.",
    weights: { data: 1.3, technical: 1.0, stakeholder: 1.0, agile: .9, ai: .7, growth: .5 },
    ramp: [
      ["Days 1–7", "Learn the data model, dashboards, KPI definitions, stakeholder workflows, and decision points."],
      ["Days 8–15", "Audit backlog, identify top metric gaps, map users to reporting needs, and define quick-win analytics improvements."],
      ["Days 16–30", "Ship or scope one measurable improvement, align success metrics, and create a roadmap for data trust and adoption."]
    ]
  },
  technical: {
    label: "Technical PM",
    headline: "Strong Technical PM Fit",
    desc: "Emphasizes CS background, engineering collaboration, cloud/data systems, API/data integration, performance, and technical tradeoffs.",
    weights: { data: 1.0, technical: 1.35, stakeholder: .95, agile: 1.0, ai: .8, growth: .45 },
    ramp: [
      ["Days 1–7", "Meet engineering leads, understand architecture, dependencies, APIs/data flows, release process, and technical constraints."],
      ["Days 8–15", "Convert ambiguous needs into technical stories, define acceptance criteria, and identify risk-heavy dependencies."],
      ["Days 16–30", "Prioritize a technical quick win, clarify roadmap tradeoffs, and create a delivery plan with measurable outcomes."]
    ]
  },
  enterprise: {
    label: "Enterprise PM",
    headline: "Strong Enterprise PM Fit",
    desc: "Highlights UPS experience, cross-functional alignment, internal tools, operational workflows, governance, and adoption.",
    weights: { data: 1.0, technical: .9, stakeholder: 1.35, agile: 1.1, ai: .6, growth: .4 },
    ramp: [
      ["Days 1–7", "Understand stakeholders, current workflows, governance, pain points, and business-critical operational processes."],
      ["Days 8–15", "Map stakeholder priorities, identify adoption blockers, and define roadmap themes around operational efficiency."],
      ["Days 16–30", "Align teams on a quick-win release and create a measurable adoption and communication plan."]
    ]
  },
  ai: {
    label: "AI PM",
    headline: "Emerging AI PM Fit",
    desc: "Emphasizes AI workflow curiosity, analytics, data quality, operational automation, and responsible experimentation.",
    weights: { data: 1.1, technical: 1.0, stakeholder: .9, agile: .8, ai: 1.35, growth: .55 },
    ramp: [
      ["Days 1–7", "Understand user workflows, data readiness, risk constraints, and where AI could reduce manual effort."],
      ["Days 8–15", "Define one low-risk AI assistive use case, success metrics, human review needs, and guardrails."],
      ["Days 16–30", "Prototype an AI-assisted workflow or insight summary and measure quality, trust, and time saved."]
    ]
  },
  analyst: {
    label: "Product Analyst",
    headline: "Strong Product Analyst Fit",
    desc: "Focuses on SQL, BI dashboards, metrics, insights, stakeholder reporting, and translating data into product decisions.",
    weights: { data: 1.35, technical: .9, stakeholder: .95, agile: .7, ai: .65, growth: .75 },
    ramp: [
      ["Days 1–7", "Learn core product metrics, event/data sources, dashboard landscape, and stakeholder questions."],
      ["Days 8–15", "Identify reporting gaps, metric inconsistencies, and decision points that need better insight."],
      ["Days 16–30", "Deliver a dashboard or analysis that directly improves prioritization or product decision-making."]
    ]
  }
};

const keywordBank = {
  data: ["data", "analytics", "sql", "bigquery", "power bi", "dashboard", "metric", "kpi", "reporting", "insight", "warehouse", "etl", "bi"],
  technical: ["technical", "engineering", "api", "cloud", "gcp", "aws", "integration", "architecture", "platform", "system", "performance", "database"],
  stakeholder: ["stakeholder", "cross-functional", "customer", "user", "discovery", "requirements", "operations", "leadership", "communication", "alignment"],
  agile: ["agile", "scrum", "jira", "ado", "roadmap", "backlog", "user story", "acceptance criteria", "sprint", "release", "prioritize"],
  ai: ["ai", "machine learning", "ml", "llm", "automation", "copilot", "predictive", "personalization", "genai"],
  growth: ["experiment", "a/b", "growth", "conversion", "retention", "activation", "funnel", "marketplace", "consumer", "b2c"]
};

const proofMap = {
  data: "UPS analytics products using Power BI, BigQuery, GCP, SQL, and KPI-driven reporting workflows.",
  technical: "Computer Science background, Delta SWE internship, SQL → BigQuery modernization, and dashboard performance optimization.",
  stakeholder: "Stakeholder discovery, workflow mapping, requirements, user stories, and acceptance criteria across finance, compliance, operations, and engineering.",
  agile: "Experience across ADO/Jira boards, Agile ceremonies, SAFe POPM, backlog support, and release delivery.",
  ai: "AI workflow interest through product documentation, research, meeting summaries, and ideas for analytics automation.",
  growth: "Transferable metric thinking, but less direct B2C experimentation experience compared with data/enterprise PM strengths."
};

const sampleJDs = {
  data: `Data Product Manager responsible for analytics products, SQL, dashboards, metrics, BI reporting, stakeholder discovery, roadmap prioritization, data quality, and working with engineering on cloud data platforms such as BigQuery or GCP.`,
  technical: `Technical Product Manager responsible for APIs, platform integrations, engineering collaboration, cloud systems, architecture tradeoffs, performance, Agile delivery, user stories, acceptance criteria, and roadmap execution.`,
  enterprise: `Enterprise Product Manager responsible for internal tools, operational workflows, stakeholder alignment, cross-functional delivery, governance, roadmap planning, Agile execution, adoption, reporting, and measurable efficiency improvements.`
};

let currentRole = "data";

function countMatches(text, words) {
  const lower = text.toLowerCase();
  return words.reduce((count, word) => count + (lower.includes(word) ? 1 : 0), 0);
}

function analyzeFit() {
  const jd = (qs("#jdInput")?.value || sampleJDs.data).toLowerCase();
  const profile = roleProfiles[currentRole];
  const categories = Object.keys(keywordBank);
  const raw = {};
  categories.forEach(cat => raw[cat] = countMatches(jd, keywordBank[cat]));

  const baseStrength = { data: 9, technical: 8.5, stakeholder: 8.3, agile: 8.5, ai: 6.8, growth: 5.5 };
  let weighted = 0;
  let possible = 0;
  const bars = categories.map(cat => {
    const keywordScore = Math.min(10, raw[cat] * 2.2);
    const blended = Math.round((baseStrength[cat] * 6.5 + keywordScore * 3.5) / 10 * 10);
    const weight = profile.weights[cat] || 1;
    weighted += blended * weight;
    possible += 100 * weight;
    return { cat, score: blended, raw: raw[cat] };
  });

  let score = Math.round(Math.min(96, Math.max(62, (weighted / possible) * 100 + 10)));
  const strengths = bars
    .filter(b => b.score >= 68 || b.raw > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(b => b.cat);

  const gaps = bars
    .filter(b => b.score < 72)
    .sort((a, b) => a.score - b.score)
    .slice(0, 2)
    .map(b => b.cat);

  qs("#scoreRing").style.setProperty("--score", score);
  qs("#fitScore").textContent = score + "%";
  qs("#fitHeadline").textContent = profile.headline;
  qs("#fitSummary").textContent = score >= 85
    ? "High alignment. My strongest evidence maps well to this role's needs."
    : score >= 75
    ? "Good alignment. I match the core PM signals and can bridge the remaining gaps quickly."
    : "Moderate alignment. Strong transferable product/data background, with a few areas to address directly.";

  qs("#fitBars").innerHTML = bars.map(b => `
    <div class="fit-bar">
      <div class="fit-bar-label"><span>${labelForCat(b.cat)}</span><span>${b.score}%</span></div>
      <div class="fit-bar-track"><div class="fit-bar-fill" style="--width:${b.score}%"></div></div>
    </div>
  `).join("");

  qs("#matchStrengths").innerHTML = strengths.map(s => `<li>${labelForCat(s)}</li>`).join("");
  qs("#matchGaps").innerHTML = gaps.length
    ? gaps.map(g => `<li>${gapCopy(g)}</li>`).join("")
    : "<li>No major gap detected from this job description.</li>";

  qs("#proofStack").innerHTML = strengths.slice(0, 4).map(s => `
    <article>
      <h4>${labelForCat(s)} proof</h4>
      <p>${proofMap[s]}</p>
    </article>
  `).join("");

  renderRamp();
}

function labelForCat(cat) {
  return {
    data: "Data products / analytics",
    technical: "Technical fluency",
    stakeholder: "Stakeholder management",
    agile: "Agile delivery / roadmap",
    ai: "AI and automation",
    growth: "Growth / experimentation"
  }[cat] || cat;
}

function gapCopy(cat) {
  return {
    data: "Clarify data product metrics and analytics ownership in the interview.",
    technical: "Emphasize CS background, Delta SWE internship, and cloud/data platform work.",
    stakeholder: "Use stakeholder alignment stories from UPS discovery and reporting workflows.",
    agile: "Mention ADO/Jira, user stories, acceptance criteria, SAFe POPM, and release support.",
    ai: "Position AI as an emerging strength through workflow automation and analytics use cases.",
    growth: "Address B2C experimentation as a ramp area while highlighting strong metric/product judgment."
  }[cat];
}

function renderRamp() {
  const profile = roleProfiles[currentRole];
  qs("#rampTitle").textContent = `How I would ramp in a ${profile.label} role`;
  qs("#rampGrid").innerHTML = profile.ramp.map(item => `
    <article>
      <strong>${item[0]}</strong>
      <p>${item[1]}</p>
    </article>
  `).join("");
}

function setRole(role) {
  currentRole = role;
  qsa(".role-chip").forEach(chip => chip.classList.toggle("active", chip.dataset.role === role));
  const profile = roleProfiles[role];
  qs("#roleProfile").innerHTML = `<h4>${profile.label} lens</h4><p>${profile.desc}</p>`;
  analyzeFit();
}

function showMatchTab(tabName) {
  qsa(".match-tab").forEach(t => t.classList.toggle("active", t.dataset.matchTab === tabName));
  qsa(".match-pane").forEach(p => p.classList.remove("active"));
  qs(`#matchPane-${tabName}`).classList.add("active");
}

qsa(".match-tab").forEach(tab => tab.addEventListener("click", () => showMatchTab(tab.dataset.matchTab)));
qsa(".role-chip").forEach(chip => chip.addEventListener("click", () => setRole(chip.dataset.role)));
qsa("[data-sample]").forEach(btn => btn.addEventListener("click", () => {
  qs("#jdInput").value = sampleJDs[btn.dataset.sample];
  analyzeFit();
}));
qs("#analyzeFitBtn")?.addEventListener("click", analyzeFit);
qs("#jdInput")?.addEventListener("input", () => {
  clearTimeout(window.__fitTimer);
  window.__fitTimer = setTimeout(analyzeFit, 250);
});

const metricProofs = {
  data: ["Data Product Fit", "Proof: UPS analytics products, Power BI, BigQuery, SQL, KPI dashboards, stakeholder reporting workflows, and measurable dashboard performance improvement."],
  technical: ["Technical Fluency", "Proof: B.S. Computer Science, Delta software engineering internship, SQL to BigQuery modernization, cloud analytics, and performance tradeoff work."],
  stakeholder: ["Stakeholder Work", "Proof: Requirements, user stories, acceptance criteria, finance/compliance/operations collaboration, and conflict alignment through data and workflow needs."],
  agile: ["Agile Delivery", "Proof: ADO/Jira boards, SAFe POPM, backlog support, sprint ceremonies, UAT, and release-focused delivery."],
  ai: ["AI/Product Curiosity", "Proof: AI-assisted documentation, research, meeting summaries, product analysis, and ideas for workflow automation in analytics products."]
};

qsa(".metric-orb").forEach(orb => {
  orb.addEventListener("click", () => {
    qsa(".metric-orb").forEach(o => o.classList.remove("active"));
    orb.classList.add("active");
    const item = metricProofs[orb.dataset.metric];
    qs("#metricProof").innerHTML = `<h3>${item[0]}</h3><p>${item[1]}</p>`;
  });
});

const askAnswers = {
  fit: ["Why Jiya is a strong Data PM candidate", "She combines analytics product experience, technical fluency, and PM delivery habits. Her strongest proof is UPS work across Power BI, BigQuery, SQL, KPI dashboards, stakeholder reporting, and measurable performance improvement."],
  technical: ["How technical is Jiya?", "She has a Computer Science background, Delta software engineering internship experience, cloud/data platform exposure, SQL/BigQuery work, and enough technical depth to partner effectively with engineering teams."],
  case: ["Strongest case study", "The UPS Audit Fee Dashboard is the strongest case because it connects user pain, stakeholder requirements, data products, performance, and measurable impact: load time improved from 60+ seconds to under 1 second."],
  priority: ["How Jiya prioritizes", "She prioritizes by business impact, user pain, feasibility, risk, dependencies, and adoption. Example: improving dashboard performance before adding more features because usability is required for adoption."],
  roles: ["Best-fit roles", "Best fits: Data Product Manager, Technical Product Manager, Enterprise Product Manager, Analytics PM, and Product Analyst. Stretch fits: AI PM and B2C PM roles where she can ramp through experimentation and user research."]
};

qsa(".ask-prompts button").forEach(btn => {
  btn.addEventListener("click", () => {
    const answer = askAnswers[btn.dataset.question];
    qs("#askAnswer").innerHTML = `<h3>${answer[0]}</h3><p>${answer[1]}</p>`;
  });
});

qs("#proofModeBtn")?.addEventListener("click", () => {
  document.body.classList.toggle("proof-mode");
  const btn = qs("#proofModeBtn");
  btn.textContent = document.body.classList.contains("proof-mode") ? "Proof Mode On" : "Proof Mode";
});

qs("#sixtySecondBtn")?.addEventListener("click", () => qs("#sixtySecondDialog").showModal());
qs("#closeSixtySecond")?.addEventListener("click", () => qs("#sixtySecondDialog").close());

// Add proof tags to existing major section headings
function injectProofTags() {
  const targets = [
    ["#case-studies h2", "evidence"],
    ["#roadmap h2", "process"],
    ["#story-bank h2", "interview proof"],
    [".resume-section h2", "fit proof"]
  ];
  targets.forEach(([selector, label]) => {
    const el = qs(selector);
    if (el && !el.querySelector(".proof-tag")) {
      el.insertAdjacentHTML("beforeend", `<span class="proof-tag">${label}</span>`);
    }
  });
}

injectProofTags();
renderRamp();
analyzeFit();
