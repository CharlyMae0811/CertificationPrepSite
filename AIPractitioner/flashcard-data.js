// Flashcard deck data
const allCards = [
  // Section 1
  {name:"Bedrock", desc:"Serverless platform to access FMs and build GenAI apps", section:"s1", group:"services"},
  {name:"Bedrock Guardrails", desc:"Adds safety rules, topic restrictions, and PII filtering to GenAI outputs", section:"s1", group:"services"},
  {name:"GenAI Security Scoping Matrix", desc:"AWS framework for identifying risks and controls when deploying GenAI systems", section:"s1", group:"services"},
  {name:"AWS AI Service Cards", desc:"Public docs explaining intended uses, risks, and limitations of AWS AI services", section:"s1", group:"services"},
  {name:"Amazon Nova", desc:"Amazon's own FM family (Micro, Lite, Pro, Premier) via Bedrock", section:"s1", group:"services"},
  {name:"Bedrock AgentCore", desc:"Infrastructure for deploying and managing autonomous AI agents at scale", section:"s1", group:"services"},
  // Section 2
  {name:"SageMaker", desc:"End-to-end service for building, training, deploying, and monitoring ML models", section:"s2", group:"services"},
  {name:"SageMaker JumpStart", desc:"Pre-configured models and solutions you can deploy quickly", section:"s2", group:"services"},
  {name:"SageMaker Studio", desc:"IDE for data scientists to run notebooks and pipelines", section:"s2", group:"services"},
  {name:"SageMaker Canvas", desc:"Visual interface for business users to build ML models (no code)", section:"s2", group:"services"},
  {name:"SageMaker Autopilot", desc:"Automatically trains and tunes models from structured data", section:"s2", group:"services"},
  {name:"SageMaker Data Wrangler", desc:"Visual data cleaning and transformation tool", section:"s2", group:"services"},
  {name:"SageMaker Feature Store", desc:"Central repository for ML features (online + offline)", section:"s2", group:"services"},
  {name:"SageMaker Pipelines", desc:"Workflow automation for training and deployment", section:"s2", group:"services"},
  {name:"SageMaker Model Registry", desc:"Versioned model catalogue with approval workflows", section:"s2", group:"services"},
  {name:"SageMaker Clarify", desc:"Detects bias, explains feature importance, evaluates FMs on bias", section:"s2", group:"services"},
  {name:"SageMaker Model Monitor", desc:"Monitors production models for drift and data quality issues", section:"s2", group:"services"},
  {name:"SageMaker Model Dashboard", desc:"Central view of deployed models and compliance", section:"s2", group:"services"},
  {name:"SageMaker Model Cards", desc:"Documents model purpose, risks, lifecycle", section:"s2", group:"services"},
  {name:"SageMaker Role Manager", desc:"Helps manage IAM roles for ML workflows", section:"s2", group:"services"},
  {name:"SageMaker Ground Truth", desc:"Creates labeled training datasets using humans and automation", section:"s2", group:"services"},
  {name:"Amazon Augmented AI (A2I)", desc:"Routes low-confidence predictions to humans for review", section:"s2", group:"services"},
  {name:"SageMaker Batch Transform", desc:"Offline predictions on large datasets", section:"s2", group:"services"},
  {name:"SageMaker Real-time Inference", desc:"Low-latency API predictions (persistent endpoint)", section:"s2", group:"services"},
  {name:"SageMaker Asynchronous Inference", desc:"Long jobs up to ~1 hour (queues requests, scales to zero)", section:"s2", group:"services"},
];

// Section 3
allCards.push(
  {name:"Rekognition", desc:"Image and video analysis for objects, faces, and moderation", section:"s3", group:"services"},
  {name:"Comprehend", desc:"Extracts sentiment, entities from text. Does NOT summarize", section:"s3", group:"services"},
  {name:"Textract", desc:"Extracts text and tables from PDFs and scans", section:"s3", group:"services"},
  {name:"Transcribe", desc:"Speech-to-text including batch and custom language models", section:"s3", group:"services"},
  {name:"Polly", desc:"Converts text into natural speech (TTS)", section:"s3", group:"services"},
  {name:"Translate", desc:"Translates text between languages", section:"s3", group:"services"},
  {name:"Lex", desc:"Builds conversational voice and text bots (same tech as Alexa)", section:"s3", group:"services"},
  {name:"Kendra", desc:"Search engine for internal document repositories (ML-ranked)", section:"s3", group:"services"},
  {name:"Q Business", desc:"GenAI assistant over company knowledge bases, summarizes content", section:"s3", group:"services"},
  {name:"Personalize", desc:"Creates product and content recommendations", section:"s3", group:"services"},
  {name:"Amazon Forecast", desc:"Time-series forecasting (demand, capacity, financial)", section:"s3", group:"services"},
  {name:"Fraud Detector", desc:"Detects online fraud using ML + business rules", section:"s3", group:"services"}
);

// Section 4
allCards.push(
  {name:"S3", desc:"Stores training data and model artifacts; unstructured, similarity queries", section:"s4", group:"services"},
  {name:"S3 Bucket Policies / Access Points", desc:"Control access to S3", section:"s4", group:"services"},
  {name:"DynamoDB", desc:"Key-value NoSQL database, supports vector search, low latency", section:"s4", group:"services"},
  {name:"RDS", desc:"Managed relational database (Oracle, MySQL, PostgreSQL)", section:"s4", group:"services"},
  {name:"Redshift", desc:"Analytics warehouse for big datasets (petabyte-scale, columnar)", section:"s4", group:"services"},
  {name:"DocumentDB", desc:"JSON-style document store (MongoDB compatible)", section:"s4", group:"services"},
  {name:"OpenSearch Service", desc:"Search and vector engine for RAG", section:"s4", group:"services"},
  {name:"QuickSight", desc:"Business-intelligence dashboard and visualization", section:"s4", group:"services"},
  {name:"ECR", desc:"Elastic Container Registry — stores Docker container images", section:"s4", group:"services"},
  {name:"Aurora", desc:"High-performance MySQL/PostgreSQL-compatible DB with ML integration", section:"s4", group:"services"},
  {name:"ElastiCache", desc:"In-memory caching (Redis/Memcached) for low-latency feature lookups", section:"s4", group:"services"},
  {name:"Neptune", desc:"Graph database for relationship-heavy data (fraud, knowledge graphs)", section:"s4", group:"services"},
  {name:"S3 Glacier", desc:"Low-cost archival storage for infrequently accessed data", section:"s4", group:"services"},
  {name:"AWS Glue", desc:"Serverless ETL and data cataloging service", section:"s4", group:"services"},
  {name:"Glue DataBrew", desc:"Visual data profiling and cleaning (250+ transforms, no code)", section:"s4", group:"services"},
  {name:"Lake Formation", desc:"Build, secure, and manage data lakes on S3", section:"s4", group:"services"},
  {name:"Amazon EMR", desc:"Managed big-data clusters (Spark, Hadoop) for feature engineering", section:"s4", group:"services"},
  {name:"AWS Data Exchange", desc:"Marketplace for subscribing to third-party datasets", section:"s4", group:"services"}
);

// Section 5
allCards.push(
  {name:"EC2", desc:"Compute instances for training and inference (long-running, GPU)", section:"s5", group:"services"},
  {name:"AWS Lambda", desc:"Runs short AI glue code and pipelines (quick, serverless)", section:"s5", group:"services"},
  {name:"AWS Transit Gateway", desc:"Connects multiple VPCs", section:"s5", group:"services"},
  {name:"VPC Gateway Endpoints", desc:"Private access to AWS services (S3/DynamoDB without internet)", section:"s5", group:"services"},
  {name:"VPC Flow Logs", desc:"Capture network traffic metadata", section:"s5", group:"services"},
  {name:"Amazon VPC", desc:"Isolated virtual network for AWS resources (subnets, security groups)", section:"s5", group:"services"},
  {name:"CloudFront", desc:"CDN for low-latency API/content delivery at edge", section:"s5", group:"services"},
  {name:"Amazon ECS", desc:"Managed container orchestration (Fargate serverless option)", section:"s5", group:"services"},
  {name:"Amazon EKS", desc:"Managed Kubernetes for containerized ML workloads", section:"s5", group:"services"}
);

// Section 6
allCards.push(
  {name:"AWS IAM", desc:"Controls who can access resources", section:"s6", group:"services"},
  {name:"AWS KMS", desc:"Key Management Service — manages encryption keys", section:"s6", group:"services"},
  {name:"AWS Secrets Manager", desc:"Stores passwords and tokens (auto-rotation)", section:"s6", group:"services"},
  {name:"Macie", desc:"Finds PII in S3 buckets", section:"s6", group:"services"},
  {name:"CloudWatch", desc:"Tracks metrics, logs, and alarms (how is it behaving?)", section:"s6", group:"services"},
  {name:"AWS CloudTrail", desc:"Logs who calls AWS APIs (who did it?)", section:"s6", group:"services"},
  {name:"AWS Config", desc:"Tracks configuration changes and rules (what changed when?)", section:"s6", group:"services"},
  {name:"Inspector", desc:"Finds security flaws and exposure (security scanner)", section:"s6", group:"services"},
  {name:"AWS Trusted Advisor", desc:"Recommends cost, security, and reliability improvements", section:"s6", group:"services"},
  {name:"AWS Artifact", desc:"Download AWS audit and compliance reports", section:"s6", group:"services"},
  {name:"AWS Audit Manager", desc:"Automates evidence collection for compliance audits", section:"s6", group:"services"},
  {name:"Well-Architected Tool", desc:"Review workloads against AWS best practices", section:"s6", group:"services"},
  {name:"AWS Budgets", desc:"Set cost thresholds and alerts for ML spending", section:"s6", group:"services"},
  {name:"AWS Cost Explorer", desc:"Visualize and analyze AWS spend over time", section:"s6", group:"services"}
);

// Section A
allCards.push(
  {name:"Zero-shot Prompting", desc:"No examples given — model relies on pre-training alone", section:"a", group:"concepts"},
  {name:"One-shot Prompting", desc:"One example provided to guide format/style", section:"a", group:"concepts"},
  {name:"Few-shot Prompting", desc:"Multiple examples to demonstrate the desired pattern", section:"a", group:"concepts"},
  {name:"In-context Learning", desc:"Temporary memory — model uses what's in the prompt, not permanently", section:"a", group:"concepts"},
  {name:"RAG (Retrieval-Augmented Generation)", desc:"Model pulls from a database at query time to ground answers", section:"a", group:"concepts"},
  {name:"Fine-tuning", desc:"Additional training on custom labeled data (permanent)", section:"a", group:"concepts"},
  {name:"Instruction Tuning", desc:"Training a model to follow commands", section:"a", group:"concepts"},
  {name:"Domain Adaptation", desc:"Specializing a general model for a field (law, medicine)", section:"a", group:"concepts"},
  {name:"Continued Pre-training", desc:"More pre-training on unlabeled domain data", section:"a", group:"concepts"},
  {name:"Temperature", desc:"Randomness — low = deterministic, high = creative", section:"a", group:"concepts"},
  {name:"Top-p (Nucleus Sampling)", desc:"Considers smallest token group whose probability >= p. Adapts to uncertainty", section:"a", group:"concepts"},
  {name:"Top-k Sampling", desc:"Model only considers k most probable tokens", section:"a", group:"concepts"},
  {name:"Context Window", desc:"Max tokens the model can process (input + output)", section:"a", group:"concepts"},
  {name:"Inference Latency", desc:"Response time — increases with input/output tokens", section:"a", group:"concepts"}
);

// Section B
allCards.push(
  {name:"Supervised Learning", desc:"Labeled data — model learns input → output mapping", section:"b", group:"concepts"},
  {name:"Unsupervised Learning", desc:"No labels — model finds patterns/structure in data", section:"b", group:"concepts"},
  {name:"Semi-supervised Learning", desc:"Small amount of labels + large unlabeled data", section:"b", group:"concepts"},
  {name:"Reinforcement Learning", desc:"Agent learns by trial and reward/penalty signals", section:"b", group:"concepts"},
  {name:"Binary Classification", desc:"Yes/No (spam or not, fraud or not)", section:"b", group:"concepts"},
  {name:"Multiclass Classification", desc:"Multiple categories (cat, dog, bird)", section:"b", group:"concepts"},
  {name:"Regression", desc:"Predict a continuous number (price, temperature)", section:"b", group:"concepts"},
  {name:"Clustering", desc:"Group similar items without labels", section:"b", group:"concepts"},
  {name:"Anomaly Detection", desc:"Find unusual data points (outliers)", section:"b", group:"concepts"},
  {name:"Forecasting", desc:"Predict future values from time-series data", section:"b", group:"concepts"}
);

// Section C
allCards.push(
  {name:"Accuracy", desc:"% correct predictions overall", section:"c", group:"concepts"},
  {name:"Precision", desc:"Of predicted positives, how many were right", section:"c", group:"concepts"},
  {name:"Recall", desc:"Of actual positives, how many found", section:"c", group:"concepts"},
  {name:"F1 Score", desc:"Balance of precision and recall (harmonic mean)", section:"c", group:"concepts"},
  {name:"MAE (Mean Absolute Error)", desc:"Average absolute error", section:"c", group:"concepts"},
  {name:"MAPE (Mean Absolute % Error)", desc:"Average percentage error", section:"c", group:"concepts"},
  {name:"ROUGE", desc:"Overlap between generated and reference summaries", section:"c", group:"concepts"},
  {name:"BLEU", desc:"Translation quality via n-gram overlap", section:"c", group:"concepts"},
  {name:"Perplexity", desc:"How surprised a language model is by the text (lower = better)", section:"c", group:"concepts"},
  {name:"BERTScore", desc:"Semantic similarity using embeddings", section:"c", group:"concepts"}
);

// Section D
allCards.push(
  {name:"Overfitting", desc:"Low bias, high variance — memorizes training data, fails on new data", section:"d", group:"concepts"},
  {name:"Underfitting", desc:"High bias, low variance — too simple, misses patterns", section:"d", group:"concepts"},
  {name:"Bias (Responsible AI)", desc:"Systematic errors favoring certain groups", section:"d", group:"concepts"},
  {name:"Fairness", desc:"Equal treatment across demographics", section:"d", group:"concepts"},
  {name:"Explainability", desc:"Understand why a model made a decision", section:"d", group:"concepts"},
  {name:"Human-in-the-loop", desc:"Humans review/correct model outputs", section:"d", group:"concepts"},
  {name:"Hallucinations", desc:"Model generates plausible but factually incorrect content", section:"d", group:"concepts"}
);

// ---- Flashcard Engine ----
const sectionLabels = {
  s1: "1. Foundation Models", s2: "2. SageMaker", s3: "3. Pre-Built AI",
  s4: "4. Data & Storage", s5: "5. Compute", s6: "6. Security",
  a: "A. Prompting", b: "B. ML Tasks", c: "C. Metrics", d: "D. Training"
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
