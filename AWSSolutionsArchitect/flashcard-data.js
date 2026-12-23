// Flashcard deck data for AWS Solutions Architect Associate (SAA-C03)
// Sections map to exam domains and service categories:
//   s1 = Compute
//   s2 = Storage
//   s3 = Networking & Content Delivery
//   s4 = Databases
//   s5 = Security, Identity & Compliance
//   s6 = High Availability & Resilience
//   s7 = Cost Optimization & Management
//   s8 = Application Integration & Serverless
//   s9 = Analytics & Monitoring

const allCards = [
  // =============================================
  // SECTION 9: Analytics & Monitoring
  // =============================================
  {name:"Amazon Athena", desc:"Serverless query to do quick ad-hoc analysis in S3 using SQL and no infrastructure. Takes CSV, JSON, Avro, Parquet, ORC. Parquet & ORC are cheaper because of column format.", section:"s9", group:"services"},
  {name:"AWS Data Exchange", desc:"\"App store\" to find and publish data as files, API-based, or Redshift tables.", section:"s9", group:"services"},
  {name:"Amazon Data Firehose", desc:"\"Delivery truck\" for close to (60 sec) real-time streaming data, to internal and third-party destinations. Fully managed. Can transform, compress, convert data. \"I need this data to get somewhere. Do it for me.\" One pipe — source to destination.", section:"s9", group:"services"},
  {name:"Amazon EMR", desc:"Elastic MapReduce: Distributed data processing at massive scale using clusters. Multiple instances working together. On EC2, EKS, or serverless. Does Spark, Hadoop, petabyte-scale ETL. Use Spot instances on task nodes to save money.", section:"s9", group:"services"},
  {name:"AWS Glue", desc:"Serverless ETL jobs, no clusters needed. Discovery, cataloguing, cleaning, transforming, loading somewhere else. Glue Data Catalog keeps track and tells other services where what data is. Crawler to auto-add.", section:"s9", group:"services"},
  {name:"Glue DataBrew", desc:"Tool for data cleaning, zero-code, pre-built cleaning transformations.", section:"s9", group:"services"},
  {name:"Glue Studio", desc:"Visual editor for building ETL jobs, like a flowchart instead of handwriting code. Source nodes, transform nodes, destination nodes.", section:"s9", group:"services"},
  {name:"Amazon Kinesis", desc:"Service family to collect, process, analyze real-time streaming data. Data Streams: 24h–365d hold on data, you process it and manage capacity (shards). Managed Service for Apache Flink (formerly Kinesis Data Analytics): run Flink/SQL in real-time (e.g., alert me if more than 100 errors in 10 secs). Firehose: the delivery truck.", section:"s9", group:"services"},
  {name:"AWS Lake Formation", desc:"Build, secure, manage data lake (centralized raw data storage) on S3. Centralized security/access settings for whole lake. Granular access options: column, row, or tag level. Sharable over multiple AWS accounts securely.", section:"s9", group:"services"},
  {name:"Amazon MSK", desc:"Open-source real-time streaming data (Apache Kafka), similar to Kinesis Data Streams. Serverless auto-scaling option. Uses topics (vs. shards in Kinesis).", section:"s9", group:"services"},
  {name:"Amazon OpenSearch Service", desc:"AWS version of Elasticsearch for search and analytics: full-text search, dashboards, log search, near real-time, vector search, serverless auto-scale option.", section:"s9", group:"services"},
  {name:"Amazon QuickSight", desc:"Serverless BI/visualization service (like Tableau/Power BI). SPICE: super-fast, parallel, in-memory calculation engine. Caches for fast rendering. Allows embedding dashboards into applications.", section:"s9", group:"services"},
  {name:"Amazon Redshift", desc:"Fully managed data warehouse. Complex analytics queries on large data. Stores by column. MPP: massively parallel processing with multiple nodes. Not for transactional or real-time workloads like RDS/DynamoDB. Serverless: auto-scale. Spectrum: query without loading the data. Occasional use: Athena is cheaper. Concurrency Scaling: auto-adds capacity for many concurrent users. COPY from S3: most efficient way to load data.", section:"s9", group:"services"},
  {name:"Amazon AppFlow", desc:"Securely transfer data between SaaS and AWS (no code). Scheduled, triggered, or on demand. Can transform on the way. Encrypted, supports PrivateLink (never over public internet).", section:"s8", group:"services"},
  {name:"AWS AppSync", desc:"Build GraphQL/real-time APIs. Connects front-end to multiple backends through single API endpoint. Real-time data sync to app and offline capable.", section:"s8", group:"services"},
  {name:"Amazon EventBridge", desc:"Serverless event bus: when X, trigger Y. Between AWS, SaaS, your own apps. Event-driven rule-based architecture. Scheduling possible. Stores/discovers schemas.", section:"s8", group:"services"},
  {name:"Amazon MQ", desc:"ActiveMQ/RabbitMQ migrations to AWS (message brokers), because SQS/SNS does not support industry-standard protocols like MQTT, AMQP, STOMP.", section:"s8", group:"services"},
  {name:"Amazon SNS", desc:"Simple Notification Service. Pub/Sub broadcasting. 1-to-many fan-out pattern. Immediate, with no persistence. If subscriber down, msg lost. Push-based (producer pushes).", section:"s8", group:"services"},
  {name:"Amazon SQS", desc:"Simple Queue Service. Message queue. Producer and consumer decoupled. Standard: best-effort, every msg at least once, duplicates possible. FIFO: exactly-once, limited to 300 msg/s (3000 with batching). Visibility timeout once consumer picks up message, if no delete reappears in queue. DLQ: dead letter queue for messages that fail repeatedly for investigation. Retention period (1 min–14 days, default 4 days). Consumers poll the queue, so it's pull-based. Long polling possible, cheaper vs short polling and less empty responses.", section:"s8", group:"services"},
  {name:"AWS Step Functions", desc:"Workflow orchestrator used to define state machine (sequence of steps) with built-in error handling, retries, branching logic. Can run on human approval, Lambda functions, ECS, Glue, SNS/SQS, API calls.", section:"s8", group:"services"},
  {name:"AWS Budgets", desc:"Set cost/usage thresholds with alerts when exceeding and the option to have budget actions (respond, stop instances, etc.) as well as provide forecasting.", section:"s7", group:"services"},
  {name:"AWS Cost and Usage Report", desc:"(CUR) Most granular billing data, raw data, line-item billing.", section:"s7", group:"services"},
  {name:"AWS Cost Explorer", desc:"Visual tool to view, understand, forecast cost data. Filtering options, suggests EC2 downsizing, reservation recommendations.", section:"s7", group:"services"},
  {name:"Savings Plans", desc:"Commit to consistent amount of usage for 1 or 3 years in $/h to get discounts (up to 72%). Compute plan: more flexible. EC2 Instance plan: locked to specific instance. Upfront payment options for more discounts. Newer, simpler version of Reserved Instances.", section:"s7", group:"services"},
  {name:"AWS Batch", desc:"Batch computing jobs at scale. Scales/schedules/manages queues/selects instance numbers/finishes on its own. On EC2 (and Spot) or Fargate.", section:"s1", group:"services"},
  {name:"Spot Instances", desc:"EC2 instance at reduced price when not in use. Can be taken back with 2 min notice for On-Demand. Good for jobs that can be interrupted.", section:"s1", group:"services"},
  {name:"AWS Fargate", desc:"Serverless container. No infrastructure management. Just say run this on this CPU/RAM. More expensive.", section:"s1", group:"services"},
  {name:"Amazon EC2", desc:"Virtual cloud computer. Pick size/OS. Security groups as firewall, if inbound allowed, outbound response auto-allowed. User Data is a script run on boot (for installations, config). Placement Groups: Cluster (close, low latency, HPC), Spread (high availability, different hardware), Partition (spread on different physical racks for large systems).", section:"s1", group:"services"},
  {name:"EC2 Auto Scaling", desc:"Autoscale on demand/traffic. For a group (ASG) define: min, desired, max. Scaling types: Target Tracking (avg at x%), Step Scaling (if x% add y), Scheduled, Predictive (ML-based). Replaces failed instances automatically with Health Checks.", section:"s1", group:"services"},
  {name:"AWS Elastic Beanstalk", desc:"Platform-as-a-Service (PaaS). Deploys code and handles provisioning EC2, load balancer, Auto Scaling, monitoring, deployments at no extra charge and you have full control (can SSH in, no black box).", section:"s1", group:"services"},
  {name:"AWS Outposts", desc:"Physical delivery of racks fully managed by AWS (customer only responsible for power, cooling, physical security, and network connectivity) for when data needs to remain on-prem or low latency to on-prem is required.", section:"s1", group:"services"},
  {name:"AWS Serverless Application Repository", desc:"App store for Lambda-based applications published by other companies/devs.", section:"s1", group:"services"},
  {name:"VMware Cloud on AWS", desc:"Run existing VMware workloads on AWS without modification/extend data center.", section:"s1", group:"services"},
  {name:"AWS Wavelength", desc:"5G-edge for low-latency to mobile users.", section:"s1", group:"services"},
  {name:"EC2 Dedicated Host", desc:"Physical server entirely for you. Full control over instance placement. Needed for: bring-your-own-license (BYOL) software that requires per-socket/per-core visibility, regulatory compliance.", section:"s1", group:"services"},
  {name:"EC2 Dedicated Instance", desc:"Runs on hardware not shared with other AWS accounts, but you don't control which physical server. Less control than Dedicated Host, still hardware isolation for compliance.", section:"s1", group:"services"},
  {name:"EC2 Instance Families", desc:"T: burstable, variable workloads (small web/dev). M: general purpose, balanced. C: compute-intensive (encoding, modeling). R: memory-intensive (caches, large DBs). X: extreme memory (SAP HANA). P/G: GPU (ML training, graphics). I/D: storage-optimized (warehousing, distributed FS).", section:"s1", group:"services"},
  {name:"Amazon ECR", desc:"Elastic Container Registry: private storage vault for Docker images. Image scanning checks for known vulnerabilities. Fully managed by AWS.", section:"s1", group:"services"},
  {name:"Amazon ECS", desc:"Elastic Container Service: container orchestration — which container to run where, how many, restart on crash, etc. AWS manages orchestration, you pick EC2 or Fargate. Less complex than EKS.", section:"s1", group:"services"},
  {name:"Amazon ECS Anywhere", desc:"Like ECS but on your own server for on-prem workloads. AWS orchestrates, you manage hardware.", section:"s1", group:"services"},
  {name:"Amazon EKS", desc:"Elastic Kubernetes Service: open-source ECS, run Kubernetes. Has huge ecosystem/add-ons/community and is portable to different clouds. More complex to learn. AWS manages control plane, you manage worker nodes (or Fargate).", section:"s1", group:"services"},
  {name:"Amazon EKS Anywhere", desc:"Run Kubernetes on your own on-prem hardware. You handle everything, AWS provides tooling.", section:"s1", group:"services"},
  {name:"Amazon EKS Distro", desc:"Download/run Kubernetes entirely on your own. AWS provides known-good bundle for download.", section:"s1", group:"services"},
  {name:"Amazon RDS", desc:"Managed relational database, supports 6 engines (MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, Aurora). You don't manage OS (can't SSH into server). Automated backups: daily snapshots + continuous transaction logs for every change made. Point-in-time recovery up to 5 minutes ago. Storage auto-scaling, encryption at rest (KMS) and in transit (SSL/TLS). Multi-AZ deployment (synchronous replica in another AZ, high availability). Offload read replica copies: 15 for MySQL/MariaDB/PostgreSQL/Aurora, 5 for Oracle/SQL Server.", section:"s4", group:"services"},
  {name:"Synchronous vs Asynchronous Replication", desc:"Synchronous: first backup, then write confirm (zero data loss). Asynchronous: immediate write confirm, then backup (faster writes, replica might be slightly behind).", section:"s4", group:"services"},
  {name:"Amazon Aurora", desc:"RDS engine, faster/more resilient/more scalable. Compatible with MySQL (5x faster) and PostgreSQL (3x faster). Auto-scales (up to 128 TB) and replicated 6 ways across 3 AZs automatically with up to 15 read replicas with ms replication lag (vs seconds for standard). Automatic failover of primary within ~30 secs and replicated across regions with <1 sec lag (Aurora Global Database). Backtrack ability (instant undo, MySQL-compatible only). Multi-Master for multiple write nodes. More expensive.", section:"s4", group:"services"},
  {name:"Aurora Serverless", desc:"Like Aurora, but also auto-scales compute (CPU/RAM).", section:"s4", group:"services"},
  {name:"Amazon DocumentDB", desc:"Compatible with MongoDB APIs, for JSON-like docs. Auto-scales, replicates across 3 AZs, automated backups.", section:"s4", group:"services"},
  {name:"Amazon DynamoDB", desc:"Auto-scaling serverless NoSQL database with low latency regardless of table size. On-Demand (unpredictable traffic) or Provisioned (steady traffic). DAX: in-memory cache. DynamoDB Streams capture real-time changes (to trigger, replicate, audit, etc.). TTL to auto-delete old items. Global Tables (write to any region).", section:"s4", group:"services"},
  {name:"Amazon ElastiCache", desc:"In-memory cache (in RAM). Engines: Redis (more features: persistence, pub/sub, clustering, multi-AZ replication) or Memcached (simpler, multi-threaded, no persistence). Sub-ms latency.", section:"s4", group:"services"},
  {name:"Amazon Keyspaces", desc:"Managed Apache Cassandra compatible database, serverless wide-column NoSQL.", section:"s4", group:"services"},
  {name:"Amazon Neptune", desc:"Graph database. Supports Gremlin/SPARQL. Multi-AZ, up to 15 read replicas. Highly connected data/relationships.", section:"s4", group:"services"},
  {name:"AWS X-Ray", desc:"Tracing and debugging distributed applications by showing full journey of a request as it travels through different microservices (like EC2, Lambda functions, API Gateways, ECS, Elastic Beanstalk, etc.). Does sampling only (not all requests) and shows latency to identify bottlenecks as well as what stage causes errors.", section:"s9", group:"services"},
  {name:"AWS Amplify", desc:"Building full-stack web/mobile apps. Front-end hosting and backend services (authentication via Cognito, storage, APIs, etc.).", section:"s8", group:"services"},
  {name:"Amazon API Gateway", desc:"Creating/managing REST/HTTP/WebSocket APIs. Creates API endpoints, routes requests to backend, handles: throttling, rate limiting, cache, authentication, authorization.", section:"s8", group:"services"},
  {name:"AWS Device Farm", desc:"Testing mobile/web apps on real physical devices. Automated and manual testing. Remotely interact.", section:"s8", group:"services"},
  {name:"Amazon Comprehend", desc:"NLP, analyze text, does not summarize, gives sentiments, entities, key phrases, language detection.", section:"s9", group:"services"},
  {name:"Amazon Kendra", desc:"Enterprise search for internal documents. Returns actual answers, not just links.", section:"s9", group:"services"},
  {name:"Amazon Lex", desc:"Build chatbots (like Alexa). Voice and text conversational interfaces.", section:"s9", group:"services"},
  {name:"Amazon Polly", desc:"Text-to-speech.", section:"s9", group:"services"},
  {name:"Amazon Rekognition", desc:"Image/video analysis. Objects, faces, text-in-image, content moderation.", section:"s9", group:"services"},
  {name:"Amazon SageMaker AI", desc:"Build, train, deploy custom ML models.", section:"s9", group:"services"},
  {name:"Amazon Textract", desc:"Extract text, tables, forms from documents. Understands structure (rows/columns, etc.).", section:"s9", group:"services"},
  {name:"Amazon Transcribe", desc:"Speech-to-text. Supports real-time/batch. Custom vocab for domain terms.", section:"s9", group:"services"},
  {name:"Amazon Translate", desc:"Text translation. Real-time/batch. Custom jargon.", section:"s9", group:"services"},
  {name:"Amazon Elastic Transcoder", desc:"Convert from one format/resolution to another. In/Out S3. DISCONTINUED Nov 13, 2025 — replaced by AWS Elemental MediaConvert. Still on exam scope list, so know: 'transcode media' → Elastic Transcoder/MediaConvert.", section:"s9", group:"services"},
  {name:"Amazon Kinesis Video Streams", desc:"Ingest, store, and process live video streams from cameras, drones, IoT, etc. Store/replay streams. Integrate with Rekognition for real-time analysis on live streams.", section:"s9", group:"services"},
  {name:"AWS Auto Scaling", desc:"Creates scaling plans over multiple services at once (umbrella version versus just EC2).", section:"s9", group:"services"},
  {name:"AWS CLI", desc:"Manage AWS services from terminal (vs console or SDK).", section:"s9", group:"services"},
  {name:"AWS CloudFormation", desc:"IaC (Infrastructure as Code). Write template (JSON/YAML) that describes resources. Repeatable deployment/rollback possible. Drift detection tells you if resources are changed manually outside template. Free service (pay for resources).", section:"s9", group:"services"},
  {name:"AWS CloudTrail", desc:"Logs API calls: who did what, when, from what IP. Enabled by default (90 days). To S3 for long storage.", section:"s9", group:"services"},
  {name:"Amazon CloudWatch", desc:"How is everything behaving? Metrics (CPU, network usage, request counts, etc.), Alarms, centralized log collection. Log search via Log Insights. Dashboards. (Open-source alternatives: Prometheus for metrics, Grafana for dashboards).", section:"s9", group:"services"},
  {name:"AWS Compute Optimizer", desc:"Analyze EC2, Auto Scaling, Lambda, and EBS usage and recommend right-sizing.", section:"s7", group:"services"},
  {name:"AWS Config", desc:"What configuration changed when? Config Rules define desired state and flag non-compliant. Remediation to auto-fix (e.g., encryption).", section:"s9", group:"services"},
  {name:"AWS Control Tower", desc:"Setup/govern multi-account environment. Creates Organization and adds guardrails with well-architected landing zone. Automated setup with pre-built guardrails, Account Factory for self-service, compliance dashboard. Use when starting fresh or need standardized governance. (vs Organizations alone: just grouping accounts, SCPs, consolidated billing — manual setup, full control).", section:"s9", group:"services"},
  {name:"AWS Health Dashboard", desc:"Shows health of AWS services and how they affect your resources. Public status page + personal dashboard, notifications.", section:"s9", group:"services"},
  {name:"AWS License Manager", desc:"Track, manage, control software licenses. Set limits + overuse alerts.", section:"s9", group:"services"},
  {name:"Amazon Managed Grafana", desc:"Open-source dashboards/visualization for operational metrics (like CloudWatch Dashboards but open-source). For teams already using Grafana.", section:"s9", group:"services"},
  {name:"Amazon Managed Service for Prometheus", desc:"Open-source metrics collection/storage for container workloads (like CloudWatch Metrics but open-source). For teams already using Prometheus with EKS/K8s.", section:"s9", group:"services"},
  {name:"AWS Management Console", desc:"Web UI used to interact with AWS (vs CLI or SDK).", section:"s9", group:"services"},
  {name:"AWS Organizations", desc:"Centrally manage multiple AWS accounts. Group into OUs (Organizational Units), apply SCPs (Service Control Policies) to restrict actions, consolidated billing. Standalone service — no Control Tower needed. Use when you already have accounts and want grouping + billing + SCPs with manual control.", section:"s9", group:"services"},
  {name:"AWS Service Catalog", desc:"IT admin creates a catalogue of approved products. Users can only deploy from these approved templates.", section:"s9", group:"services"},
  {name:"AWS Systems Manager", desc:"Manage EC2 instances/on-prem servers at scale (no SSH/no port 22 needed due to Session Manager's browser-based shell access). Patch Manager (automate OS patching). Parameter Store (store configuration/secrets, also with free tier available). Run Command (execute commands on many instances at once). Inventory (collect metadata about all your instances).", section:"s9", group:"services"},
  {name:"AWS Trusted Advisor", desc:"Real-time best practice checks (cost optimization, performance, security, fault tolerance, service limits): unused resources costing money, nearing limits, open security groups.", section:"s9", group:"services"},
  {name:"AWS Well-Architected Tool", desc:"Review workload against 6 pillars of Well-Architected Framework (Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability). Reviews architecture via questionnaire. Relies on your answers. No actual scan.", section:"s9", group:"services"},
  {name:"AWS Application Migration Service", desc:"Replicate on-prem servers as-is to EC2 (lift-and-shift). Re-host. Minimal changes. Keeps syncing till ready for cutover (traffic switch with minimal downtime, minutes). Supports physical servers, VMware, Hyper-V, Azure VMs, other cloud VMs.", section:"s9", group:"services"},
  {name:"AWS DataSync", desc:"Automated data transfer between on-prem storage and AWS (or AWS/AWS). Fast (up to 10x faster than open-source), scheduled, secure (encrypted, automated data integrity check).", section:"s9", group:"services"},
  {name:"AWS DMS", desc:"Database Migration Service: migrates databases (on-prem, AWS, between services). Homogeneous (same engine) and heterogeneous (different engines, requires AWS SCT Schema Conversion Tool). Continuous replication (Change Data Capture, CDC) and no downtime (source stays online) possible. Supports RDS, Aurora, Redshift, S3, DynamoDB and more.", section:"s9", group:"services"},
  {name:"AWS Snow Family", desc:"Physical devices AWS ships to you for offline data transfer. Snowball Edge: 80 TB storage / compute variant (allows edge computing in remote locations with no internet). NOTE: Snowcone (8–14 TB) discontinued Nov 2024, Snowmobile (100 PB truck) retired March 2024 — only Snowball Edge remains, but old exam questions may still reference them.", section:"s9", group:"services"},
  {name:"AWS Transfer Family", desc:"SFTP, FTPS, and FTP server — files land in S3 or EFS automatically. Supports existing clients/workflows.", section:"s9", group:"services"},
  {name:"Amazon VPC", desc:"(Virtual Private Cloud): isolated private network. Subnets (public/private). IGW (Internet Gateway) to connect to public internet. NAT Gateway lets private subnets reach internet (up/download) without being reachable from the internet. Route tables determine where network traffic goes. NACLs are stateless firewalls at the subnet level (allow/deny rules). VPC Peering connects two VPCs (not transitive). Endpoints access AWS services without going through the internet (Gateway Endpoint for S3/DynamoDB are free, Interface Endpoint/PrivateLink for everything else).", section:"s3", group:"services"},
  {name:"VPC Subnets", desc:"Subdivisions of a VPC, each in one AZ. Public subnet: has route to internet (via IGW). Private subnet: no direct internet access — databases, app servers go here.", section:"s3", group:"services"},
  {name:"Internet Gateway (IGW)", desc:"Door from your VPC to the public internet. Attach to VPC, add route in route table.", section:"s3", group:"services"},
  {name:"NAT Gateway", desc:"Lets private subnet instances reach the internet (for updates/downloads) WITHOUT being reachable FROM the internet. One-way out.", section:"s3", group:"services"},
  {name:"NACLs (Network ACLs)", desc:"Stateless firewall at the subnet level. Allow AND deny rules. Evaluated in number order. (vs Security Groups: stateful, instance level, allow only).", section:"s3", group:"services"},
  {name:"VPC Peering", desc:"Connect two VPCs directly (private traffic, no internet). Not transitive (A↔B and B↔C does NOT mean A↔C).", section:"s3", group:"services"},
  {name:"VPC Endpoints", desc:"Access AWS services privately without the internet. Gateway Endpoint: S3 and DynamoDB only, free. Interface Endpoint (PrivateLink): everything else, creates ENI in your subnet.", section:"s3", group:"services"},
  {name:"AWS Client VPN", desc:"Managed VPN for users to connect to a VPC.", section:"s3", group:"services"},
  {name:"Amazon CloudFront", desc:"Content Delivery Network (CDN). Caches content at 400+ edge locations around the world so closer to user. HTTPS by default. Signed URLs/Cookies to restrict paid/timed content. Origin Access Control (OAC) restricts S3 access to only through CDN. Lambda@Edge runs code at edge locations (redirects, A/B testing, auth at edge without reaching origin, image resizing based on device).", section:"s3", group:"services"},
  {name:"TCP", desc:"Reliable delivery. Makes sure every packet arrives, in order, resends anything lost. Used by: websites, APIs, databases, email.", section:"s3", group:"services"},
  {name:"UDP", desc:"Fast delivery, no guarantees. Packets may be lost but it's fast. Used by: video streaming, gaming, VoIP — speed over perfection.", section:"s3", group:"services"},
  {name:"HTTP/HTTPS", desc:"Protocol for web traffic. Client sends request (GET /page, POST /form), server sends response. HTTPS = HTTP + encryption (TLS). Stateless — each request is independent.", section:"s3", group:"services"},
  {name:"Elastic Load Balancing (ELB)", desc:"Distributes incoming traffic across multiple targets. ALB (Application, Layer 7, HTTPS): opens the envelope, reads content, smart routing by URL path/hostname. NLB (Network, Layer 4, TCP/UDP): only looks at envelope (IP+port), ultra-fast, static IP, millions of connections. GLB (Gateway, Layer 3): routes traffic through third-party security appliances/firewalls. Health Checks stop sending traffic to unhealthy targets.", section:"s3", group:"services"},
  {name:"ALB (Application Load Balancer)", desc:"Smart routing: path-based (/api → here, /web → there), host-based (api.example.com vs www.example.com). Sticky sessions: send user X to same server (e.g., items stored in shopping cart need to remain there). WAF (Web Application Firewall) — NLB can't because it doesn't look at content. Authentication: ALB checks before forwarding request (is user logged in?) so not every backend application needs to do this. WebSocket support.", section:"s3", group:"services"},
  {name:"NLB (Network Load Balancer)", desc:"Static IP: ALB's IP can change, NLB gives permanent so it can be whitelisted. Preserves source IP so backend can see client IP (logging, geoblocking, etc.) — ALB does not do this. Ultra-low latency. Millions of connections/sec. Supports TCP, UDP, TLS.", section:"s3", group:"services"},
  {name:"AWS Global Accelerator", desc:"Routes users to application via AWS network vs public internet (faster/more reliable). Network routing optimization (not a cache).", section:"s3", group:"services"},
  {name:"AWS PrivateLink", desc:"Connects VPCs privately without going over the internet.", section:"s3", group:"services"},
  {name:"Amazon Route 53", desc:"DNS service + health checks. Routing policies: Simple, Weighted, Latency-based, Failover (primary, secondary if fails), Geolocation (assign rules to direct traffic based on location), Geoproximity (automatic to nearest resource, bias lets you prefer certain servers), Multi-value (poor man's load balancing via DNS, picks one of the multiple IP addresses, up to 8, returned at random).", section:"s3", group:"services"},
  {name:"DNS Record Types", desc:"A: maps name → IPv4 address. AAAA: maps name → IPv6 address. CNAME: maps name → another DNS name (cannot be used at zone apex/naked domain like example.com). Alias (AWS-specific): like CNAME but works at zone apex, free for AWS targets, resolves faster. MX: mail server routing. TXT: text/verification records. NS: nameserver delegation. Exam shortcuts: point to ALB/CloudFront/S3 → Alias. Point to external DNS name → CNAME. Point to IP → A record. Zone apex → must be Alias (CNAME not allowed).", section:"s3", group:"services"},
  {name:"AWS Direct Connect", desc:"Private physical connection (cable) between on-prem and AWS. Takes weeks to set up. Not encrypted (add VPN). For consistent, low-latency private data transfer.", section:"s3", group:"services"},
  {name:"AWS Site-to-Site VPN", desc:"Encrypted tunnel over public internet between on-prem/AWS. Cheaper/quicker setup than Direct Connect but less consistent. Also used as backup for Direct Connect.", section:"s3", group:"services"},
  {name:"AWS Transit Gateway", desc:"Central hub connecting multiple VPCs, VPNs, or Direct Connect gateways. Lets all flow into one versus needing point-to-point between all. Route tables for control/security.", section:"s3", group:"services"},
  {name:"AWS Lambda", desc:"Mini serverless code. Event-driven: upload code, define trigger. Pay when run, auto-scales. Max 15 min, 10 GB memory. Stateless (no data stored between runs).", section:"s8", group:"services"},
  {name:"Lambda Resource Policy vs Execution Role", desc:"Two separate permission layers. Resource Policy (aka function policy): controls WHO/WHAT can invoke the function — e.g., allows API Gateway, S3, another account to call it. It's a resource-based policy attached to the function itself (inbound permissions). Execution Role: an IAM role the function ASSUMES when it runs — controls what the function can DO (outbound permissions) like read DynamoDB, write to S3, publish to SNS. Think: Resource Policy = 'who can push my button?' Execution Role = 'what can I do once I'm running?'", section:"s8", group:"services"},
  {name:"AWS Backup", desc:"Centralized automated backups. Vault Lock: WORM (Write Once Read Many) — can't be deleted.", section:"s2", group:"services"},
  {name:"Amazon EBS", desc:"(Elastic Block Store): persistent fixed-size storage attached to EC2 instance (like a hard drive) that survives stop/restarts. Moveable. Snapshots for point-in-time backups to S3. IOPS = how many read/write operations per second. gp3/gp2 (General Purpose SSD): balanced. io2/io1 (Provisioned IOPS SSD): highest performance, guaranteed IOPS, io2 can multi-attach to several instances. st1 (Throughput Optimized HDD): cheap, high throughput, good for sequential reads (needle moves sequentially). sc1 (Cold HDD): cheapest for infrequently accessed data.", section:"s2", group:"services"},
  {name:"Amazon EFS", desc:"(Elastic File System): shared file storage, multiple read sources at once. Auto shrinks/grows. Uses NFS protocol (file system, Linux only). Standard or Infrequent Access (cheaper). Lifecycle policies: auto-move files to IA after X days. Performance modes (General or Max I/O), throughput modes (Bursting, Provisioned, Elastic).", section:"s2", group:"services"},
  {name:"Amazon FSx", desc:"High-performance file system. 4 types: Windows (SMB, Active Directory), Lustre (high performance, compute-heavy, HPC), NetApp ONTAP (multi-protocol), OpenZFS (high-performance Linux).", section:"s2", group:"services"},
  {name:"S3 Glacier", desc:"Glacier: Instant Retrieval (ms, once per quarter), Flexible (minutes expedited to hours), Deep Archive (12–48h, cheapest, almost never accessed).", section:"s2", group:"services"},
  {name:"AWS Storage Gateway", desc:"Hybrid storage bridge between on-prem/AWS. Makes AWS storage appear as local (S3 File Gateway, Volume Gateway, Tape Gateway). Runs as a VM with a local cache.", section:"s2", group:"services"},
  {name:"EC2 Instance Store", desc:"Ephemeral (temp) storage attached to physical server. Extremely fast SSD but data lost when stop/terminate/fail (survives reboot). Can't be detached/fixed size.", section:"s2", group:"services"},
  {name:"Amazon S3", desc:"Up to 5 TB per object (file) stored in buckets, each with key (path), value (data), and metadata. 11 9s in durability (practically never lost). Lifecycle policies: 30 days into IA, 90 days into Glacier. Select/Glacier Select allows you to query inside objects and retrieves only the needed data. Object Lock for WORM. CRR (Cross-Region Replication, for DR), SRR (Same-Region Replication, for logging, compliance).", section:"s2", group:"services"},
  {name:"S3 Storage Classes", desc:"Standard: $0.023/GB, no retrieval fee, frequent access. Intelligent-Tiering: auto-tiers, no retrieval fee, unknown patterns. Standard-IA: $0.0125/GB + $0.01 retrieval, ~once/month, 30-day min. One Zone-IA: $0.01/GB + $0.01 retrieval, re-creatable data, single AZ, 30-day min. Glacier Instant: $0.004/GB + $0.03 retrieval, ms access, ~once/quarter, 90-day min. Glacier Flexible: $0.0036/GB + $0.01 retrieval, 3-5 hrs, 1-2x/year, 90-day min. Deep Archive: $0.00099/GB + $0.02 retrieval, 12-48 hrs, almost never, 180-day min. Rule: access <1x/month → IA. Don't know → Intelligent-Tiering. Min duration = you pay for that period even if you delete earlier.", section:"s2", group:"services"},

  // =============================================
  // SECTION 1: Compute
  // =============================================
  // TODO: Add cards as you study. Format:
  //

  // =============================================
  // SECTION 2: Storage
  // =============================================
  //

  // =============================================
  // SECTION 3: Networking & Content Delivery
  // =============================================
  //

  // =============================================
  // SECTION 4: Databases
  // =============================================
  //

  // =============================================
  // SECTION 5: Security, Identity & Compliance
  // =============================================
  //

  // =============================================
  // SECTION 6: High Availability & Resilience
  // =============================================
  //

  // =============================================
  // SECTION 7: Cost Optimization & Management
  // =============================================
  //

  // =============================================
  // SECTION 8: Application Integration & Serverless
  // =============================================
  //

  // =============================================
  // SECTION 9: Analytics & Monitoring
  // =============================================
  //

  // =============================================
  // SECTION 5: Security, Identity & Compliance
  // =============================================
  {name:"IAM", desc:"(Identity and Access Management): who can do what where. Users or Groups get permissions. Root user has full access. Roles are temporary permissions assumed by users, services, or applications. Policies (JSON doc) defining permissions: Identity-based (this user CAN do X) or Resource-based (this bucket ALLOWS user Y).", section:"s5", group:"services"},
  {name:"IAM Identity Center", desc:"(SSO). Central place to manage access across all accounts in org. Integrates with external identity providers.", section:"s5", group:"services"},
  {name:"Amazon Cognito", desc:"Add end-user sign-up/sign-in/access control to apps. Identity Pools give users temp AWS access (e.g., upload to S3). Supports social login.", section:"s5", group:"services"},
  {name:"AWS Directory Service", desc:"Managed Microsoft Active Directory. Employees log in with company credentials. EC2 joins domain. AD Connector used when just proxy wanted, no data in AWS.", section:"s5", group:"services"},
  {name:"AWS KMS", desc:"(Key Management Service): create, store, rotate, control access to encryption keys.", section:"s5", group:"services"},
  {name:"AWS CloudHSM", desc:"(Hardware Security Module): physical device to generate/store keys. You have full control (AWS has no access). FIPS 140-2 Level 3.", section:"s5", group:"services"},
  {name:"AWS Certificate Manager", desc:"Provision, manage, deploy SSL/TLS certificates (free, public certificates). Auto-renews. Can import your own.", section:"s5", group:"services"},
  {name:"AWS Secrets Manager", desc:"Store, rotate, manage secrets (encrypted with KMS). Parameter Store is cheaper but no auto-rotate option.", section:"s5", group:"services"},
  {name:"Amazon GuardDuty", desc:"ML threat detection: unusual activities, compromised instances, crypto mining, etc. Produces findings (alerts) with severity levels.", section:"s5", group:"services"},
  {name:"Amazon Inspector", desc:"Vulnerability scanning for EC2, ECR, Lambda. Scans for CVEs, unintended network exposure. Continuous scanning, produces findings and remediation guidance.", section:"s5", group:"services"},
  {name:"Amazon Detective", desc:"Investigate security findings (like after GuardDuty alerts). Dig deeper into timelines, visualize relationships, etc.", section:"s5", group:"services"},
  {name:"AWS Security Hub", desc:"Aggregates security findings from GuardDuty, Inspector, Macie, Firewall Manager, 3rd party. Central dashboard.", section:"s5", group:"services"},
  {name:"Amazon Macie", desc:"Uses ML to find, classify, and protect sensitive data (PII: credit card numbers, SSNs, passport numbers, etc.) in S3 data and alerts you when publicly accessible/unencrypted.", section:"s5", group:"services"},
  {name:"AWS WAF", desc:"(Web Application Firewall): protects web apps from common exploits: SQL injection, XSS, bot attacks. Attaches to: ALB, CloudFront, API Gateway. Rules: block/allow based on IP, country, rate limiting, patterns. Managed rule books by AWS and third parties prebuilt available.", section:"s5", group:"services"},
  {name:"AWS Shield", desc:"DDoS Protection. Standard: always on, free. Advanced: $3k/month — enhanced protection, response team, and cost protection in case of attack.", section:"s5", group:"services"},
  {name:"AWS Network Firewall", desc:"Firewall for VPC. Inspect in/out traffic. More than just Security Groups/NACLs. Deep packet inspection, domain filtering, IDS/IPS (intrusion detection and prevention).", section:"s5", group:"services"},
  {name:"AWS Firewall Manager", desc:"Centrally manage firewall rules across multiple accounts. Apply WAF rules, Shield protections, Security Groups, etc. all from one place.", section:"s5", group:"services"},
  {name:"AWS Artifact", desc:"Download AWS compliance reports and agreements (SOC, PCI, ISO, etc.). General portal for any AWS customer — hand reports to your auditors.", section:"s5", group:"services"},
  {name:"AWS Audit Manager", desc:"Continuously collect evidence to help you audit AWS usage against compliance frameworks.", section:"s5", group:"services"},
  {name:"AWS RAM", desc:"(Resource Access Manager): share resources across accounts without creating duplicates.", section:"s5", group:"services"},

  // =============================================
  // CONCEPTS
  // =============================================
  {name:"Region vs AZ vs Edge Location", desc:"Region: physical geographic area (eu-central-1), each with completely independent power and infrastructure. Choice depends on data residency laws, latency to users, availability, and price. Availability Zone: each region has a few (usually 3-6), far enough spread that disaster would usually only take out one, but close enough for synchronous replication via high-speed private fiber (single-digit ms). Edge Location: small AWS sites all over the globe for caching/delivery only to get content close to users.", section:"concepts", group:"concepts"},
  {name:"RPO vs RTO", desc:"RPO (Recovery Point Objective): how much data can you afford to lose? RTO (Recovery Time Objective): how much downtime can you afford?", section:"concepts", group:"concepts"},
  {name:"Disaster Recovery Strategies", desc:"Backup & Restore: back up and provision from scratch. RTO/RPO hours but low cost ($). Pilot Light: core minimal always running, on disaster scale up around it. 10s of minutes, $$. Warm Standby: scaled-down but fully functional copy. Minutes, $$$. Multi-Site Active-Active: full production running in multiple regions simultaneously. On disaster, nothing to do — other region already serving. Near zero, $$$$.", section:"concepts", group:"concepts"},
];