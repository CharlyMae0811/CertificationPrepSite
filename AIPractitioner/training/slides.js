// Master slide deck for the AIF-C01 team training (four hours; ?ext=1 for the extended deck).
// Chapters: kickoff -> service landscape (cloud / three boxes / trigger phrases) -> Module 1 ...
// Teaching modules pair with the workbook: every teach slide carries a workbook badge
// (page number from workbook-map.js + what to write), exam checks are answered on the
// module's exam-check strip, and one "finish the page" pause closes each module.
// Regenerate workbook-map.js after editing workbook.html:  node make-workbook-map.js
(function () {
  'use strict';

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // ---------------------------------------------------------------
  // Service landscape content (Part A)
  // ---------------------------------------------------------------
  const CATS = [
    {
      name: 'GenAI Platform', hue: '#c75b12',
      full: [
        { n: 'Amazon Bedrock', t: 'Serverless access to many foundation models through one API. Pay per token.', rel: 'Bedrock',
          note: '<b>Bedrock</b> = use FMs as a service. <b>SageMaker</b> = build and host your own models.' },
        { n: 'Bedrock Guardrails', t: 'Safety filters on prompts AND responses: denied topics, word filters, PII redaction, harmful content.', rel: 'Bedrock Guardrails' },
        { n: 'Bedrock Knowledge Bases', t: 'Managed RAG: point at your documents, get grounded answers with citations. No pipeline to build.', rel: 'Bedrock', qMatch: '' },
        { n: 'Bedrock Agents + AgentCore', t: 'Agents: an FM plans multi-step tasks and calls your APIs. AgentCore adds production infrastructure: runtime, memory, identity.', rel: 'Bedrock AgentCore', qMatch: '',
          note: '<b>Agents</b> = build the agent. <b>AgentCore</b> = run agents in production, at scale, on any framework.' },
        { n: 'Amazon Nova', t: "Amazon's own FM family on Bedrock. Understanding: Micro (text only, cheapest) → Lite → Pro → Premier. Creating: Nova Canvas makes images, Nova Reel makes video.", rel: 'Amazon Nova' },
        { n: 'Amazon Q Business', t: 'GenAI assistant over YOUR company data — respects existing permissions.', rel: 'Q Business',
          note: '<b>Kendra</b> finds the document. <b>Q Business</b> answers the question.' },
        { n: 'Amazon Q Developer', t: 'The coding flavor of Q: code suggestions, transformations, AWS expertise in the IDE.', rel: null },
      ],
      speed: [],
    },
    {
      name: 'SageMaker', hue: '#7a7a3d',
      full: [
        { n: 'SageMaker', t: 'The end-to-end ML platform: build, train, tune, and deploy your own models.', rel: 'SageMaker' },
        { n: 'JumpStart', t: 'Model hub inside SageMaker: pre-trained and open-source models, one-click deploy.', rel: 'SM JumpStart',
          note: 'Open-source FM <b>you host</b> → JumpStart. Managed FM <b>behind an API</b> → Bedrock.' },
        { n: 'Canvas', t: 'No-code ML for business users. Point, click, predict.', rel: 'Canvas' },
        { n: 'Autopilot', t: 'AutoML: tries algorithms, engineers features, tunes hyperparameters, ranks candidates — and shows its work as notebooks.', rel: 'Autopilot',
          note: '<b>Canvas</b> = no-code for business users. <b>Autopilot</b> = AutoML with generated notebooks for data scientists.' },
        { n: 'Data Wrangler', t: 'Visual data preparation with 300+ built-in transforms.', rel: 'Data Wrangler' },
        { n: 'Feature Store', s: 'Shared store of model inputs; same values for training and inference', t: 'A shared library of ready-made model inputs ("features"), computed once and reused by every team and every model.', rel: 'Feature Store',
          note: 'A <b>feature</b> is one input column, e.g. "customer\u2019s average order value over 90 days". Compute it once, store it here. <br><b>Offline store</b> = bulk history for training. <b>Online store</b> = millisecond lookups at prediction time. Both come from the same definition, so the model sees identical values in training and in production \u2014 that mismatch is what <b>training-serving skew</b> means, and it silently wrecks accuracy.' },
        { n: 'Ground Truth', t: 'Data labeling with human workforces, plus automated labeling.', rel: 'Ground Truth',
          note: '<b>Ground Truth</b> labels data BEFORE training. <b>A2I</b> reviews predictions AFTER deployment.' },
        { n: 'Clarify', t: 'Bias detection (before and after training) and explainability — why did the model predict that?', rel: 'Clarify' },
        { n: 'Model Monitor', t: 'Watches deployed models for drift: the world changes, model quality decays.', rel: 'Model Monitor' },
        { n: 'Model Cards', t: 'YOU document YOUR model: intended use, risk rating, training details, evaluation results.', rel: 'Model Cards' },
        { n: 'Augmented AI (A2I)', t: 'Routes low-confidence predictions to human reviewers. Built-in for Textract and Rekognition.', rel: 'Augmented AI (A2I)' },
        { n: 'Pipelines', s: 'CI/CD workflow automation for ML — the MLOps backbone', t: 'Workflow automation for ML: chain preprocess → train → evaluate → "if accuracy above threshold, register the model" into a repeatable, versioned pipeline. The MLOps backbone of SageMaker.', rel: 'Pipelines',
          note: '<b>MLOps</b> = applying DevOps habits to ML: automation, versioning, monitoring, repeatability. Pipelines + Model Registry + Model Monitor together are the SageMaker MLOps toolkit.' },
        { n: 'Model Registry', s: 'Versioned model catalog with approval workflow', t: 'Catalog of trained models with versions, metadata, and an approval status. A model must be approved by a reviewer before the pipeline is allowed to deploy it to production.', rel: 'Model Registry',
          note: '<b>Model Registry</b> = which versions exist and which is approved. <b>Model Cards</b> = the documentation about a model. <b>Model Dashboard</b> = fleet overview of what is deployed.' },
        { n: 'Inference options', s: 'Four ways to serve predictions: Real-time → Serverless → Asynchronous → Batch', t: 'Inference = using a trained model to make a prediction on new data. Training happens once; inference happens every time someone asks. SageMaker gives you four ways to serve it.', rel: 'Batch Transform',
          noteClass: 'cols2',
          note: '<span><b>Real-time</b> \u2014 always-on endpoint, answers in milliseconds. <i>Fraud check while the card is swiped; recommendations as the page loads.</i></span>' +
                '<span><b>Serverless</b> \u2014 same idea, but scales to zero when idle, pay per request. <i>An internal tool used a few times an hour; a pilot with unpredictable traffic.</i></span>' +
                '<span><b>Asynchronous</b> \u2014 drop a request in a queue, get notified when done; big payloads (up to 1 GB), long runs. <i>A 20-minute video; a 200-page PDF.</i></span>' +
                '<span><b>Batch Transform</b> \u2014 no endpoint: point at a dataset in S3, score everything, write results back, shut down. <i>All 10 million customers overnight.</i></span>' +
                '<span class="nfull">Exam tell: <b>\u201cmilliseconds / per request\u201d</b> = real-time \u00b7 <b>\u201cintermittent traffic\u201d</b> = serverless \u00b7 <b>\u201clarge files / notify when done\u201d</b> = async \u00b7 <b>\u201centire dataset / overnight\u201d</b> = batch.</span>' },
      ],
      speed: [
        { n: 'Studio', t: 'web IDE for the whole ML workflow' },
        { n: 'Model Dashboard', t: 'fleet overview of all deployed models' },
        { n: 'Role Manager', t: 'generates least-privilege IAM roles for ML personas' },
      ],
    },
    {
      name: 'Pre-Built AI', hue: '#4a6a8a',
      full: [
        { n: 'Rekognition', t: 'Image and video analysis: objects, faces, text in images, content moderation (unsafe content), custom labels.', rel: 'Rekognition' },
        { n: 'Textract', t: 'Reads documents: text, handwriting, forms, tables — understands structure, not just OCR.', rel: 'Textract',
          note: '<b>Rekognition</b> reads photos. <b>Textract</b> reads documents.' },
        { n: 'Comprehend', t: 'Text NLP: sentiment, entities, key phrases, PII detection. Comprehend Medical extracts conditions, medications, and PHI from clinical text. You send text in; it hands back labels, scores, and positions as JSON.', rel: 'Comprehend',
          note: 'Comprehend <b>analyzes</b> text, it never writes any. <b>NOT summarize</b>, not rewrite, not answer \u2014 those are generative → Bedrock.' },
        { n: 'Transcribe', t: 'Speech to text (Transcribe Medical for clinical speech). Custom vocabulary and custom language models for domain-specific terms.', rel: 'Transcribe',
          note: '<b>Custom vocabulary</b> = a word list (product names, jargon). <b>Custom language model</b> = trained on your domain text, for accuracy across whole sentences. "Domain-specific speech" → custom language model.' },
        { n: 'Polly', t: 'Text to speech: turns written text into natural-sounding audio in dozens of voices and languages. Neural voices sound human; SSML tags control pronunciation and pacing.', rel: 'Polly', qMatch: '',
          note: '<b>Transcribe</b> = speech → text. <b>Polly</b> = text → speech. The exam swaps them as distractors constantly.' },
        { n: 'Translate', t: 'Neural machine translation between 75+ languages, real-time or batch. Custom Terminology pins how brand names and domain terms must be translated.', rel: 'Translate',
          note: '"Custom language model" exists in <b>Transcribe</b>, not Translate — a favorite wrong answer.' },
        { n: 'Kendra', t: 'Enterprise search: ask questions in natural language across your document sources.', rel: 'Kendra',
          note: '<b>Kendra</b> = managed search product. <b>OpenSearch</b> = search/vector engine you build on.' },
        { n: 'Lex', t: 'Chatbots with intents and slots — the Alexa technology. Structured conversations, not free-form GenAI.', rel: 'Lex' },
        { n: 'Personalize', t: 'Recommendation engine: feed it interaction data, get "you might also like".', rel: 'Personalize' },
      ],
      speed: [
        { n: 'Forecast', t: 'time-series demand forecasting (closed to new customers, still in scope)' },
        { n: 'Fraud Detector', t: 'managed fraud scoring (closed to new customers, still in scope)' },
      ],
    },
    {
      name: 'Data & Analytics', hue: '#8a4a6a',
      full: [
        { n: 'S3', s: 'Object storage — datasets, model artifacts, batch results', t: 'Object storage for anything, at any scale. Every ML pipeline starts and ends here: training datasets in, model artifacts and batch results out.', rel: 'S3', qMatch: '',
          note: 'Exam flavor: <b>SSE-KMS</b> when "keys we manage" \u00b7 <b>unstructured data</b> (images, text, audio) lives in S3 \u00b7 Bedrock Knowledge Bases and SageMaker both read straight from it.' },
        { n: 'S3 Bucket Policies & Access Points', s: 'Access control on the data lake', t: 'Who may read which bucket. Bucket policies for the whole bucket; Access Points give each team or application its own named entry with its own policy.', rel: 'S3 Bucket Policies / Access Points',
          note: '<b>Bucket policy</b> = covers S3 only. <b>IAM</b> = covers everything. Question says "users, groups, federated roles across S3 and SageMaker" → IAM.' },
        { n: 'S3 Glacier', s: 'Archive tier for cold data', t: 'The archive tier of S3: cents per gigabyte, minutes to hours to retrieve. For raw data you must keep but will rarely touch — old training sets, compliance copies.', rel: 'S3 Glacier' },
        { n: 'DynamoDB', s: 'Serverless NoSQL, single-digit ms — chat history, metadata', t: 'Serverless key-value database with single-digit-millisecond reads at any scale. In AI apps it holds chat session history, user profiles, and feature lookups for real-time inference.', rel: 'DynamoDB', qMatch: '' },
        { n: 'RDS', s: 'Managed relational SQL', t: 'Managed relational databases — MySQL, PostgreSQL, Oracle, SQL Server — with AWS handling patching, backups, and failover. Structured business data lives here.', rel: 'RDS' },
        { n: 'Aurora', s: 'Cloud-native SQL, faster, with ML integration', t: "AWS's own MySQL/PostgreSQL-compatible engine: faster, auto-scaling storage. Aurora ML lets a SQL query call SageMaker or Comprehend directly; Aurora PostgreSQL also stores vectors (pgvector).", rel: 'Aurora',
          note: '<b>RDS</b> = managed standard engines. <b>Aurora</b> = the AWS-built engine with cloud performance and ML hooks.' },
        { n: 'Redshift', s: 'Petabyte data warehouse; Redshift ML trains models in SQL', t: 'Columnar data warehouse for analytics across petabytes. Redshift ML lets analysts create and use SageMaker models with plain SQL — no notebooks.', rel: 'Redshift', qMatch: '' },
        { n: 'DocumentDB', s: 'MongoDB-compatible document store; also vector search', t: 'Managed MongoDB-compatible document database for JSON data. Added vector search, so it doubles as a store for embeddings alongside the documents they describe.', rel: 'DocumentDB' },
        { n: 'Neptune', s: 'Graph database — relationships, knowledge graphs', t: 'Graph database for data that is mostly relationships: who knows whom, what links to what. Fraud rings, recommendation graphs, knowledge graphs feeding GraphRAG.', rel: 'Neptune' },
        { n: 'ElastiCache', s: 'In-memory cache — microsecond lookups', t: 'Managed in-memory Redis or Memcached. Microsecond reads for hot data: cached model responses, session state, rate limits. Redis also supports vector search.', rel: 'ElastiCache' },
        { n: 'OpenSearch Service', s: 'Search engine AND vector database — the RAG store', t: 'Search engine AND vector database — k-NN similarity search over embeddings is what powers RAG. The default vector store behind Bedrock Knowledge Bases.', rel: 'OpenSearch Service',
          note: 'Vector-capable on the exam: <b>OpenSearch</b>, <b>DocumentDB</b>, <b>Aurora PostgreSQL</b>, <b>Neptune</b>, <b>DynamoDB</b> (newer). Not vector stores: Redshift, RDS for Oracle, plain S3.' },
        { n: 'Glue', s: 'Serverless ETL + Data Catalog', t: 'Serverless ETL: crawlers discover schemas, the Data Catalog records them, Spark jobs transform the data — no clusters to manage. The plumbing between raw data and training-ready tables.', rel: 'AWS Glue', qMatch: '' },
        { n: 'Glue DataBrew', s: 'No-code visual data cleaning', t: 'Point-and-click data profiling and cleaning with 250+ transforms: fix nulls, normalize columns, spot outliers. For analysts who should not have to write Spark.', rel: 'Glue DataBrew',
          note: '<b>DataBrew</b> = visual cleaning for analysts. <b>Data Wrangler</b> = the same idea inside SageMaker Studio, aimed at ML prep.' },
        { n: 'Lake Formation', s: 'Governed data lake on S3 — permissions per table/column', t: 'Builds and governs a data lake on S3: ingests, catalogs, and enforces fine-grained permissions down to the column. Who may see which training data.', rel: 'Lake Formation' },
        { n: 'EMR', s: 'Managed big-data clusters (Spark, Hadoop)', t: 'Managed clusters for Spark, Hadoop, Presto. When feature engineering means crunching terabytes with your own code and Glue is too constrained.', rel: 'Amazon EMR',
          note: '<b>Glue</b> = serverless, simpler, pay per job. <b>EMR</b> = clusters, full control, heavier workloads.' },
        { n: 'Data Exchange', s: 'Marketplace for third-party datasets', t: 'Marketplace to subscribe to third-party datasets — weather, demographics, financial feeds — delivered straight into S3. When your model needs data you do not have.', rel: 'AWS Data Exchange' },
        { n: 'QuickSight', s: 'BI dashboards; Q answers questions in natural language', t: 'Serverless BI dashboards. QuickSight Q lets business users ask questions in plain English and get charts back — the GenAI layer on top of your data warehouse.', rel: 'QuickSight' },
        { n: 'ECR', s: 'Container image registry', t: 'Registry for Docker images — including the containers SageMaker uses for training and inference. Amazon Inspector scans the images in it for vulnerabilities.', rel: 'ECR' },
      ],
      speed: [],
    },
    {
      name: 'Compute & Network', hue: '#557a7a',
      full: [
        { n: 'EC2', s: 'Virtual servers; GPU and AI-chip instances for training and inference', t: 'Virtual servers you size yourself. For ML the instance family is the point: GPU instances (P and G families) for training, plus AWS-designed chips — Trainium for training, Inferentia for cheap inference.', rel: 'EC2', qMatch: '',
          note: '<b>Spot instances</b>: up to 90% off, can be interrupted \u2014 fine for training jobs that checkpoint. <b>Trn</b> = Trainium (training). <b>Inf</b> = Inferentia (inference). <b>P/G</b> = NVIDIA GPUs.' },
        { n: 'Lambda', s: 'Serverless functions — glue code around inference, not training', t: 'Run a function without a server: triggered by an S3 upload or an API call, bills per millisecond, scales to zero. Resize an image, call a Bedrock model, write the result somewhere.', rel: 'AWS Lambda', qMatch: '',
          note: 'Lambda is <b>not</b> for training: 15-minute limit, no GPU, small memory. Training = SageMaker or EC2. Lambda = the plumbing around the model.' },
        { n: 'ECS', s: 'Managed container orchestration; Fargate = serverless containers', t: "AWS's own container orchestrator: run Docker containers without managing the scheduling yourself. With Fargate you don't even manage the servers underneath.", rel: 'Amazon ECS' },
        { n: 'EKS', s: 'Managed Kubernetes', t: 'Managed Kubernetes. Same job as ECS, but the Kubernetes way — for teams already invested in Kubernetes tooling or running ML platforms like Kubeflow.', rel: 'Amazon EKS',
          note: '<b>ECS</b> = simpler, AWS-native. <b>EKS</b> = Kubernetes standard, portable. Both run inference containers; "Kubernetes" in the question → EKS.' },
        { n: 'VPC', s: 'Your private network — subnets, security groups', t: 'Your own isolated network inside AWS: subnets, route tables, security groups. SageMaker notebooks, training jobs, and endpoints can be placed inside it so nothing is reachable from the open internet.', rel: 'Amazon VPC' },
        { n: 'VPC Endpoints', s: 'Private path from your VPC to AWS services — no public internet', t: 'Private route from your VPC to AWS services — training data and prompts never cross the public internet. Compliance questions about "data must not traverse the internet" land here.', rel: 'Gateway Endpoints', qMatch: '',
          note: '<b>Gateway endpoints</b>: S3 and DynamoDB only, free. <b>Interface endpoints (PrivateLink)</b>: Bedrock, SageMaker, and most other services, hourly charge.' },
        { n: 'Transit Gateway', s: 'Hub connecting many VPCs and on-prem networks', t: 'A central hub that connects many VPCs and on-premises networks, so you do not wire every pair together. Relevant when the ML platform VPC must talk to the data VPCs across accounts.', rel: 'AWS Transit Gateway' },
        { n: 'VPC Flow Logs', s: 'Network traffic metadata — who talked to what, on which port', t: 'Records metadata about network traffic in your VPC: source, destination, port, accepted or rejected. Not the content, just the envelope. Who is calling my inference endpoint, and from where?', rel: 'VPC Flow Logs',
          note: '<b>Flow Logs</b> = network traffic. <b>CloudTrail</b> = API calls. Different layers; the exam likes to offer both.' },
        { n: 'CloudFront', s: 'CDN — caches content at edge locations near users', t: 'Content delivery network: caches responses at edge locations near your users. For an AI app that means the front end and static assets load fast worldwide, and repeated API responses can be cached.', rel: 'CloudFront' },
      ],
      speed: [],
    },
    {
      name: 'Security & Governance', hue: '#3d7a4a',
      full: [
        { n: 'IAM', s: 'Who may do what — users, groups, roles, policies', t: 'Identity and access: who (users, groups, roles) may do what (policies) to which resource. The answer to "secure access to Bedrock / SageMaker" and to anything spanning several services.', rel: 'AWS IAM', qMatch: '',
          note: '<b>Least privilege</b> = grant only what the job needs. <b>Roles</b> for services and jobs (a SageMaker training job gets a role, never a user\u2019s keys). IAM covers all services; a bucket policy covers S3 only.' },
        { n: 'KMS', s: 'Managed encryption keys; every key use logged in CloudTrail', t: 'Create and control the encryption keys that protect data in S3, EBS, SageMaker, Bedrock. Customer-managed keys when the question says "keys we control" or "auditable key usage".', rel: 'AWS KMS', qMatch: '',
          note: '<b>Encryption at rest</b> = KMS. <b>In transit</b> = TLS. Every KMS key use is a CloudTrail event, which is why "auditable encryption" points here.' },
        { n: 'Secrets Manager', s: 'Stores and auto-rotates credentials and API keys', t: 'Stores database passwords, API keys, and tokens, and rotates them automatically. Your inference pipeline fetches the credential at runtime instead of having it hard-coded.', rel: 'AWS Secrets Manager',
          note: '<b>Secrets Manager</b> = secrets with rotation. <b>KMS</b> = the keys that encrypt things. Different jobs; the exam offers both as options.' },
        { n: 'Macie', s: 'ML-powered discovery of PII and sensitive data in S3', t: 'Uses ML to find PII and other sensitive data sitting in S3 buckets — names, card numbers, credentials — and alerts you. The "is there personal data in our training bucket?" service.', rel: 'Macie',
          note: '<b>Macie</b> finds PII <b>at rest in S3</b>. <b>Comprehend</b> detects PII <b>in text you send it</b>. <b>Guardrails</b> redacts PII <b>in model prompts and responses</b>.' },
        { n: 'CloudWatch', s: 'Metrics, logs, alarms — how is it behaving?', t: 'Operational monitoring: metrics (endpoint latency, invocations, errors), log collection, dashboards, and alarms that page you or trigger automation.', rel: 'CloudWatch', qMatch: '' },
        { n: 'CloudTrail', s: 'Records every API call — who did it, when, from where', t: 'Records every API call in the account: who, what action, when, from which IP. The audit trail for "which user invoked this Bedrock model at 3 a.m."', rel: 'AWS CloudTrail',
          note: 'The trio: <b>CloudTrail</b> = who did it. <b>CloudWatch</b> = how is it behaving. <b>Config</b> = what changed / is it compliant.' },
        { n: 'Config', s: 'Configuration history + compliance rules — what changed?', t: 'Tracks the configuration of every resource over time and evaluates it against rules: "all SageMaker endpoints must be in a VPC", "all buckets encrypted". Flags and can auto-remediate drift.', rel: 'AWS Config', qMatch: '' },
        { n: 'Inspector', s: 'Vulnerability scanning for EC2 instances and container images', t: 'Automated vulnerability scanning: known CVEs and network exposure in EC2 instances, ECR container images, and Lambda functions. Scan the inference container before it ships.', rel: 'Inspector', qMatch: '',
          note: '<b>Inspector</b> = software vulnerabilities. <b>Macie</b> = sensitive data. <b>GuardDuty</b> (not in scope, but a common distractor) = threat detection from logs.' },
        { n: 'Artifact', s: "Download AWS's own compliance reports (SOC, ISO, PCI)", t: "Self-service portal for AWS's compliance documents: SOC reports, ISO certificates, PCI attestations. Your auditor asks for proof that AWS's side is compliant — this is where it comes from.", rel: 'AWS Artifact' },
        { n: 'Audit Manager', s: 'Continuously collects YOUR audit evidence, mapped to frameworks', t: 'Continuously collects evidence from CloudTrail, Config, and other services and maps it to frameworks like SOC 2, GDPR, or your own control set. Audit prep without the spreadsheet.', rel: 'AWS Audit Manager',
          note: '<b>Artifact</b> = download <b>AWS\u2019s</b> reports about AWS. <b>Audit Manager</b> = collect evidence about <b>your</b> workloads.' },
        { n: 'Trusted Advisor', s: 'Best-practice checks: cost, security, fault tolerance, limits', t: 'Automated checks against AWS best practices: cost savings, security gaps (open ports, missing MFA), fault tolerance, performance, service limits. Recommendations, not enforcement.', rel: 'AWS Trusted Advisor',
          note: '<b>Trusted Advisor</b> = recommendations across pillars. <b>Config</b> = enforce your specific rules. <b>Well-Architected Tool</b> = structured review of one workload.' },
      ],
      speed: [
        { n: 'Budgets', t: 'cost alerts before the bill surprises' },
        { n: 'Cost Explorer', t: 'visualize and analyze spend' },
      ],
    },
    {
      name: 'Docs & Frameworks', hue: '#b08d2a',
      full: [
        { n: 'AI Service Cards', t: "AWS's transparency docs about its OWN AI services: intended use, limitations, fairness.", rel: 'AWS AI Service Cards',
          note: '<b>AI Service Cards</b>: AWS documents AWS services. <b>SageMaker Model Cards</b>: you document your models.' },
        { n: 'GenAI Security Scoping Matrix', t: 'Five scopes from "using a consumer app" to "training your own FM" — more ownership means more security controls.', rel: 'GenAI Security Scoping Matrix' },
        { n: 'Well-Architected Tool', t: 'Review workloads against the six pillars. The ML Lens and GenAI Lens apply them to AI.', rel: 'Well-Architected Tool' },
      ],
      speed: [],
    },
  ];

  // The audience runs these every day — no card needed, one line with the AI angle is enough.
  // They stay in the cloud overview and in the "also in the neighborhood" rows of the self-study deck.
  const COMMON = new Set([
    'S3', 'S3 Bucket Policies & Access Points', 'S3 Glacier', 'DynamoDB', 'RDS', 'Aurora', 'Redshift', 'DocumentDB', 'Neptune', 'ElastiCache', 'EMR', 'QuickSight', 'ECR',
    'Lambda', 'ECS', 'EKS', 'VPC', 'Transit Gateway', 'VPC Flow Logs', 'CloudFront',
    'IAM', 'KMS', 'Secrets Manager', 'CloudWatch', 'CloudTrail', 'Config',
  ]);
  CATS.forEach((cat) => {
    const keep = [], demote = [];
    cat.full.forEach((s) => (COMMON.has(s.n) ? demote : keep).push(s));
    cat.full = keep;
    cat.speed = demote.map((s) => ({ n: s.n, t: s.s || s.t })).concat(cat.speed);
  });

  // up to two bank questions per service card: the hand-picked one first, then the best other single-answer one
  function findQs(svc) {
    if (!svc.rel) return [];
    const pool = quizQuestions.filter((x) => x.related === svc.rel && !x.type);
    const out = [];
    if (svc.qMatch) { const m = pool.find((x) => x.q.includes(svc.qMatch)); if (m) out.push(m); }
    for (const q of pool) { if (out.length >= 2) break; if (!out.includes(q)) out.push(q); }
    return out;
  }
  CATS.forEach((c) => c.full.forEach((s) => { s._qs = findQs(s); s._q = s._qs[0] || null; }));

  // find a bank question by a distinctive substring (for module exam checks).
  // single-answer and multi-select supported; ordering questions are not.
  function bankQ(substr) {
    const q = quizQuestions.find((x) => x.q.includes(substr) && x.type !== 'order');
    if (!q) console.warn('bankQ: no match for', substr);
    return q;
  }

  // ---------------------------------------------------------------
  // Build the step list
  // ---------------------------------------------------------------
  const steps = [];
  // Deck modes
  //   default   = the 4-hour session (overview of all services, then SageMaker + Bedrock in depth, then the ML theory)
  //   ?svc=1    = services self-study: every in-scope service, one card each, 1-2 exam questions per card
  //   ?ext=1    = everything (4-hour deck + all service cards + every exam check)
  // sess tags: 3 = extended only, 4 = service cards (svc deck + extended), undefined = always
  const EXT = /(^|[?&])(ext=1|s=3)(&|$)/.test(location.search);
  const SVC = /(^|[?&])svc=1(&|$)/.test(location.search);
  window.SESSION = 0; // legacy
  // 4-hour deck pairs with the Session Sheets (workbook-session.html); the extended deck with the full workbook
  const WB = (!EXT && !SVC && window.WORKBOOK_SESSION_MAP) || window.WORKBOOK_MAP || { sec: {}, ex: {}, mod: {}, check: {} };
  // a step may carry `brief: { html, states, cells, foot, intro, wb, title }` — the condensed version
  // shown in the 4-hour deck; the extended deck always shows the full fields
  const view = (step) => (!EXT && step.brief ? Object.assign({}, step, step.brief) : step);

  // --- Kickoff ---
  steps.push({ t: 'title' });
  steps.push({ t: 'stats', sess: SVC ? 3 : undefined });
  steps.push({ t: 'agenda', sess: SVC ? 3 : undefined });

  // --- Chapter A: service landscape ---
  steps.push({
    t: 'chapter', no: 'A', title: 'The Service <em>Landscape</em>',
    goals: SVC
      ? 'Every in-scope service, one card at a time: what it does, the one line the exam uses to describe it, and one or two real exam questions. The services you run every day (S3, EC2, IAM, CloudWatch, CloudTrail &hellip;) are one-liners in the “also in the neighborhood” rows &mdash; you know them; the point is their AI angle.'
      : EXT
      ? 'Twenty minutes: where every in-scope service sits, then the two platforms the exam keeps coming back to &mdash; <b>SageMaker</b> and <b>Bedrock</b> &mdash; in depth. The services you already run every day (S3, EC2, IAM, CloudWatch &hellip;) we skip; the less common ones get explained where a module needs them. <br><br>Workbook open at <i>Ex A.1</i> &mdash; it stays open all day. Every time a module links a service to an idea, write your one-liner there. For every service one by one, with questions: the <b>services self-study deck</b> (link on the title slide).'
      : 'Fifteen minutes: the three boxes every question sorts into, then <b>SageMaker</b> and <b>Bedrock</b> &mdash; the two platforms the exam keeps coming back to. <br><br>Sheet open at <i>Ex A.1</i>, your cheat sheet &mdash; it stays open all day. Every time a service gets attached to an idea, write your one-liner there.',
  });
  steps.push({ t: 'cloud' });
  steps.push({ t: 'decide' });

  // --- the two platforms, in depth (4-hour deck) ---
  const SM_STEP = {
    t: 'teach', crumb: 'Chapter A · SageMaker', title: 'SageMaker &mdash; <em>one platform, four jobs</em>', cast: 'jonas-explain',
    wb: 'Ex A.1 &mdash; one-liner per SageMaker tool as its row appears',
    brief: {
      wb: 'Ex A.1 &mdash; a few words per SageMaker tool as its row appears',
      html:
        '<p>Build and run <b>your own</b> model. The exam never asks “what is SageMaker” &mdash; it names a <b>job</b> and expects the <b>tool</b>.</p>' +
        '<table class="tt"><tr><th style="width:15%">Job</th><th style="width:40%">Tool</th><th>The question says&hellip;</th></tr>' +
        '<tr class="reveal" data-at="1"><td><b>Prepare</b></td><td><b>Data Wrangler</b> &middot; <b>Ground Truth</b> &middot; <b>Feature Store</b></td><td>“clean without code” &middot; “label 100,000 images” &middot; “training-serving skew”</td></tr>' +
        '<tr class="reveal" data-at="2"><td><b>Build</b></td><td><b>Canvas</b> (no-code) &middot; <b>Autopilot</b> (AutoML) &middot; <b>JumpStart</b> (open-source FMs you host)</td><td>“no coding experience” &middot; “ranks candidate models” &middot; “open-source Llama we host”</td></tr>' +
        '<tr class="reveal" data-at="3"><td><b>Train &amp; tune</b></td><td><b>Training jobs</b> &middot; <b>Automatic Model Tuning</b> &middot; <b>Experiments</b></td><td>“best hyperparameters” &middot; “compare many training runs”</td></tr>' +
        '<tr class="reveal" data-at="4"><td><b>Deploy</b></td><td><b>real-time</b> &middot; <b>serverless</b> &middot; <b>async</b> &middot; <b>batch</b> &middot; <b>Model Registry</b> &middot; <b>Pipelines</b></td><td>“milliseconds” &middot; “intermittent traffic” &middot; “large files” &middot; “whole dataset overnight” &middot; “approval before production”</td></tr>' +
        '<tr class="reveal" data-at="5"><td><b>Govern</b></td><td><b>Clarify</b> &middot; <b>Model Monitor</b> &middot; <b>Model Cards</b> &middot; <b>A2I</b></td><td>“explain / bias” &middot; “worse after launch” &middot; “document for auditors” &middot; “humans check uncertain ones”</td></tr></table>',
      states: 5,
    },
    html:
      '<p>Everything you need to build and run <b>your own</b> model, under one name. The exam never asks “what is SageMaker” &mdash; it names a job and expects the tool. Read each row as <i>job &rarr; tool &rarr; the words the question uses</i>.</p>' +
      '<table class="tt"><tr><th style="width:15%">Job</th><th style="width:30%">Tool</th><th>The question says&hellip;</th></tr>' +
      '<tr class="reveal" data-at="1"><td><b>Prepare</b></td><td><b>Data Wrangler</b> (300+ transforms, visual) &middot; <b>Ground Truth</b> (human + auto labeling; <b>Ground Truth Plus</b> = AWS runs the workforce for you) &middot; <b>Feature Store</b> (online + offline)</td><td>“clean without code” &middot; “label 100,000 images” &middot; “same feature values in training and inference / training-serving skew”</td></tr>' +
      '<tr class="reveal" data-at="2"><td><b>Build</b></td><td><b>Studio</b> (the IDE) &middot; <b>Canvas</b> (no-code, business users) &middot; <b>Autopilot</b> (AutoML, generates notebooks) &middot; <b>JumpStart</b> (model hub: open-source FMs you host)</td><td>“no coding experience” &rarr; Canvas &middot; “tries algorithms, ranks candidates, shows the code” &rarr; Autopilot &middot; “open-source Llama we host ourselves” &rarr; JumpStart</td></tr>' +
      '<tr class="reveal" data-at="3"><td><b>Train &amp; tune</b></td><td><b>Training jobs</b> (built-in algorithms: XGBoost, Linear Learner, k-means, Random Cut Forest, DeepAR) &middot; <b>Automatic Model Tuning</b> &middot; <b>Experiments / managed MLflow</b></td><td>“best hyperparameters” &rarr; AMT &middot; “compare many training runs” &rarr; Experiments &middot; “spot instances to cut training cost”</td></tr>' +
      '<tr class="reveal" data-at="4"><td><b>Deploy</b></td><td>Four inference options: <b>real-time</b> &middot; <b>serverless</b> &middot; <b>asynchronous</b> &middot; <b>batch transform</b> &middot; <b>Model Registry</b> (versions + approval) &middot; <b>Pipelines</b> (MLOps)</td><td>“milliseconds” &rarr; real-time &middot; “intermittent traffic” &rarr; serverless &middot; “large files, notify when done” &rarr; async &middot; “whole dataset overnight” &rarr; batch &middot; “approval before production” &rarr; Registry</td></tr>' +
      '<tr class="reveal" data-at="5"><td><b>Govern</b></td><td><b>Clarify</b> (bias + SHAP explainability) &middot; <b>Model Monitor</b> (drift) &middot; <b>Model Cards</b> (your documentation) &middot; <b>Model Dashboard</b> (fleet view) &middot; <b>A2I</b> (human review of low-confidence predictions) &middot; <b>Role Manager</b></td><td>“explain which features drove it” &rarr; Clarify &middot; “worse after launch” &rarr; Model Monitor &middot; “document intended use for auditors” &rarr; Model Cards &middot; “humans check uncertain ones” &rarr; A2I</td></tr></table>' +
      '<p class="tnote reveal" data-at="6">Support-engineer lens: a SageMaker <b>endpoint</b> is just an HTTPS endpoint on instances you chose &mdash; it bills while it is up, so “delete idle endpoints” is a cost answer. Training jobs run under an <b>IAM role</b>, never a user\u2019s keys. Everything reads from and writes to <b>S3</b>.</p>',
    states: 6,
  };

  if (EXT || SVC) {
    steps.push(SM_STEP);
  } else {
    // 4-hour deck: the SageMaker table is walked row by row. Each row fades in, then the deck switches to
    // the full card (description + exam question) of every tool in that row, then returns to the table
    // with the rows so far already visible and fades in the next one.  `st0` = reveal state on entry,
    // `solo` = card rendered without the neighbourhood subnav, `menuSkip` = one menu entry for the table.
    const sm = CATS.find((c) => c.name === 'SageMaker');
    const rows = [
      ['Data Wrangler', 'Ground Truth', 'Feature Store'],          // 1 prepare
      ['Canvas', 'Autopilot', 'JumpStart'],                        // 2 build
      [],                                                          // 3 train & tune (no cards)
      ['Inference options', 'Model Registry', 'Pipelines'],        // 4 deploy
      ['Clarify', 'Model Monitor', 'Model Cards', 'Augmented AI (A2I)'], // 5 govern
    ];
    let st0 = 0;
    rows.forEach((names, r) => {
      const upto = r + 1;
      if (names.length === 0) return; // this row fades in together with the next visit
      steps.push(Object.assign({}, SM_STEP, { st0, states: upto, brief: Object.assign({}, SM_STEP.brief, { states: upto }), menuSkip: st0 > 0 }));
      names.forEach((n) => {
        const s = sm.full.find((x) => x.n === n);
        if (s) steps.push({ t: 'svc', cat: sm, s, i: sm.full.indexOf(s), solo: true, soloCrumb: 'Chapter A &middot; SageMaker &middot; ' + ['', 'prepare', 'build', 'train &amp; tune', 'deploy', 'govern'][upto] });
      });
      st0 = upto;
    });
  }
  steps.push({
    t: 'teach', crumb: 'Chapter A · Bedrock', title: 'Bedrock &mdash; <em>rent a model, add the plumbing</em>', cast: 'duo',
    wb: 'Ex A.1 &mdash; one-liner per Bedrock feature as its row appears',
    brief: {
      wb: 'Ex A.1 &mdash; a few words per Bedrock feature as its row appears',
      html:
        '<p>Foundation models from many providers behind <b>one serverless API</b>, billed per token. The features are the exam\u2019s favourite answer options:</p>' +
        '<table class="tt"><tr><th style="width:24%">Feature</th><th style="width:40%">What it does</th><th>The question says&hellip;</th></tr>' +
        '<tr class="reveal" data-at="1"><td><b>Playground &amp; inference parameters</b></td><td>try prompts; temperature, top-p, top-k, max tokens</td><td>“more creative” &rarr; higher temperature &middot; “deterministic” &rarr; low</td></tr>' +
        '<tr class="reveal" data-at="2"><td><b>Knowledge Bases</b></td><td>managed <b>RAG</b>: S3 &rarr; chunk &rarr; embed &rarr; vector store &rarr; answer with citations</td><td>“answer from our documents, cite sources”</td></tr>' +
        '<tr class="reveal" data-at="3"><td><b>Agents</b> (+ AgentCore)</td><td>the model plans multi-step tasks and calls your APIs</td><td>“look up the order, create the return, refund”</td></tr>' +
        '<tr class="reveal" data-at="4"><td><b>Guardrails</b></td><td>filters on prompts <i>and</i> responses: denied topics, word lists, <b>PII redaction</b></td><td>“never discuss politics” &middot; “mask card numbers”</td></tr>' +
        '<tr class="reveal" data-at="5"><td><b>Custom models</b></td><td><b>fine-tuning</b> (labeled pairs) &middot; <b>continued pre-training</b> (unlabeled text)</td><td>“our tone from 2,000 tickets” &middot; “our industry\u2019s vocabulary”</td></tr>' +
        '<tr class="reveal" data-at="6"><td><b>Model evaluation</b></td><td>compare models automatically (ROUGE, toxicity) or with humans</td><td>“is the FM any good for our task”</td></tr></table>' +
        '<p class="tnote reveal" data-at="6"><b>Bedrock</b> = <b>use</b> an FM as a service. <b>SageMaker</b> = <b>build and host</b> your own. <b>JumpStart</b> in between: open-source FMs you host. <b>Amazon Q</b> sits on top: <b>Q Business</b> (company documents), <b>Q Developer</b> (code).</p>',
      states: 6,
    },
    html:
      '<p>Foundation models from several providers (Anthropic Claude, Meta Llama, Amazon Nova, Stability, Cohere &hellip;) behind <b>one serverless API</b>, billed per token. You never see a server. The features are the exam\u2019s favourite answer options:</p>' +
      '<table class="tt"><tr><th style="width:24%">Feature</th><th style="width:38%">What it does</th><th>The question says&hellip;</th></tr>' +
      '<tr class="reveal" data-at="1"><td><b>Playground &amp; inference parameters</b></td><td>try prompts; set temperature, top-p, top-k, max tokens, stop sequences per request</td><td>“more creative” &rarr; higher temperature &middot; “deterministic” &rarr; low temperature &middot; “cost” &rarr; fewer tokens</td></tr>' +
      '<tr class="reveal" data-at="2"><td><b>Knowledge Bases</b></td><td>managed <b>RAG</b>: your documents in S3 &rarr; chunk &rarr; embed (Titan) &rarr; vector store (<b>OpenSearch Serverless</b> by default) &rarr; retrieve &rarr; answer with citations</td><td>“answer from our documents, stay current, cite sources” &middot; “fully managed RAG”</td></tr>' +
      '<tr class="reveal" data-at="3"><td><b>Agents</b> (+ AgentCore)</td><td>the model plans multi-step tasks and calls your APIs / Lambda functions (action groups)</td><td>“look up the order, create the return, trigger the refund” &middot; “take actions”</td></tr>' +
      '<tr class="reveal" data-at="4"><td><b>Guardrails</b></td><td>filters on prompts <i>and</i> responses: denied topics, word lists, harmful content, <b>PII redaction</b></td><td>“never discuss politics” &middot; “mask confidential data in responses” &middot; “block competitor names”</td></tr>' +
      '<tr class="reveal" data-at="5"><td><b>Custom models</b></td><td><b>fine-tuning</b> (labeled prompt&ndash;response pairs) and <b>continued pre-training</b> (unlabeled domain text); runs on <b>Provisioned Throughput</b> (on-demand now also offered) &middot; <b>Custom Model Import</b> brings a model you trained elsewhere behind the Bedrock API</td><td>“our tone of voice from 2,000 tickets” &rarr; fine-tune &middot; “learn our industry\u2019s vocabulary from manuals” &rarr; continued pre-training</td></tr>' +
      '<tr class="reveal" data-at="6"><td><b>Model evaluation</b> &middot; <b>Prompt Management</b> &middot; <b>invocation logging</b> &middot; <b>watermark detection</b></td><td>compare models automatically (ROUGE, BLEU, toxicity) or with humans &middot; version and A/B-test prompts &middot; log every prompt and response to S3/CloudWatch &middot; detect Titan-generated images</td><td>“is the FM any good for our task” &middot; “audit the actual prompts” (not CloudTrail) &middot; “was this image AI-generated”</td></tr></table>' +
      '<p class="tnote reveal" data-at="7"><b>Bedrock vs SageMaker</b>, the one distinction that decides a dozen questions: Bedrock = <b>use</b> a foundation model as a service (GenAI, no infrastructure). SageMaker = <b>build and host</b> your own model (any ML, you own the instances). <b>JumpStart</b> sits between: open-source FMs you host on SageMaker. The Amazon <b>Q</b> family is built <i>on</i> Bedrock: <b>Q Business</b> (company documents), <b>Q Developer</b> (code), <b>Q in QuickSight</b> (dashboards from a sentence), <b>Q in Connect</b> (agent assist in the contact center).</p>',
    states: 7,
  });

  steps.push({
    t: 'teach', crumb: 'Chapter A · triggers', title: 'How a question <em>hands you the service</em>',
    wb: 'Ex A.1 stays open all day \u00b7 Ex A.2 right after this slide, 2 minutes',
    brief: {
      wb: 'fill “so the answer is” row by row \u00b7 Ex A.2 right after, 2 minutes',
      wbSec: 'A-triggers',
      html:
        '<p>Questions almost never say the service name. They describe a <b>job</b>, add a <b>constraint</b>, and expect you to translate. <b>The constraint is the tell.</b></p>' +
        '<table class="tt"><tr><th style="width:50%">The question says&hellip;</th><th>So the answer is</th></tr>' +
        '<tr class="reveal" data-at="1"><td>“no ML expertise” &middot; “least operational effort” &middot; one modality named</td><td>the <b>pre-built AI service</b>: Comprehend, Rekognition, Textract, Transcribe, Polly, Translate, Lex, Kendra, Personalize</td></tr>' +
        '<tr class="reveal" data-at="2"><td>“generate / summarize / chat” &middot; “foundation model” &middot; “pay per token”</td><td><b>Bedrock</b> + Guardrails, Knowledge Bases, Agents</td></tr>' +
        '<tr class="reveal" data-at="3"><td>“our own data” &middot; “custom model” &middot; “full control”</td><td><b>SageMaker</b> &mdash; <b>Canvas</b> if “no code”, <b>JumpStart</b> if “open-source we host”</td></tr>' +
        '<tr class="reveal" data-at="4"><td>“employees ask about company documents” &middot; “in the IDE”</td><td><b>Q Business</b> &middot; <b>Q Developer</b></td></tr>' +
        '<tr class="reveal" data-at="5"><td>“label” &middot; “human review” &middot; “bias / explain” &middot; “drift” &middot; “document the model”</td><td><b>Ground Truth</b> &middot; <b>A2I</b> &middot; <b>Clarify</b> &middot; <b>Model Monitor</b> &middot; <b>Model Cards</b></td></tr>' +
        '<tr class="reveal" data-at="6"><td>“who called the API” &middot; “PII in S3” &middot; “our keys” &middot; “compliance reports” &middot; “configuration”</td><td><b>CloudTrail</b> &middot; <b>Macie</b> &middot; <b>KMS</b> &middot; <b>Artifact</b> &middot; <b>Config</b></td></tr></table>',
      states: 6,
    },
    html:
      '<p>Exam questions almost never say the service name. They describe a <b>job</b>, add a <b>constraint</b>, and expect you to translate. The constraint is the tell &mdash; learn the phrases, and the service follows.</p>' +
      '<table class="tt"><tr><th style="width:38%">The question says&hellip;</th><th style="width:34%">It means</th><th>So the answer is</th></tr>' +
      '<tr class="reveal" data-at="1"><td>“no ML expertise” &middot; “least operational effort” &middot; “pre-trained” &middot; one modality named (text, image, speech, documents)</td><td>buy, don\u2019t build</td><td>the <b>pre-built AI service</b> for that modality: Comprehend, Rekognition, Textract, Transcribe, Polly, Translate, Lex, Kendra, Personalize. “Clinical / medical” &rarr; the <b>Medical</b> variant (Comprehend Medical, Transcribe Medical). “Unsafe images” &rarr; Rekognition <b>content moderation</b></td></tr>' +
      '<tr class="reveal" data-at="2"><td>“generate / summarize / chat” &middot; “foundation model” &middot; “pay per token” &middot; “serverless”</td><td>GenAI as a service</td><td><b>Bedrock</b> &mdash; plus Guardrails, Knowledge Bases, Agents for the add-ons</td></tr>' +
      '<tr class="reveal" data-at="3"><td>“our own data” &middot; “custom model” &middot; “full control” &middot; “data scientists”</td><td>build it yourself</td><td><b>SageMaker</b> &mdash; <b>Canvas</b> if “no code / business analysts”, <b>JumpStart</b> if “open-source model we host”</td></tr>' +
      '<tr class="reveal" data-at="4"><td>“employees ask questions about company documents” &middot; “respects existing permissions” &middot; “in the IDE”</td><td>a ready-made assistant</td><td><b>Q Business</b> &middot; <b>Q Developer</b> for code</td></tr>' +
      '<tr class="reveal" data-at="5"><td>“label the data” &middot; “human review of low-confidence predictions” &middot; “bias / explain” &middot; “drift” &middot; “document the model”</td><td>the lifecycle helpers</td><td><b>Ground Truth</b> &middot; <b>A2I</b> &middot; <b>Clarify</b> &middot; <b>Model Monitor</b> &middot; <b>Model Cards</b></td></tr>' +
      '<tr class="reveal" data-at="6"><td>“who called the API” &middot; “PII in S3” &middot; “encryption keys” &middot; “compliance reports” &middot; “resource configuration”</td><td>security &amp; governance plumbing</td><td><b>CloudTrail</b> &middot; <b>Macie</b> &middot; <b>KMS</b> &middot; <b>Artifact</b> &middot; <b>Config</b></td></tr></table>' +
      '<p class="tnote reveal" data-at="7">Every module ends with a <b>“Where this lives in AWS”</b> slide. That is where each service gets attached to an idea &mdash; and that attachment, not the service description, is what the exam tests. Depth on individual services: the services self-study deck and the Field Guide at the back of the workbook.</p>',
    states: 7,
  });
  steps.push({
    t: 'pause', module: 'Chapter A', mins: 2, title: 'Which <em>box?</em>',
    exs: [
      { no: 'Ex A.2', txt: 'Which box? — pre-built, Bedrock, or SageMaker' },
    ],
    note: EXT ? 'Ex A.1 stays open all day. The Chapter A exam check is in Part 2 of the workbook — tonight.' : 'Ex A.1 stays open all day. Then: quiz round — six real exam questions on what we just covered.',
  });
  steps.push({
    t: 'sol', crumb: 'Chapter A \u00b7 Ex A.2 \u00b7 solution', title: 'Which box? &mdash; <em>the filled-out sheet</em>', no: 'Ex A.2',
    legend: 'P pre-built AI service \u00b7 B Amazon Bedrock \u00b7 S Amazon SageMaker',
    rows: [
      ['Transcribe call-center recordings \u2014 the team has no ML experience', 'P', 'Transcribe'],
      ['Generate marketing copy from a product specification', 'B', 'generate = GenAI as a service'],
      ['Train a custom demand model in PyTorch on five years of your own sales data', 'S', 'custom model, own data, full control'],
      ['A chat assistant that answers from company documents, with citations', 'B', 'Knowledge Bases'],
      ['Flag unsafe images in user uploads with the least operational effort', 'P', 'Rekognition content moderation'],
      ['Host an open-source Llama model yourself and fine-tune it', 'S', 'JumpStart'],
    ],
  });
  // quiz round on Chapter A: one question per idea (JumpStart, Textract, Personalize, Canvas, A2I, Q Business)
  {
    const qs = [
      'A team wants to deploy a pretrained open',
      'An accounting team wants to pull totals,',
      'An online shop wants product recommendat',
      'A marketing analyst with no coding skill',
      'A data science team wants one managed se',
      'Employees want to ask questions across S',
    ].map(bankQ).filter(Boolean);
    qs.forEach((q, i) => steps.push({ t: 'eq', crumb: 'Chapter A · quiz round', q, i, n: qs.length }));
  }

  // --- the neighbourhoods, briefly: one overview slide per category, plus the key Bedrock / SageMaker cards ---
  const CORE = new Set(["Amazon Bedrock","Bedrock Guardrails","Bedrock Knowledge Bases","Bedrock Agents + AgentCore","Amazon Nova","Amazon Q Business","Amazon Q Developer","SageMaker","JumpStart","Canvas","Data Wrangler","Ground Truth","Clarify","Model Monitor","Inference options"]);
  // the lap of the map is extended-deck / self-study only; the 4-hour deck goes straight into Module 1
  steps.push({
    sess: 3, t: 'teach', crumb: 'Chapter A · the map', title: 'Every in-scope service, <em>by neighbourhood</em>',
    wb: 'Ex A.1 \u2014 one-liner per service as its chip appears',
    html:
      '<p>Before the modules: a quick lap of the map. One slide per neighbourhood with every service as a chip &mdash; say the one-liner out loud as each appears. The Bedrock and SageMaker chips open into a card with an exam question; the rest are one-liners here and full cards in the <b>services self-study deck</b>.</p>' +
      '<p class="tnote">Services you run every day (S3, Lambda, IAM, CloudWatch, CloudTrail, Config, VPC &hellip;) sit in the “also in the neighbourhood” rows &mdash; you know them; only their AI angle is listed.</p>',
    states: 0,
  });
  CATS.forEach((cat, ci) => {
    // remember step indices so the in-category subnav can jump around
    cat._ix = { intro: steps.length, svcs: [], also: null, speed: null };
    steps.push({ sess: 4, t: 'cat', cat, ci });
    // service cards live in the services self-study deck and the extended deck; the 4-hour deck covers the
    // core ones through the SageMaker / Bedrock tables and the modules' "where this lives in AWS" slides
    cat.full.forEach((s, i) => { cat._ix.svcs.push(steps.length); steps.push({ sess: 4, t: 'svc', cat, s, i, core: CORE.has(s.n) }); });
    if (cat.speed.length) { cat._ix.also = steps.length; steps.push({ sess: 4, t: 'also', cat }); }
    // speed round = recall quiz of the cards just shown, in a stable shuffled order
    const rnd = mulberry32(100 + ci);
    cat._recap = [...cat.full];
    for (let i = cat._recap.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cat._recap[i], cat._recap[j]] = [cat._recap[j], cat._recap[i]]; }
    cat._ix.speed = steps.length;
    steps.push({ sess: 4, t: 'speed', cat });
  });
  // --- Knowledge modules 1-7 + wrap-up live in modules.js (storyline + diagrams) ---
  window.buildModules({ steps, bankQ, D: window.DIAGRAMS });
  {
    const kept = SVC
      ? steps.filter((x) => x.t === 'title' || x.t === 'decide' || x.t === 'cloud' || (x.t === 'chapter' && x.no === 'A') || x.sess === 4 || x.t === 'cat' || x.t === 'svc' || x.t === 'also' || x.t === 'speed' || x.t === 'final')
      : EXT ? steps.filter((x) => true)
      : steps.filter((x) => x.sess !== 3 && x.sess !== 4);
    steps.splice(0, steps.length, ...kept);
  }
  // module-wide exam-check numbering (matches the Q boxes on the workbook strip)
  { const n = {}; steps.forEach((x) => { if (x.t === 'eq') { const m = (x.crumb.match(/Module (\d)/) || [])[1] || x.crumb; n[m] = (n[m] || 0) + 1; x.qi = n[m]; } }); }
  CATS.forEach((cat) => {
    cat._ix.intro = steps.findIndex((x) => x.t === 'cat' && x.cat === cat);
    cat._ix.svcs = steps.map((x, i) => (x.t === 'svc' && x.cat === cat ? i : -1)).filter((i) => i >= 0);
    cat._ix.also = steps.findIndex((x) => x.t === 'also' && x.cat === cat); if (cat._ix.also < 0) cat._ix.also = null;
    cat._ix.speed = steps.findIndex((x) => x.t === 'speed' && x.cat === cat);
  });

  // ---------------------------------------------------------------
  // Workbook references (page numbers come from workbook-map.js, generated from workbook.html)
  // ---------------------------------------------------------------
  function moduleOf(step) {
    const src = step.crumb || step.module || '';
    const m = src.match(/Module (\d)/) || src.match(/Chapter ([A-Z])/);
    return m ? m[1] : null;
  }
  function wbPage(step0) {
    const step = view(step0);
    if (step.t === 'teach') {
      const sec = step.wbSec || ((step.crumb || '').split('·').pop() || '').trim();
      const exm = (step.wb || '').match(/Ex [A-Z0-9]+\.\d+[a-z]?/);
      const mod = moduleOf(step);
      return WB.sec[sec] || (exm && WB.ex[exm[0]]) || (mod && WB.mod[mod] && WB.mod[mod].start) || null;
    }
    if (step.t === 'eq') { const m = moduleOf(step); return (m && ((WB.checkq && WB.checkq[m] && WB.checkq[m][step.qi]) || WB.check[m])) || null; }
    return null;
  }
  function wbBadge(step0) {
    const step = view(step0);
    const pg = wbPage(step);
    if (!pg && !step.wb) return '';
    return '<div class="wb"><span class="wb-pg">' + (pg ? 'Workbook p.\u202f' + pg : 'Workbook') + '</span>' +
      (step.wb ? '<span class="wb-do">' + step.wb + '</span>' : '') + '</div>';
  }

  // ---------------------------------------------------------------
  // Navigation state
  // ---------------------------------------------------------------
  let si = 0;
  let st = 0;

  // the cards woven into the 4-hour deck show one exam question each; the service / extended decks show all
  function svcQs(step) { const qs = step.s._qs || []; return step.solo ? qs.slice(0, 1) : qs; }

  function maxState(step) {
    switch (step.t) {
      case 'stats': return 2;
      case 'cloud': return 1;
      case 'svc': return 1 + 2 * svcQs(step).length;
      case 'also': return step.cat.speed.length;
      case 'speed': return step.cat.full.length;
      case 'teach': return view(step).states || 0;
      case 'eq': return 1;
      default: return 0;
    }
  }

  const stage = document.getElementById('stage');

  // one-liner for the speed-round recap: explicit short form, else the tagline's first sentence
  function shortOf(svc) {
    if (svc.s) return svc.s;
    const m = svc.t.match(/^.*?[.!?](?=\s|$)/);
    return m ? m[0] : svc.t;
  }

  // clickable strip of every service in the current category
  function subnavHTML(cat, currentIdx) {
    const ix = cat._ix;
    const chip = (idx, label, extra) =>
      '<span class="sn-chip' + (extra || '') + (currentIdx === idx ? ' cur' : '') + '" data-go="' + idx + '">' + esc(label) + '</span>';
    return '<div class="subnav" style="--hue:' + cat.hue + '">' +
      '<span class="sn-cat' + (currentIdx === ix.intro ? ' cur' : '') + '" data-go="' + ix.intro + '">' + esc(cat.name) + '</span>' +
      cat.full.map((s, i) => chip(ix.svcs[i], s.n)).join('') +
      (ix.also != null ? chip(ix.also, '+ also', ' sn-x') : '') +
      chip(ix.speed, '\u26A1 speed round', ' sn-x') +
      '</div>';
  }

  // ---------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------
  function render() {
    const step = steps[si];
    stage.innerHTML = '';
    const slide = document.createElement('div');
    slide.className = 'slide' + (EXT && (step.sess === 3 || step.sess === 4) ? ' ext-only' : '');
    stage.appendChild(slide);

    switch (step.t) {
      case 'title':
        slide.classList.add('center');
        slide.innerHTML =
          '<div class="kicker">AWS Certified AI Practitioner &middot; AIF-C01 &middot; Team Training' + (SVC ? ' &middot; services self-study' : EXT ? ' &middot; extended deck' : '') + '</div>' +
          (SVC ? '<h1>Every service,<br><em>one card at a time.</em></h1>' : EXT ? '<h1>Pass the AI Practitioner.<br><em>The extended deck.</em></h1>' : '<h1>Pass the AI Practitioner.<br><em>In four hours.</em></h1>') +
          '<div class="subline">' + (SVC ? 'Click through at your own pace: name &rarr; what it does &rarr; one or two real exam questions. Speed round at the end of each neighborhood.' : EXT ? 'Everything: the 4-hour session plus every service card and every exam check. <span class="ext-pill">Blue</span> marks what is only in this deck.' : 'Session sheets out &middot; pens ready &middot; phones on Do Not Disturb') + '</div>' +
          '<div class="subline" style="margin-top:22px;font-size:14px;opacity:.7">deck: ' +
            [['main', '4-hour session', '?'], ['svc', 'services self-study — every service, 1–2 questions each', '?svc=1'], ['ext', 'extended — everything', '?ext=1']].map((o) => {
              const cur = (SVC ? 'svc' : EXT ? 'ext' : 'main') === o[0];
              return cur ? '<b>' + o[1] + '</b>' : '<a href="' + o[2] + '#1" style="color:inherit">' + o[1] + '</a>'; }).join(' &nbsp;&middot;&nbsp; ') +
          '</div>';
        break;

      case 'stats':
        slide.classList.add('center');
        slide.innerHTML =
          '<div class="kicker">The exam in numbers</div>' +
          '<div class="stats">' +
            '<div class="stat"><b>65</b><span>questions</span></div>' +
            '<div class="stat"><b>90</b><span>minutes</span></div>' +
            '<div class="stat"><b>700</b><span>of 1000 to pass</span></div>' +
          '</div>' +
          '<div class="domains reveal" data-at="1">' +
            [['D1 · Fundamentals of AI & ML', 20, '#4a6a8a'],
             ['D2 · Fundamentals of GenAI', 24, '#7a7a3d'],
             ['D3 · Applications of FMs', 28, '#c75b12'],
             ['D4 · Responsible AI', 14, '#8a4a6a'],
             ['D5 · Security & Governance', 14, '#3d7a4a']]
            .map((d) => '<div class="dom"><span class="dn">' + d[0] + '</span><span class="bar"><i style="width:' + (d[1] * 2) + '%;background:' + d[2] + '"></i></span><span class="pc">' + d[1] + '%</span></div>').join('') +
          '</div>' +
          '<p class="subline reveal" data-at="2">More than half the exam is GenAI (D2 + D3 = 52%) &mdash; and that\u2019s exactly where we\u2019ll spend our time.</p>';
        break;

      case 'agenda':
        slide.classList.add('center');
        slide.innerHTML =
          '<div class="kicker">Today &middot; four hours</div>' +
          '<h1 style="font-size:40px">The <em>plan</em></h1>' +
          '<p class="subline" style="margin:-6px 0 14px">Seven modules, one story. ' + (EXT
            ? 'The workbook runs <b>alongside</b> the slides: every slide tells you the page and what to write. Short exercises as we go; the long ones are Part 2, for afterwards.'
            : 'The session sheets run <b>alongside</b> the slides: every slide tells you the page and what to write. Dashed box = fill while I talk. One <b>pause</b> per module where we stop and you work.') + '</p>' +
          '<div class="agenda">' +
            (EXT
            ? [['~8 min', '', 'Kickoff — the exam, the plan, the workbook'],
             ['~35 min', 'A', 'The service landscape — SageMaker and Bedrock in depth, then a lap of the map'],
             ['~22 min', '1', 'How machines learn'],
             ['~28 min', '2', 'The ML lifecycle'],
             ['', '', 'Break'],
             ['~25 min', '3', 'Judging models — metrics'],
             ['~26 min', '4', 'GenAI fundamentals'],
             ['~33 min', '5', 'Working with foundation models'],
             ['', '', 'Break'],
             ['~17 min', '6', 'Responsible AI'],
             ['~19 min', '7', 'Security & governance — the ML deltas only'],
             ['~5 min', '→', 'Wrap-up: your path to the exam']]
            : [['~6 min', '', 'Kickoff — the exam, the plan, the sheets'],
             ['~18 min', 'A', 'The service landscape — three boxes, SageMaker, Bedrock'],
             ['~20 min', '1', 'How machines learn'],
             ['~25 min', '2', 'The ML lifecycle'],
             ['', '', 'Break'],
             ['~22 min', '3', 'Judging models — metrics'],
             ['~25 min', '4', 'GenAI fundamentals'],
             ['~30 min', '5', 'Working with foundation models'],
             ['', '', 'Break'],
             ['~15 min', '6', 'Responsible AI'],
             ['~18 min', '7', 'Security & governance — the ML deltas only'],
             ['~5 min', '→', 'Wrap-up: your path to the exam']])
            .map((r) => r[0] === ''
              ? '<div class="ag break-row"><span class="t"></span><span class="n"></span><span class="w">— break —</span></div>'
              : '<div class="ag"><span class="t">' + r[0] + '</span><span class="n">' + r[1] + '</span><span class="w">' + r[2] + '</span></div>').join('') +
          '</div>';
        break;

      case 'chapter':
        slide.classList.add('chapter');
        slide.innerHTML =
          '<div class="ch-no em">' + step.no + '</div>' +
          '<h2>' + step.title + '</h2>' +
          '<div class="ch-goals"><b>In this part</b>' + step.goals +
            (WB.mod[step.no] ? '<div class="ch-wb">Workbook p.\u202f' + WB.mod[step.no].start + (WB.mod[step.no].end > WB.mod[step.no].start ? '\u2013' + WB.mod[step.no].end : '') + '</div>' : '') +
          '</div>';
        break;

      case 'cloud':
        renderCloud(slide);
        break;

      case 'cat': {
        slide.classList.add('cat-intro');
        const all = step.cat.full.concat(step.cat.speed);
        slide.innerHTML =
          subnavHTML(step.cat, si) +
          '<div class="cat-body">' +
          '<div class="cat-no" style="color:' + step.cat.hue + '">' + (step.ci + 1) + '</div>' +
          '<h2>' + esc(step.cat.name) + '</h2>' +
          '<div class="cat-chips">' + all.map((s, i) =>
            '<span class="chip2" style="border-color:' + step.cat.hue + ';color:' + step.cat.hue + ';animation-delay:' + (i * 45) + 'ms">' + esc(s.n) + '</span>'
          ).join('') + '</div>' +
          '</div>';
        break;
      }

      case 'svc': {
        const s = step.s;
        const qs = svcQs(step);
        slide.innerHTML =
          (step.solo ? '<div class="crumb">' + step.soloCrumb + '</div>' : subnavHTML(step.cat, si)) +
          '<h2 class="svc-name">' + esc(s.n) + '</h2>' +
          '<div class="prompt">What does this service do?</div>' +
          '<div class="reveal tagline" data-at="1">' + esc(s.t) + '</div>' +
          (s.note ? '<div class="reveal note' + (s.noteClass ? ' ' + s.noteClass : '') + '" data-at="1">' + s.note + '</div>' : '') +
          '<div class="qrow">' + qs.map((q, qi) =>
            '<div class="reveal qbox" data-at="' + (2 + 2 * qi) + '" data-qi="' + qi + '">' +
              '<div class="qhead">Exam-style question' + (qs.length > 1 ? ' ' + (qi + 1) + ' of ' + qs.length : '') + '</div>' +
              '<div class="qtext">' + esc(q.q) + '</div>' +
              q.options.map((o, k) =>
                '<div class="opt' + (k === q.correct ? ' correct' : '') + '"><span class="letter">' + 'ABCDEF'[k] + '</span><span>' + esc(o) + '</span></div>'
              ).join('') +
              '<div class="expl">' + esc(q.explanation) + '</div>' +
            '</div>').join('') + '</div>';
        break;
      }

      case 'also':
        slide.innerHTML =
          subnavHTML(step.cat, si) +
          '<div class="sp-title">Also in the <em>neighborhood</em></div>' +
          '<div class="sp-sub">No full card needed &mdash; one line each, mostly familiar from the SA exam</div>' +
          '<div class="sp-grid">' + step.cat.speed.map((s) =>
            '<div class="sp-row"><b>' + esc(s.n) + '</b><i class="reveal">' + esc(s.t) + '</i></div>'
          ).join('') + '</div>';
        break;

      case 'speed':
        slide.innerHTML =
          subnavHTML(step.cat, si) +
          '<div class="sp-title">Speed <em>round</em></div>' +
          '<div class="sp-sub">Did it stick? Name what each one does &mdash; five seconds, then I reveal</div>' +
          '<div class="sp-grid">' + step.cat._recap.map((s) =>
            '<div class="sp-row"><b>' + esc(s.n) + '</b><i class="reveal">' + esc(shortOf(s)) + '</i></div>'
          ).join('') + '</div>';
        break;

      case 'decide':
        slide.classList.add('center');
        slide.innerHTML =
          '<div class="kicker">Part A recap</div>' +
          '<h1>Three boxes to <em>choose from</em></h1>' +
          '<div class="decide">' +
            '<div class="card"><h5>Pre-built <em>AI Services</em></h5><p>One task, one API call. No models to train or host.</p>' +
              '<span class="when">"no ML expertise" &middot; "least operational effort"</span></div>' +
            '<div class="card"><h5>Amazon <em>Bedrock</em></h5><p>Serverless foundation models. RAG, agents, guardrails, fine-tuning.</p>' +
              '<span class="when">generative AI &middot; "pre-trained FM" &middot; pay per token</span></div>' +
            '<div class="card"><h5>Amazon <em>SageMaker</em></h5><p>Build, train, tune, and deploy your own models. Full control.</p>' +
              '<span class="when">custom models &middot; own training data &middot; ML teams</span></div>' +
          '</div>' +
          '<div class="subline">One-liners for every service: Field Guide, Part A, at the back of the workbook &middot; Next: how a question hands you the service</div>';
        break;

      case 'teach': {
        slide.classList.add('teach-slide');
        const step = view(steps[si]);
        let body;
        if (step.layout === 'grid') {
          // phased-in panels, each with its own caption; optional footer row
          body = (step.intro ? '<p class="grid-intro">' + step.intro + '</p>' : '') +
            '<div class="cellgrid cg-' + (step.cols || 2) + (step.side ? ' cg-side' : '') + (step.figRight ? ' fig-right' : '') + '">' +
            step.cells.map((c, i) =>
              '<div class="cell reveal" data-at="' + (i + 1) + '"' + (c.hue ? ' style="--hue:' + c.hue + '"' : '') + '>' +
                '<div class="cellfig">' + c.fig + '</div><div class="celltxt">' + c.html + '</div></div>').join('') +
            '</div>' +
            (step.foot
              ? '<div class="cellfoot reveal' + (step.foot.fig ? '' : ' nofig') + '" data-at="' + (step.cells.length + 1) + '">' +
                (step.foot.fig ? '<div class="footfig">' + step.foot.fig + '</div>' : '') + '<div>' + step.foot.html + '</div></div>'
              : '');
        } else if (step.fig) {
          body = '<div class="teach-grid' + (step.wide ? ' wide' : '') + '"><div class="tbody">' + step.html + '</div><div class="fig">' + step.fig + '</div></div>';
        } else {
          body = '<div class="tbody">' + step.html + '</div>';
        }
        if (wbBadge(step)) slide.classList.add('has-wb');
        if (step.cast && window.CAST) slide.classList.add('has-cast');
        slide.innerHTML =
          '<div class="crumb">' + step.crumb + '</div>' +
          wbBadge(step) +
          '<h2>' + step.title + '</h2>' + body +
          (step.cast && window.CAST ? '<div class="cast-corner">' + window.CAST.vignette(step.cast) + '</div>' : '');
        break;
      }

      case 'story': {
        slide.classList.add('story');
        const scene = step.cast && window.CAST ? window.CAST.scene(step.cast) : '';
        const text =
          '<div class="story-wrap">' +
            '<div class="scene">' + esc(step.scene) + ' &middot; Nordkap Outdoor</div>' +
            '<h2>' + step.title + '</h2>' +
            '<div class="story-body">' + step.html + '</div>' +
          '</div>';
        slide.innerHTML = scene
          ? '<div class="story-grid">' + text + '<div class="story-scene">' + scene + '</div></div>'
          : text;
        break;
      }

      case 'pause':
        slide.classList.add('pause');
        slide.innerHTML =
          '<div class="kicker">' + esc(step.module) + ' &middot; ~' + step.mins + ' min</div>' +
          '<h2>' + (step.title || 'Workbook <em>time</em>') + '</h2>' +
          '<div class="ex-list">' + step.exs.filter((e) => EXT || e.no === 'Recap' || e.no === 'Keep' || WB.ex[e.no]).map((e) => {
            // 4-hour deck: only the exercises that exist on the Session Sheets
            const mod = moduleOf(step);
            const pg = WB.ex[e.no] || (e.no === 'Recap' || e.no === 'Keep' ? (mod && WB.ex['Recap ' + mod]) : null);
            return '<div class="exl"><b>' + esc(e.no) + '</b><span>' + esc(e.txt) + '</span>' +
              (e.hint ? '<i>' + esc(e.hint) + '</i>' : '') + (pg ? '<em class="pg">p.\u202f' + pg + '</em>' : '') + '</div>';
          }).join('') + '</div>' +
          '<div class="p-note">' + (step.note || 'Everyone writes. Wrong guesses welcome.') + '</div>';
        break;

      case 'sol': {
        // the filled-out sheet of the pause exercise just before: scenario → answer → why
        slide.classList.add('teach-slide', 'sol-slide');
        const pg = WB.ex[step.no];
        slide.innerHTML =
          '<div class="crumb">' + step.crumb + '</div>' +
          (pg ? '<div class="wb"><span class="wb-pg">Workbook p.\u202f' + pg + '</span><span class="wb-do">tick or cross your answers</span></div>' : '') +
          '<h2>' + step.title + '</h2>' +
          '<div class="tbody">' + (step.legend ? '<p class="sol-legend">' + step.legend + '</p>' : '') +
          '<table class="tt sol"><tr><th style="width:6%">#</th><th>Scenario</th><th style="width:16%">Answer</th><th style="width:30%">Why</th></tr>' +
          step.rows.map((r, i) => '<tr><td class="n">' + (i + 1) + '</td><td>' + r[0] + '</td><td class="ans">' + r[1] + '</td><td class="why">' + r[2] + '</td></tr>').join('') +
          '</table></div>';
        if (pg) slide.classList.add('has-wb');
        break;
      }

      case 'eq': {
        const q = step.q;
        const corr = Array.isArray(q.correct) ? q.correct : [q.correct];
        slide.classList.add('eq-slide');
        slide.innerHTML =
          '<div class="crumb">' + step.crumb + ' &middot; Q' + step.qi + '</div>' +
          (wbPage(step) && step.sess !== 3 ? '<div class="wb"><span class="wb-pg">Workbook p.\u202f' + wbPage(step) + '</span><span class="wb-do">Q' + step.qi + ' in the exam-check strip — write your letter, then we reveal</span></div>' : '') +
          '<div class="qtext">' + esc(q.q) + (q.type === 'multi' ? ' <span class="multi-tag">Select ' + corr.length + '</span>' : '') + '</div>' +
          q.options.map((o, k) =>
            '<div class="opt' + (corr.includes(k) ? ' correct' : '') + '"><span class="letter">' + 'ABCDEF'[k] + '</span><span>' + esc(o) + '</span></div>'
          ).join('') +
          '<div class="expl">' + esc(q.explanation) + '</div>';
        break;
      }

      case 'final':
        slide.classList.add('center');
        slide.innerHTML =
          '<div class="kicker">That\u2019s the material &mdash; the rest is reps</div>' +
          '<h1>Go get <em>certified</em>.</h1>' +
          '<div class="subline">Questions &middot; war stories &middot; coffee</div>';
        break;
    }

    slide.querySelectorAll('.subnav [data-go]').forEach((el) => {
      el.addEventListener('click', (e) => { e.stopPropagation(); goTo(+el.dataset.go); });
    });

    // auto-fit: hidden reveals still take up layout space, so this measures the final state
    if (step.t === 'teach' || step.t === 'svc') {
      for (const c of ['dense', 'denser', 'densest']) {
        if (slide.scrollHeight <= slide.clientHeight) break;
        slide.classList.add(c);
      }
    }

    applyState(false);
  }

  // --- cloud layout -------------------------------------------------
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function renderCloud(slide) {
    slide.style.padding = '42px 0 0';
    slide.innerHTML =
      '<div class="cloud-head"><h2 id="cloudTitle"></h2><div class="sub" id="cloudSub"></div></div>' +
      '<div id="cloudWrap"></div>';
    const wrap = slide.querySelector('#cloudWrap');
    CATS.forEach((cat) => {
      cat.full.concat(cat.speed).forEach((s) => {
        const el = document.createElement('span');
        el.className = 'chip';
        el.textContent = s.n;
        el.style.setProperty('--hue', cat.hue);
        el.dataset.cat = cat.name;
        wrap.appendChild(el);
      });
    });
  }

  function layoutCloud(animate) {
    const wrap = document.getElementById('cloudWrap');
    if (!wrap) return;
    if (!animate) wrap.classList.add('no-anim');
    const chips = [...wrap.querySelectorAll('.chip')];
    const W = wrap.clientWidth, H = wrap.clientHeight;
    const title = document.getElementById('cloudTitle');
    const sub = document.getElementById('cloudSub');

    if (st === 0) {
      wrap.classList.remove('sorted');
      wrap.querySelectorAll('.cat-label').forEach((l) => l.remove());
      title.innerHTML = 'One exam, <em>' + chips.length + ' services</em>';
      sub.textContent = 'Looks worse than it is — press \u2192';
      const rnd = mulberry32(42);
      // shuffled row packing with jitter: scattered look, no overlap, no clipping
      const order = [...chips];
      for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
      const x0 = 24, x1 = W - 24, y0 = 104, y1 = H - 80;
      // pass 1: pack into rows using real chip widths
      const placements = [];
      let row = 0, x = x0 + rnd() * 40;
      order.forEach((el) => {
        const w = el.offsetWidth;
        if (x + w > x1) { row++; x = x0 + rnd() * 40; }
        placements.push({ el, x, row });
        x += w + 16 + rnd() * 26;
      });
      // pass 2: spread rows over the available height, add bounded jitter
      const rowCount = row + 1;
      const rh = (y1 - y0) / Math.max(rowCount - 1, 1);
      const jit = Math.min(rh * 0.35, 30);
      placements.forEach((p) => {
        p.el.style.left = p.x + 'px';
        p.el.style.top = (y0 + p.row * rh + (rnd() - 0.5) * jit) + 'px';
        p.el.style.transform = 'rotate(' + ((rnd() - 0.5) * 7) + 'deg)';
      });
    } else {
      wrap.classList.add('sorted');
      const words = { 6: 'Six', 7: 'Seven', 8: 'Eight' };
      title.innerHTML = (words[CATS.length] || CATS.length) + ' <em>neighborhoods</em>';
      sub.textContent = 'Same services, sorted — we visit each one';
      const cols = CATS.length > 6 ? 4 : 3;
      const rows = Math.ceil(CATS.length / cols);
      const pad = 26, top = 92;
      const bw = (W - pad * 2) / cols, bh = (H - top - 60) / rows;
      CATS.forEach((cat, ci) => {
        const bx = pad + (ci % cols) * bw, by = top + Math.floor(ci / cols) * bh;
        let label = wrap.querySelector('.cat-label[data-cat="' + cat.name + '"]');
        if (!label) {
          label = document.createElement('div');
          label.className = 'cat-label';
          label.dataset.cat = cat.name;
          label.textContent = cat.name;
          label.style.color = cat.hue;
          label.style.borderColor = cat.hue;
          wrap.appendChild(label);
        }
        label.style.left = (bx + 8) + 'px';
        label.style.top = (by + 2) + 'px';
        const catChips = chips.filter((el) => el.dataset.cat === cat.name);
        let x = bx + 8, y = by + 30;
        catChips.forEach((el) => {
          const w = el.offsetWidth;
          if (x + w > bx + bw - 12) { x = bx + 8; y += 27; }
          el.style.left = x + 'px';
          el.style.top = y + 'px';
          x += w + 7;
        });
      });
    }
    if (!animate) requestAnimationFrame(() => wrap.classList.remove('no-anim'));
  }

  // --- state application ---------------------------------------------
  function applyState(animate) {
    const step = steps[si];
    const slide = stage.firstChild;
    if (step.t === 'cloud') layoutCloud(animate);
    if (step.t === 'svc') {
      slide.classList.toggle('dim', st >= 1);
      slide.querySelectorAll('.qbox').forEach((qb) => qb.classList.toggle('answered', st >= 3 + 2 * (+qb.dataset.qi)));
    }
    if (step.t === 'eq') slide.classList.toggle('answered', st >= 1);
    if (step.t === 'speed' || step.t === 'also') {
      slide.querySelectorAll('.sp-row .reveal').forEach((el, i) => {
        el.classList.toggle('on', i < st);
      });
    }
    // generic data-at reveals (teach, stats, svc)
    slide.querySelectorAll('.reveal[data-at]').forEach((el) => {
      el.classList.toggle('on', st >= +el.dataset.at);
    });
    // state-specific elements: visible only while st is in the data-on list (blend in and out)
    slide.querySelectorAll('[data-on]').forEach((el) => {
      const set = el.dataset.on.split(',').map(Number);
      el.classList.toggle('on', set.includes(st));
    });
    document.getElementById('counter').textContent = (si + 1) + ' / ' + steps.length;
    document.getElementById('prog').style.width = (si / (steps.length - 1)) * 100 + '%';
  }

  // --- navigation ------------------------------------------------------
  function advance() {
    const step = steps[si];
    if (st < maxState(step)) { st++; applyState(true); }
    else if (si < steps.length - 1) { si++; st = steps[si].st0 || 0; render(); }
  }
  function back() {
    if (st > 0) { st--; applyState(true); }
    else if (si > 0) { si--; st = maxState(steps[si]); render(); }
  }

  // whole-slide jumps: skip reveal states entirely
  function nextSlide() { if (si < steps.length - 1) { si++; st = steps[si].st0 || 0; render(); } }
  function prevSlide() { if (si > 0) { si--; st = steps[si].st0 || 0; render(); } }
  function goTo(idx) { si = Math.max(0, Math.min(steps.length - 1, idx)); st = steps[si].st0 || 0; render(); }

  // --- jump menu -----------------------------------------------------
  const menu = document.getElementById('menu');
  const strip = (html) => html.replace(/<[^>]+>/g, '').replace(/&mdash;/g, '\u2014').replace(/&ndash;/g, '\u2013').replace(/&middot;/g, '\u00b7').replace(/&rarr;/g, '\u2192').replace(/&amp;/g, '&').replace(/&hellip;/g, '\u2026').replace(/&nbsp;/g, ' ');
  function buildMenu() {
    const list = document.getElementById('menuList');
    const items = [];
    steps.forEach((s, i) => {
      const prev = steps[i - 1];
      const ext = EXT && (s.sess === 3 || s.sess === 4);
      const before = items.length;
      if (s.t === 'title') items.push({ i, l: 0, no: '', txt: 'Kickoff' });
      else if (s.t === 'chapter') items.push({ i, l: 0, no: s.no, txt: strip(s.title) });
      else if (s.t === 'stats') items.push({ i, l: 1, tag: 'intro', txt: 'The exam in numbers' });
      else if (s.t === 'agenda') items.push({ i, l: 1, tag: 'intro', txt: 'The plan' });
      else if (s.t === 'cloud') items.push({ i, l: 1, tag: 'cloud', txt: 'All services → sorted' });
      else if (s.t === 'cat') items.push({ i, l: 1, tag: 'cat ' + (s.ci + 1), txt: s.cat.name });
      else if (s.t === 'also') items.push({ i, l: 1, tag: 'also', txt: s.cat.name + ' — also in the neighborhood' });
      else if (s.t === 'speed') items.push({ i, l: 1, tag: 'speed', txt: s.cat.name + ' — speed round' });
      else if (s.t === 'decide') items.push({ i, l: 1, tag: 'recap', txt: 'Three boxes to choose from' });
      else if (s.t === 'teach' && !s.menuSkip) items.push({ i, l: 1, tag: s.crumb.split('·').pop().trim(), txt: strip(s.title) });
      else if (s.t === 'svc' && s.solo) items.push({ i, l: 1, tag: 'card', txt: s.s.n });
      else if (s.t === 'sol') items.push({ i, l: 1, tag: 'solution', txt: s.no + ' — ' + strip(s.title) });
      else if (s.t === 'story') items.push({ i, l: 1, tag: 'story', txt: strip(s.title) });
      else if (s.t === 'pause') items.push({ i, l: 1, tag: 'pause', txt: s.title ? strip(s.title) : 'Workbook time' });
      else if (s.t === 'eq' && (!prev || prev.t !== 'eq')) items.push({ i, l: 1, tag: 'check', txt: 'Exam check (' + s.n + ' questions)' });
      else if (s.t === 'final') items.push({ i, l: 1, tag: 'end', txt: 'Go get certified' });
      if (items.length > before && ext) items[items.length - 1].ext = true;
    });
    window.__menuItems = items;
    list.innerHTML = items.map((m) =>
      '<div class="mi l' + m.l + (m.ext ? ' ext' : '') + '" data-i="' + m.i + '">' +
        (m.l === 0 ? '<span class="no">' + esc(m.no) + '</span>' : '<span class="tag">' + esc(m.tag) + '</span>') +
        '<span>' + esc(m.txt) + '</span>' + (m.ext ? '<span class="ext-pill">ext</span>' : '') + '<span class="pg">' + (m.i + 1) + '</span>' +
      '</div>'
    ).join('');
    const ft = document.getElementById('menuFilter');
    if (ft) { ft.style.display = EXT ? '' : 'none'; ft.onclick = (e) => { e.stopPropagation(); menu.classList.toggle('ext-only-filter'); ft.classList.toggle('on'); }; }
    list.querySelectorAll('.mi').forEach((el) => {
      el.addEventListener('click', (e) => { e.stopPropagation(); goTo(+el.dataset.i); closeMenu(); });
    });
  }
  function openMenu() {
    menu.querySelectorAll('.mi').forEach((el) => {
      // highlight the entry at or just before the current slide
      el.classList.toggle('current', false);
    });
    const entries = [...menu.querySelectorAll('.mi')];
    let cur = null;
    entries.forEach((el) => { if (+el.dataset.i <= si) cur = el; });
    if (cur) { cur.classList.add('current'); cur.scrollIntoView({ block: 'center' }); }
    menu.classList.add('open');
  }
  function closeMenu() { menu.classList.remove('open'); }
  function toggleMenu() { menu.classList.contains('open') ? closeMenu() : openMenu(); }

  // --- remember position in the URL hash (#42) so a refresh resumes ---
  function syncHash() { history.replaceState(null, '', '#' + (si + 1)); }
  const origRender = render;
  render = function () { origRender(); syncHash(); };
  // an external jump (address bar, link, `open file#N` into an already-open tab) changes the
  // hash without reloading — follow it
  window.addEventListener('hashchange', () => {
    const n = parseInt(location.hash.slice(1), 10);
    if (n >= 1 && n <= steps.length && n - 1 !== si) goTo(n - 1);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeMenu(); return; }
    if (e.key === 'm' || e.key === 'M') { e.preventDefault(); toggleMenu(); return; }
    if (menu.classList.contains('open')) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); advance(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') { e.preventDefault(); back(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); nextSlide(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); prevSlide(); }
    else if (e.key === 'Home') { goTo(0); }
  });
  document.body.addEventListener('click', (e) => {
    if (e.target.closest('a') || e.target.closest('#navbtns') || e.target.closest('#menu') || e.target.closest('.subnav')) return;
    if (menu.classList.contains('open')) { closeMenu(); return; }
    advance();
  });
  document.getElementById('nbBack').addEventListener('click', (e) => { e.stopPropagation(); back(); });
  document.getElementById('nbFwd').addEventListener('click', (e) => { e.stopPropagation(); advance(); });
  document.getElementById('menuBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleMenu(); });
  document.getElementById('menuClose').addEventListener('click', (e) => { e.stopPropagation(); closeMenu(); });
  window.addEventListener('resize', () => { if (steps[si].t === 'cloud') layoutCloud(false); });

  // scale the fixed 1440x810 canvas to fit the viewport
  // leave a 52px strip at the bottom for the controls so they never cover slide content
  function fitStage() {
    const band = 52;
    const s = Math.min(window.innerWidth / 1440, (window.innerHeight - band) / 810);
    stage.style.transform = 'translate(-50%, calc(-50% - ' + (band / 2) + 'px)) scale(' + s + ')';
  }
  window.addEventListener('resize', fitStage);
  fitStage();

  // fade the bottom controls after a few seconds without mouse movement
  let idleTimer;
  function wake() {
    document.body.classList.remove('idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => document.body.classList.add('idle'), 3000);
  }
  document.addEventListener('mousemove', wake);
  document.addEventListener('keydown', wake);
  wake();

  buildMenu();
  const fromHash = parseInt(location.hash.slice(1), 10);
  if (fromHash >= 1 && fromHash <= steps.length) { si = fromHash - 1; st = steps[si].st0 || 0; }
  // deep link by text: slides.html?go=embeddings  (matches slide title, service name, or category)
  const go = new URLSearchParams(location.search).get('go');
  if (go) {
    const needle = go.toLowerCase();
    const label = (s) => strip(s.title || '') + ' ' + (s.s ? s.s.n : '') + ' ' + (s.cat ? s.cat.name : '') + ' ' + (s.crumb || '') + ' ' + (s.scene || '');
    // an exact service-card name wins; otherwise the first slide whose label contains the text
    let idx = steps.findIndex((s) => s.t === 'svc' && s.s.n.toLowerCase() === needle);
    if (idx < 0) idx = steps.findIndex((s) => label(s).toLowerCase().includes(needle));
    if (idx >= 0) si = idx;
  }
  render();
  // tiny hook for scripted checks (audit of overflow / reveal states); not used by the deck itself
  window.__deck = { steps, goTo, show: (i, state) => { si = i; st = state == null ? maxState(steps[i]) : state; render(); applyState(false); }, maxState };
})();
