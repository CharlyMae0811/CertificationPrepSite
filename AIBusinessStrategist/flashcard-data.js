// Flashcard deck data — AWS Certified AI Business Strategist (AIB-C01)
const allCards = [
  // Section 1: AWS AI Services & Platforms
  {name:"Amazon Bedrock", desc:"Serverless access to many foundation models; pay-per-token, Guardrails, Knowledge Bases, Agents", section:"s1", group:"services"},
  {name:"Bedrock Guardrails", desc:"Safety controls on GenAI inputs/outputs: content filters, denied topics, PII redaction, grounding checks", section:"s1", group:"services"},
  {name:"Bedrock Knowledge Bases", desc:"Managed RAG — grounds model answers in your company documents with citations", section:"s1", group:"services"},
  {name:"Amazon SageMaker AI", desc:"Platform for building custom ML — the 'build' option when managed models can't differentiate enough", section:"s1", group:"services"},
  {name:"Amazon Quick", desc:"AI-powered business assistants and BI — natural language analytics for business users, seat-based pricing", section:"s1", group:"services"},

  // Section 2: Frameworks & Governance Tools
  {name:"AWS Cloud Adoption Framework (CAF)", desc:"Plans and scales AI adoption across 6 perspectives: Business, People, Governance, Platform, Security, Operations", section:"s2", group:"services"},
  {name:"AWS Shared Responsibility Model", desc:"AWS secures the cloud; customer secures their data, access, and responsible AI usage", section:"s2", group:"services"},
  {name:"Well-Architected Responsible AI Lens", desc:"AWS governance best practices and review questions for responsible AI workloads", section:"s2", group:"services"},
  {name:"ISO/IEC 23053", desc:"Standard framework and vocabulary for describing AI/ML systems (23053 describes)", section:"s2", group:"services"},
  {name:"ISO/IEC 42001", desc:"Certifiable AI Management System standard — organizational AI governance (42001 manages)", section:"s2", group:"services"},

  // Section 3: Pricing & Cost Management
  {name:"AI Pricing Structures", desc:"Consumption-based (per token), instance-based (per compute hour), seat-based (per user/month)", section:"s3", group:"services"},
  {name:"Savings Plans", desc:"Commit to 1-3 years of usage for discounts — for stable production workloads, not pilots", section:"s3", group:"services"},
  {name:"AWS Pricing Calculator", desc:"Estimate costs BEFORE building — the cost side of the AI business case", section:"s3", group:"services"},
  {name:"AWS Cost Explorer", desc:"Analyze ACTUAL spend after deployment — track AI costs against plan", section:"s3", group:"services"},
  {name:"AWS Marketplace", desc:"Catalog of third-party AI solutions — the 'buy' and 'partner' path in build-buy-partner", section:"s3", group:"services"},
];

// Section A: AI Fundamentals & GenAI Concepts
allCards.push(
  {name:"AI vs ML vs GenAI", desc:"AI = broad goal; ML = learns from data; GenAI = creates new content. Nested subsets", section:"a", group:"concepts"},
  {name:"Training and Inference", desc:"Training = learning from historical data (project cost); inference = using the model (ongoing operating cost)", section:"a", group:"concepts"},
  {name:"Structured vs Unstructured Data", desc:"Structured = tables/schemas; unstructured = documents, images, audio (~80% of enterprise data, needs AI)", section:"a", group:"concepts"},
  {name:"Data Quality", desc:"Dominant driver of AI outcomes — accuracy, completeness, consistency, timeliness, representativeness", section:"a", group:"concepts"},
  {name:"AI Agents", desc:"Autonomously plan and execute multi-step tasks: autonomy, tool use, agent-to-agent communication, orchestration", section:"a", group:"concepts"},
  {name:"Rule-Based Automation vs AI", desc:"Deterministic, definable process → rules. Variable, ambiguous, unstructured → AI. Don't use AI where rules suffice", section:"a", group:"concepts"},
  {name:"Model Drift and Monitoring", desc:"Deployed models degrade as the world changes — AI needs ongoing monitoring and retraining budget", section:"a", group:"concepts"},
  {name:"Shadow AI", desc:"Unapproved AI tool usage — mitigate with transparent tool classification (approved/blocked/under evaluation)", section:"a", group:"concepts"},
  {name:"Prompt Engineering", desc:"Crafting inputs for better outputs — cheapest lever on GenAI quality, before RAG or fine-tuning", section:"a", group:"concepts"},
  {name:"Tokens and Context Windows", desc:"Tokens drive consumption cost; context window limits how much the model can consider at once", section:"a", group:"concepts"},
  {name:"RAG (Retrieval Augmented Generation)", desc:"Retrieves your documents at question time — current, cited answers without retraining", section:"a", group:"concepts"},
  {name:"Fine-Tuning", desc:"Further trains an FM on your examples — teaches behavior/style; costlier than prompting or RAG", section:"a", group:"concepts"}
);

// Section B: Strategy, KPIs & ROI
allCards.push(
  {name:"High-Impact Use Case Identification", desc:"Map AI capabilities to business outcomes across functions; prioritize by value × feasibility", section:"b", group:"concepts"},
  {name:"Build-Buy-Partner", desc:"Build = differentiation, needs talent; Buy = fast, commodity; Partner = fills gaps. Factors: budget, timeline, capabilities, compliance", section:"b", group:"concepts"},
  {name:"Initiative Prioritization", desc:"Rank by value, feasibility, sustainability, alignment — actively scale, pause, or terminate", section:"b", group:"concepts"},
  {name:"When NOT to Use AI", desc:"Deterministic process, thin/poor data, cost > benefit, errors intolerable, simpler fix exists", section:"b", group:"concepts"},
  {name:"Platform Transition Considerations", desc:"Business continuity, cost implications, data readiness, performance impact — phased, reversible", section:"b", group:"concepts"},
  {name:"AI KPIs", desc:"Tangible (cost, revenue, time) + intangible (satisfaction, productivity) — measure business outcomes, not model accuracy", section:"b", group:"concepts"},
  {name:"Baseline Metrics", desc:"Measure BEFORE deploying AI so impact can be attributed — step zero of value measurement", section:"b", group:"concepts"},
  {name:"AI ROI Frameworks", desc:"(Benefits − costs) / costs — count time savings, productivity, revenue AND full costs incl. change management", section:"b", group:"concepts"},
  {name:"Leading Indicators", desc:"Early success signals: adoption, usage, acceptance rates — predict success before financials land", section:"b", group:"concepts"},
  {name:"AI Cost Controls", desc:"Plan (Calculator), track (Cost Explorer), optimize (right-size models, batch, Savings Plans)", section:"b", group:"concepts"},
  {name:"AI Competitive Advantage", desc:"Durable advantage = proprietary data + feedback loops + org capability, not model access", section:"b", group:"concepts"},
  {name:"Business Model Transformation", desc:"Beyond efficiency: AI-enabled products, outcome-based services, new revenue streams", section:"b", group:"concepts"},
  {name:"AI Investment Levels", desc:"Calibrate to industry maturity and competitive dynamics — aggressive where disruption is imminent", section:"b", group:"concepts"}
);

// Section C: Governance, Risk & Responsible AI
allCards.push(
  {name:"Responsible AI Dimensions", desc:"Fairness, explainability, privacy, safety, transparency, robustness, accountability, controllability", section:"c", group:"concepts"},
  {name:"Responsible AI Tradeoffs", desc:"Accuracy vs explainability, personalization vs privacy — higher stakes → responsible AI side wins", section:"c", group:"concepts"},
  {name:"Governance by Design", desc:"Integrate responsible AI at project planning, not as a pre-launch retrofit", section:"c", group:"concepts"},
  {name:"Human Oversight and Escalation", desc:"Human-in/on-the-loop for high stakes; hallucination detection, guardrails, confidence-based escalation", section:"c", group:"concepts"},
  {name:"AI Governance Structures", desc:"Cross-functional representation (business, tech, legal, compliance) + clear accountability", section:"c", group:"concepts"},
  {name:"AI Regulatory Compliance", desc:"EU AI Act (risk tiers), sector rules, GDPR — inventory exposure, assign ownership", section:"c", group:"concepts"},
  {name:"AI Access Controls and Data Security", desc:"Least privilege, audit logging, control data flowing into prompts and out of models", section:"c", group:"concepts"},
  {name:"AI Risk Classification", desc:"Tier systems by error impact, audience, data sensitivity, regulation — focus governance on high risk", section:"c", group:"concepts"},
  {name:"Bias Across the AI Lifecycle", desc:"Bias enters at framing, data, labeling, training, deployment, feedback — needs ongoing bias-drift monitoring", section:"c", group:"concepts"},
  {name:"Harmful Content and IP Risks", desc:"Guardrails + human review for content; policies + vendor indemnification for IP", section:"c", group:"concepts"},
  {name:"Hallucinations and Reliability", desc:"Models confidently generate falsehoods — mitigate with RAG grounding, guardrails, human oversight", section:"c", group:"concepts"},
  {name:"AI Production Risk Controls", desc:"Production needs monitoring, bias tracking, incident response, rollback — pilots don't", section:"c", group:"concepts"}
);

// Section D: Readiness, Change & Scaling
allCards.push(
  {name:"AI Readiness Assessment", desc:"Leadership alignment, data quality, culture, infrastructure, governance — weakness anywhere predicts failure", section:"d", group:"concepts"},
  {name:"AI Maturity Models", desc:"Experimentation → adoption → operational scale → transformational; next investment depends on stage", section:"d", group:"concepts"},
  {name:"Capability Gap Analysis", desc:"Gaps across people, process, technology, governance — prioritized by strategic objectives", section:"d", group:"concepts"},
  {name:"Data Readiness and Silos", desc:"Quality + accessibility + breaking silos — departmental data that can't join kills use cases", section:"d", group:"concepts"},
  {name:"Data Strategy and Ownership", desc:"What data, why, quality standards + named owners + governed sharing frameworks", section:"d", group:"concepts"},
  {name:"AI Infrastructure Foundations", desc:"Cloud compute, data platforms, integration, security — must support pilot AND scale", section:"d", group:"concepts"},
  {name:"Executive Sponsorship and AI Champions", desc:"Active executive engagement + empowered local champions sustain momentum", section:"d", group:"concepts"},
  {name:"Cross-Functional AI Teams", desc:"Business + technical + legal/compliance with clear accountability standards", section:"d", group:"concepts"},
  {name:"AI Communication Strategy", desc:"Transparent timelines, outcome expectations, honest role-impact discussion — silence breeds resistance", section:"d", group:"concepts"},
  {name:"Cultural Barriers to AI", desc:"Risk aversion, change resistance, fear of failure → leadership interventions: safety, wins, involvement", section:"d", group:"concepts"},
  {name:"AI Workforce Development", desc:"Broad literacy + POC programs, hackathons, training + responsible AI training", section:"d", group:"concepts"},
  {name:"Human-AI Role Transition", desc:"Humans shift from manual work to oversight/collaboration — balance AI scale with human judgment, empathy, creativity", section:"d", group:"concepts"},
  {name:"Envision-Experiment-Launch-Scale", desc:"Iterative transformation phases: identify → validate cheaply → productionize → expand enterprise-wide", section:"d", group:"concepts"},
  {name:"Scaling Methodologies", desc:"Short-term wins → momentum → standardization → enterprise rollout with continuity checks", section:"d", group:"concepts"},
  {name:"AI Center of Excellence (COE)", desc:"Hub-and-spoke team: standards, reusable assets, advice, governance — units own their use cases", section:"d", group:"concepts"},
  {name:"Feedback Mechanisms and Success Metrics", desc:"Continuous feedback loops + value tracking driving scale/pause/terminate decisions", section:"d", group:"concepts"},
  {name:"Pilot to Production Transition", desc:"The gap is operational/governance readiness (monitoring, support, rollback), not model accuracy", section:"d", group:"concepts"}
);

// ---- Flashcard Engine ----
const sectionLabels = {
  s1:"1. AWS AI Services", s2:"2. Frameworks & Governance", s3:"3. Pricing & Cost",
  a:"A. AI Fundamentals", b:"B. Strategy & Value", c:"C. Governance & Risk", d:"D. Readiness & Change"
};

let deck = [];
let currentIdx = 0;
let removed = new Set();

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function filterCards() {
  const val = document.getElementById('sectionFilter').value;
  let filtered;
  if (val === 'all') filtered = [...allCards];
  else if (val === 'services') filtered = allCards.filter(c => c.group === 'services');
  else if (val === 'concepts') filtered = allCards.filter(c => c.group === 'concepts');
  else filtered = allCards.filter(c => c.section === val);
  deck = shuffle(filtered);
  removed = new Set();
  currentIdx = 0;
  showCard();
}

function resetStack() {
  removed = new Set();
  currentIdx = 0;
  deck = shuffle(deck);
  showCard();
}

function getActiveDeck() {
  return deck.filter((_, i) => !removed.has(i));
}

function showCard() {
  const active = getActiveDeck();
  const counter = document.getElementById('counter');
  const flashcard = document.getElementById('flashcard');
  const actions = document.getElementById('actions');
  const hint = document.getElementById('hint');

  // Un-flip instantly (no animation) so the next card never flashes its back.
  // The flip transition lives on .card-inner, so it must be suppressed there.
  flashcard.classList.add('no-flip');
  flashcard.classList.remove('flipped');
  void flashcard.offsetWidth; // force reflow so the snap applies before re-enabling transitions
  flashcard.classList.remove('no-flip');
  actions.classList.remove('visible');
  document.getElementById('cardDetail').classList.remove('visible');
  document.getElementById('detailToggle').textContent = 'Show full detail';

  if (active.length === 0) {
    document.getElementById('cardName').textContent = 'Done!';
    document.getElementById('cardTag').textContent = '';
    counter.textContent = `0 remaining`;
    hint.textContent = 'All cards cleared — hit Reset Stack to go again';
    return;
  }

  // Find next valid index
  while (removed.has(currentIdx) && currentIdx < deck.length) currentIdx++;
  if (currentIdx >= deck.length) {
    // Wrap around
    currentIdx = 0;
    while (removed.has(currentIdx) && currentIdx < deck.length) currentIdx++;
  }

  const card = deck[currentIdx];
  document.getElementById('cardName').textContent = card.name;
  document.getElementById('cardTag').textContent = sectionLabels[card.section] || '';
  document.getElementById('cardTagBack').textContent = sectionLabels[card.section] || '';
  document.getElementById('cardDesc').textContent = card.desc;

  // Detail from details.js
  const detail = detailData[card.name] || '';
  document.getElementById('cardDetail').textContent = detail;
  document.getElementById('detailToggle').style.display = detail ? 'inline-block' : 'none';

  counter.textContent = `${active.length} remaining`;
  hint.textContent = 'Click the card to flip';
}

function flipCard() {
  const flashcard = document.getElementById('flashcard');
  flashcard.classList.toggle('flipped');
  const actions = document.getElementById('actions');
  if (flashcard.classList.contains('flipped')) {
    actions.classList.add('visible');
    document.getElementById('hint').innerHTML = 'Click or <b>Space</b> to flip &nbsp;·&nbsp; <b>←</b> keep in stack &nbsp;·&nbsp; <b>→</b> got it';
  } else {
    actions.classList.remove('visible');
  }
}

function markRight() {
  slideCard('right', () => {
    removed.add(currentIdx);
    nextCard();
  });
}

function markWrong() {
  slideCard('left', () => {
    nextCard();
  });
}

function slideCard(direction, callback) {
  const flashcard = document.getElementById('flashcard');
  const cls = direction === 'right' ? 'slide-right' : 'slide-left';
  flashcard.classList.add(cls);
  flashcard.style.pointerEvents = 'none';
  document.getElementById('actions').classList.remove('visible');

  setTimeout(() => {
    // Hide the card completely, remove flipped BEFORE it becomes visible again
    flashcard.style.transition = 'none';
    flashcard.style.opacity = '0';
    flashcard.classList.remove(cls);
    flashcard.classList.remove('flipped');

    // Force a reflow so the browser applies the above changes instantly
    void flashcard.offsetWidth;

    // Now update card content with card still invisible
    callback();

    // Restore and fade in
    flashcard.style.pointerEvents = '';
    requestAnimationFrame(() => {
      flashcard.style.transition = 'opacity 0.2s ease';
      flashcard.style.opacity = '1';
      // Clean up inline transition after fade-in
      setTimeout(() => { flashcard.style.transition = ''; }, 220);
    });
  }, 350);
}

function nextCard() {
  const active = getActiveDeck();
  if (active.length === 0) { showCard(); return; }
  // Move to next unremoved card
  let attempts = 0;
  do {
    currentIdx = (currentIdx + 1) % deck.length;
    attempts++;
  } while (removed.has(currentIdx) && attempts < deck.length);
  showCard();
}

function toggleCardDetail() {
  const detail = document.getElementById('cardDetail');
  const btn = document.getElementById('detailToggle');
  detail.classList.toggle('visible');
  btn.textContent = detail.classList.contains('visible') ? 'Hide detail' : 'Show full detail';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  filterCards();

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    // Don't fire if user is interacting with a select/button
    if (e.target.tagName === 'SELECT' || e.target.tagName === 'BUTTON') return;
    const flashcard = document.getElementById('flashcard');
    const isFlipped = flashcard.classList.contains('flipped');
    if (e.code === 'Space') {
      e.preventDefault();
      flipCard();
    } else if (e.code === 'ArrowLeft' && isFlipped) {
      e.preventDefault();
      markWrong();
    } else if (e.code === 'ArrowRight' && isFlipped) {
      e.preventDefault();
      markRight();
    }
  });
});

// ===== Official AWS Skill Builder flashcards (from AWS_Question_Bank/AIB-C01, generated) =====
allCards.push(
  {name:"How do AI, machine learning (ML), and generative AI (GenAI) relate to one another?", desc:"They nest. GenAI sits inside ML, and ML sits inside AI.", section:"a", group:"concepts", source:"aws"},
  {name:"What is the difference between training and inference?", desc:"Training builds the model from historical examples. Inference is that finished model in use, producing an output for a new input.", section:"a", group:"concepts", source:"aws"},
  {name:"Emails, call transcripts, and scanned contracts are which type of data?", desc:"Unstructured data, which has no predefined fields.", section:"a", group:"concepts", source:"aws"},
  {name:"How does a data quality problem usually surface in a live AI system?", desc:"As confident but wrong outputs, with no error raised.", section:"a", group:"concepts", source:"aws"},
  {name:"Which standards give organizations a common AI vocabulary and management framework?", desc:"ISO/IEC 23053 and ISO/IEC 42001.", section:"a", group:"concepts", source:"aws"},
  {name:"When is rule-based automation the better choice than AI?", desc:"When an expert can state the logic completely and it stays stable.", section:"a", group:"concepts", source:"aws"},
  {name:"Which solution runs a multi-step workflow across systems with no person at each step?", desc:"An AI agent.", section:"a", group:"concepts", source:"aws"},
  {name:"What are the four core capabilities of an AI agent?", desc:"Autonomy, tool use, orchestration, and agent-to-agent communication.", section:"a", group:"concepts", source:"aws"},
  {name:"Which problem makes a deployed model quietly less accurate over time?", desc:"Model drift, which raises no error and is invisible without monitoring.", section:"a", group:"concepts", source:"aws"},
  {name:"Which practice mitigates shadow AI risk?", desc:"Classifying AI tools transparently as approved, blocked, or under evaluation.", section:"a", group:"concepts", source:"aws"},
  {name:"What should a team try first when a generative AI output disappoints?", desc:"Prompt design, the fastest and least expensive way to change the output.", section:"a", group:"concepts", source:"aws"},
  {name:"Dropped conversation history and answers cut off early point to which constraint?", desc:"The context window, which the input and the output share.", section:"a", group:"concepts", source:"aws"},
  {name:"An assistant cites a policy the organization has replaced. Which technique fixes it?", desc:"Retrieval Augmented Generation (RAG), because the gap is knowledge.", section:"a", group:"concepts", source:"aws"},
  {name:"The facts are right but the tone and format are wrong. Which technique fixes it?", desc:"Fine-tuning, because the gap is behavior.", section:"a", group:"concepts", source:"aws"},
  {name:"Which business functions are common places to look for high-impact AI use cases?", desc:"Customer operations, sales and marketing, research and development, and software development.", section:"b", group:"concepts", source:"aws"},
  {name:"Which factors decide a build, buy, or partner choice for an AI solution?", desc:"Budget, timelines, internal capabilities, vendor proposals, and regulatory compliance requirements.", section:"b", group:"concepts", source:"aws"},
  {name:"What are the three possible outcomes of reviewing an AI initiative's priority?", desc:"Scale it, pause it, or terminate it.", section:"b", group:"concepts", source:"aws"},
  {name:"When is AI not the appropriate solution to a business problem?", desc:"When an expert can state the logic completely and it stays stable, so rule-based automation is cheaper and more predictable.", section:"b", group:"concepts", source:"aws"},
  {name:"What should you evaluate before moving a business process onto an AI solution?", desc:"Business continuity, cost implications, data readiness, and performance impact.", section:"b", group:"concepts", source:"aws"},
  {name:"What is the difference between a tangible and an intangible AI benefit?", desc:"Tangible benefits are measured directly, such as cost reduction. Intangible ones, such as customer satisfaction, are real but harder to quantify.", section:"b", group:"concepts", source:"aws"},
  {name:"Why capture baseline metrics before an AI solution goes live?", desc:"Without a before measurement there is nothing to compare against, so any change cannot be attributed to the AI.", section:"b", group:"concepts", source:"aws"},
  {name:"Which components go into an AI return on investment calculation?", desc:"Time savings, cost reduction, revenue growth, and productivity gains, set against the total cost.", section:"b", group:"concepts", source:"aws"},
  {name:"What is a leading indicator of AI project success?", desc:"An early signal that predicts the outcome, such as adoption rate or data readiness, before financial results appear.", section:"b", group:"concepts", source:"aws"},
  {name:"Which two activities make up basic cost control for an AI initiative?", desc:"Cost planning before the work starts, and cost optimization once it runs.", section:"b", group:"concepts", source:"aws"},
  {name:"What does a competitive landscape assessment tell an AI strategist?", desc:"Where adopting AI would create an advantage, and where rivals have already made it the baseline expectation.", section:"b", group:"concepts", source:"aws"},
  {name:"What separates business model transformation from operational improvement?", desc:"Transformation creates a new value proposition, revenue stream, or market position. Improvement makes the existing business run better.", section:"b", group:"concepts", source:"aws"},
  {name:"What makes an AI advantage sustainable rather than temporary?", desc:"A data flywheel, where use generates data, data improves the system, and the better system attracts more use.", section:"b", group:"concepts", source:"aws"},
  {name:"What should set the level of AI investment in a market?", desc:"The industry's AI maturity and its competitive dynamics.", section:"b", group:"concepts", source:"aws"},
  {name:"Which dimensions make up responsible AI?", desc:"Fairness, explainability, privacy and security, safety, controllability, veracity and robustness, governance, and transparency.", section:"c", group:"concepts", source:"aws"},
  {name:"What should you do when a business objective conflicts with a responsible AI principle?", desc:"Name the tradeoff and decide it explicitly with the accountable owners, rather than letting the deadline decide it.", section:"c", group:"concepts", source:"aws"},
  {name:"When should responsible AI practices enter an AI project?", desc:"During planning, so governance is designed in rather than retrofitted.", section:"c", group:"concepts", source:"aws"},
  {name:"Which safeguards support human oversight of an AI system?", desc:"Hallucination detection, guardrails, and defined escalation criteria.", section:"c", group:"concepts", source:"aws"},
  {name:"Which two properties must an enterprise AI governance structure have?", desc:"Cross-functional representation and clear accountability, with named owners.", section:"c", group:"concepts", source:"aws"},
  {name:"What is the first step in managing regulatory compliance risk for an AI process?", desc:"Identify which regulations apply to that business process, then map the controls that satisfy them.", section:"c", group:"concepts", source:"aws"},
  {name:"Which controls protect the data an AI system uses?", desc:"Least-privilege access controls, plus encryption and monitoring of what the system reads and produces.", section:"c", group:"concepts", source:"aws"},
  {name:"What does an AI risk classification framework let you do?", desc:"Prioritize governance effort by risk tier, so the highest-risk systems get the most scrutiny.", section:"c", group:"concepts", source:"aws"},
  {name:"Why do AI systems in production need ongoing monitoring?", desc:"Their accuracy degrades as data and conditions change, and nothing raises an error when it does.", section:"c", group:"concepts", source:"aws"},
  {name:"At which stages of the AI lifecycle can bias appear?", desc:"Any of them, from data collection and labeling through training, evaluation, and production use.", section:"c", group:"concepts", source:"aws"},
  {name:"Which two content risks does a generative AI system create for a business?", desc:"Harmful output reaching people, and intellectual property exposure through inputs or outputs.", section:"c", group:"concepts", source:"aws"},
  {name:"Which reliability problems most often affect AI systems?", desc:"Hallucinations, data quality degradation, and model drift.", section:"c", group:"concepts", source:"aws"},
  {name:"Across which dimensions do you assess a business's readiness to adopt AI?", desc:"Leadership alignment, data quality, cultural preparedness, technical infrastructure, and governance frameworks.", section:"d", group:"concepts", source:"aws"},
  {name:"What does an AI maturity model tell you?", desc:"Where the enterprise sits on its AI journey, from early experimentation through enterprise-scale deployment.", section:"d", group:"concepts", source:"aws"},
  {name:"In which four areas do capability gaps block an AI transformation?", desc:"People, process, technology, and governance.", section:"d", group:"concepts", source:"aws"},
  {name:"How does a data silo hold back an AI initiative?", desc:"It keeps relevant data inaccessible, so the initiative is built on a partial view of the business.", section:"d", group:"concepts", source:"aws"},
  {name:"What does data ownership add to a data strategy?", desc:"A named owner accountable for a data set's quality, its access, and its appropriate use.", section:"d", group:"concepts", source:"aws"},
  {name:"Why assess infrastructure before committing to an AI initiative?", desc:"Because the initiative's data and compute needs may exceed what the current foundation can support.", section:"d", group:"concepts", source:"aws"},
  {name:"What is the role of an AI champion?", desc:"An empowered advocate who sustains momentum for AI adoption inside their part of the business.", section:"d", group:"concepts", source:"aws"},
  {name:"Which workforce concerns should an AI communication strategy address?", desc:"Implementation timelines, outcome expectations, and the effects on workforce roles.", section:"d", group:"concepts", source:"aws"},
  {name:"Which cultural barriers slow AI adoption?", desc:"Risk aversion, resistance to change, and fear of failure.", section:"d", group:"concepts", source:"aws"},
  {name:"Which approaches build AI literacy across an enterprise?", desc:"Proof of concept programs, hackathons, training programs, and responsible AI training.", section:"d", group:"concepts", source:"aws"},
  {name:"How do you divide work between people and an AI system?", desc:"By relative strength: AI for volume and pattern recognition, people for critical thinking, empathy, and creativity.", section:"d", group:"concepts", source:"aws"},
  {name:"Which four phases does an iterative AI transformation move through?", desc:"Envision, experiment, launch, and scale.", section:"d", group:"concepts", source:"aws"},
  {name:"What does an AI center of excellence contribute to scaling?", desc:"Shared standards, reusable patterns, and cross-functional collaboration mechanisms other teams can draw on.", section:"d", group:"concepts", source:"aws"},
  {name:"Why does a scaling AI program need continuous feedback mechanisms?", desc:"Because success metrics have to keep tracking value after launch, not only at the pilot.", section:"d", group:"concepts", source:"aws"},
  {name:"What changes when an AI initiative moves from experimental to production-grade?", desc:"It takes on governance and operational requirements, including monitoring, support, and defined ownership.", section:"d", group:"concepts", source:"aws"}
);
