// SAA-C03 kickoff deck — part 8: Resilience & DR, part 9: Operations, cost & migration
(function () {
  'use strict';
  const D = window.DECK, V = window.V, C = V.C, bankQ = window.bankQ, eqSay = window.eqSay, inlineQ = window.inlineQ;
  const R = 'Chapter 8 · Resilience & DR';

  D.push({ t: 'chapter', no: '8', title: 'Resilience &amp; DR &mdash; <em>what happens when it breaks</em>',
    goals: 'HA vs fault tolerance, RTO vs RPO, the four DR strategies by cost and speed, and the building blocks per layer.',
    fig: V.mindmap({ w: 620, h: 520, r: 150, cr: 54, start: null, center: 'Resilience', branches: [
      { label: 'Vocabulary', hue: C.BLUE, icon: 'file' }, { label: 'DR strategies', hue: C.ACC, icon: 'clock' }, { label: 'Multi-AZ blocks', hue: C.GREEN, icon: 'shield' }, { label: 'Multi-Region blocks', hue: C.PLUM, icon: 'globe' }] }),
    say: 'Chapter eight, resilience and disaster recovery, domain two at twenty-six percent. Two vocabularies: availability terms, high availability versus fault tolerance and RTO versus RPO, and the four disaster recovery strategies ordered by cost and speed. Then the building blocks you combine to hit a target.' });

  D.push({ t: 'visual', crumb: R + ' · Vocabulary', title: 'HA, fault tolerance, <em>RTO, RPO</em>', side: true,
    fig: V.svg(760, 330, [
      `<path d="M40 200 L720 200" stroke="${C.INK}" stroke-width="2" marker-end="url(#ar)"/>` + V.m(720, 222, 'time', 10, C.MUTED, 'text-anchor="end"'),
      V.rev(1, [[120, 'backup'], [200, 'backup'], [280, 'backup']].map(([x, l]) => `<rect x="${x - 10}" y="170" width="20" height="30" rx="3" fill="${C.BLUE}"/>` + V.m(x, 160, l, 8, C.BLUE, 'text-anchor="middle"')).join('')),
      V.rev(2, `<path class="a-draw" style="--len:100" d="M360 120 L360 200" stroke="${C.ACC}" stroke-width="3"/>` + V.icon('bolt', 348, 90, 26, C.ACC) + V.s(360, 80, 'disaster', 14, C.ACC, 'text-anchor="middle" font-weight="600"')),
      V.rev(3, `<path d="M280 250 L360 250" stroke="${C.BLUE}" stroke-width="2.5" marker-start="url(#ar)" marker-end="url(#ar)"/>` + V.s(320, 275, 'RPO', 18, C.BLUE, 'text-anchor="middle" font-weight="600"') + V.t(320, 295, 'data you may lose', 11.5, '#4a453b', 'text-anchor="middle"')),
      V.rev(4, `<path class="a-draw" style="--len:200" d="M360 200 L560 200" stroke="${C.GREEN}" stroke-width="6" stroke-dasharray="6 6"/><rect x="560" y="170" width="20" height="30" rx="3" fill="${C.GREEN}"/>` + V.m(570, 160, 'back up', 8, C.GREEN, 'text-anchor="middle"') +
        `<path d="M360 250 L560 250" stroke="${C.GREEN}" stroke-width="2.5" marker-start="url(#ar)" marker-end="url(#ar)"/>` + V.s(460, 275, 'RTO', 18, C.GREEN, 'text-anchor="middle" font-weight="600"') + V.t(460, 295, 'time you may be down', 11.5, '#4a453b', 'text-anchor="middle"'))].join('')),
    points: [
      { at: 1, txt: '<b>High availability</b>: keeps running through component failure, possibly with a <i>brief</i> interruption. Multi-AZ everything.' },
      { at: 1, txt: '<b>Fault tolerance</b>: <i>no</i> interruption at all. Active-active, no single primary: DynamoDB, S3, N+1 capacity.' },
      { at: 3, txt: '<b>RPO</b> small &rarr; continuous replication (Aurora Global, Global Tables, S3 CRR). Big &rarr; nightly snapshots.' },
      { at: 4, txt: '<b>RTO</b> small &rarr; warm standby or multi-site. Big &rarr; backup and restore.' }],
    take: 'RTO/RPO numbers &rarr; a DR tier question. "Tolerate loss of an AZ" &rarr; Multi-AZ. "Loss of a Region" &rarr; multi-Region. Match the blast radius.',
    say: 'Vocabulary first. High availability means the system keeps running through a component failure, possibly with a brief interruption; that is Multi-AZ everything. Fault tolerance means no interruption at all: active-active with no single primary. Now picture a timeline with regular backups and then a disaster. The recovery point objective, RPO, is the gap between the last good copy and the disaster: how much data you may lose. The recovery time objective, RTO, is how long until you are back up. A small RPO needs continuous replication; a small RTO needs standby infrastructure. When a question gives RTO and RPO numbers, it is a DR tier question. Tolerate the loss of a zone means Multi-AZ; tolerate the loss of a region means multi-region.' });

  D.push({ t: 'visual', crumb: R + ' · DR strategies', title: 'Four DR strategies, <em>cheapest to fastest</em>',
    fig: V.ladder({ w: 1290, h: 420, xLabel: 'lowest cost · hours of RTO', xRight: 'highest cost · near-zero RTO', yLabel: 'cost in the DR Region', steps: [
      { label: 'Backup & Restore', sub: 'nothing runs; AWS Backup, snapshots, CRR, rebuild with CloudFormation', icon: 'tape', hue: C.MUTED },
      { label: 'Pilot Light', sub: 'data layer live and replicating; app servers stopped or minimal', icon: 'bolt', hue: C.GOLD },
      { label: 'Warm Standby', sub: 'scaled-down but fully functional copy; serves traffic, then scales up', icon: 'server', hue: C.ACC },
      { label: 'Multi-site Active/Active', sub: 'full capacity in both Regions; Route 53 latency / weighted', icon: 'globe', hue: C.GREEN }] }),
    points: [
      { at: 2, txt: '<b>Pilot light</b> = data on, app off.' },
      { at: 3, txt: '<b>Warm standby</b> = everything on, just small. "Must handle traffic immediately, then scale."' },
      { at: 4, txt: '<b>Elastic Disaster Recovery (DRS)</b>: block-level replication of servers into a staging area, launch in minutes. The managed lift-and-shift DR.' }],
    say: 'Four disaster recovery strategies from cheapest to fastest. Backup and restore: nothing runs in the DR region, only backups; RTO in hours. Pilot light: the data layer is live and replicating, but the application servers are stopped or minimal; RTO in tens of minutes. Warm standby: a scaled-down but fully functional copy is already serving, then scales up; RTO in minutes. Multi-site active-active: full capacity in both regions with Route 53 splitting traffic; near-zero RTO and the highest cost. The pair the exam loves is pilot light versus warm standby: pilot light is data on and app off, warm standby is everything on, just small. Elastic Disaster Recovery is the managed service that replicates servers block by block and launches them in minutes.' });

  D.push({ t: 'visual', crumb: R + ' · Building blocks', title: 'Resilience building blocks <em>by layer</em>',
    fig: V.faceoff({ w: 1290, rowH: 48, labels: ['DNS / entry', 'compute', 'relational data', 'NoSQL', 'objects & files', 'backups'], cols: [
      { title: 'Within a Region · multi-AZ', icon: 'shield', hue: C.GREEN, items: ['ALB (always multi-AZ) · NLB one IP per AZ', 'ASG across ≥ 2 AZs, ELB health checks, stateless instances', 'RDS Multi-AZ (sync standby) or Multi-AZ DB cluster · Aurora 6 copies / 3 AZs', 'DynamoDB is multi-AZ by design; PITR for mistakes', 'S3 multi-AZ (except One Zone) · EFS Regional · EBS single-AZ → snapshots', 'AWS Backup: central policies, vaults, Vault Lock (WORM)'] },
      { title: 'Across Regions', icon: 'globe', hue: C.PLUM, items: ['Route 53 failover / latency with health checks · Global Accelerator', 'ASG per Region, AMIs copied, CloudFormation StackSets', 'RDS cross-Region read replica (promote) · Aurora Global Database (< 1 s RPO, < 1 min RTO)', 'Global Tables (multi-active)', 'S3 Cross-Region Replication + versioning · EFS replication · snapshot copy', 'AWS Backup cross-Region and cross-account copy'] }] }),
    say: 'The building blocks by layer, within a region and across regions. Entry: the ALB is always multi-zone; across regions, Route 53 failover or latency routing with health checks, or Global Accelerator. Compute: an Auto Scaling group across at least two zones with ELB health checks; across regions, a group per region with copied AMIs and CloudFormation StackSets. Relational data: RDS Multi-AZ or Aurora within a region; a cross-region read replica or Aurora Global Database across regions. DynamoDB is multi-zone by design and Global Tables make it multi-region. S3 is multi-zone except One Zone, and Cross-Region Replication takes it further; EBS is single-zone, so snapshots. AWS Backup centralizes policies with vaults and Vault Lock, and copies across regions and accounts.' });

  D.push({ t: 'eq', crumb: R, q: bankQ(/A public website behind an Application L/), say: eqSay() });
  D.push({ t: 'eq', crumb: R, q: bankQ(/Several Linux EC2 instances in different/), say: eqSay() });

  // ---------------------------------------------------------------------------
  const O = 'Chapter 9 · Operations, cost & migration';
  D.push({ t: 'chapter', no: '9', title: 'Operations, cost &amp; migration &mdash; <em>the supporting cast</em>',
    goals: 'The observability quartet, Systems Manager and IaC, the cost tools that all sound the same, and the migration toolbox with its 7 Rs.',
    fig: V.mindmap({ w: 620, h: 520, r: 150, cr: 54, start: null, center: 'Operations', branches: [
      { label: 'Observability', hue: C.BLUE, icon: 'eye' }, { label: 'Management', hue: C.GREEN, icon: 'gear' }, { label: 'Cost tools', hue: C.GOLD, icon: 'coin' }, { label: 'Migration', hue: C.PLUM, icon: 'truck' }] }),
    say: 'Chapter nine, operations, cost and migration. These are the services that show up as the one correct option among distractors: the observability quartet, Systems Manager, infrastructure as code, the cost tools that all sound alike, and the migration toolbox with its seven Rs.' });

  D.push({ t: 'visual', crumb: O + ' · Observability', title: 'CloudWatch · CloudTrail · Config · X-Ray', side: true,
    fig: V.cards({ w: 760, cols: 2, items: [
      { title: 'CloudWatch', sub: 'HOW is it performing? Metrics (no memory / disk by default → agent), Logs + Insights, Alarms → SNS / ASG / EC2 recover, dashboards. Detailed monitoring = 1 min.', icon: 'chart', hue: C.ACC, tag: 'how' },
      { title: 'CloudTrail', sub: 'WHO did what? Every API call. Trail to S3 for retention, data events (S3 object-level) cost extra, Insights, log file validation, organization trail.', icon: 'file', hue: C.BLUE, tag: 'who' },
      { title: 'Config', sub: 'WHAT changed, is it compliant? Resource timeline, rules, remediation via SSM Automation, conformance packs, aggregator.', icon: 'check', hue: C.GREEN, tag: 'what' },
      { title: 'X-Ray', sub: 'WHERE is the latency? Distributed tracing across Lambda, API Gateway, ECS, EC2; service map. "Identify the slow microservice."', icon: 'net', hue: C.PLUM, tag: 'where' }] }),
    points: [
      { at: 1, txt: '"Alert on memory" &rarr; <b>CloudWatch agent</b> custom metric.' },
      { at: 3, txt: '"Notify when someone changes a security group" &rarr; CloudTrail &rarr; <b>EventBridge</b> &rarr; SNS, or a Config rule.' },
      { at: 4, txt: '<b>EventBridge</b> glues them together.' }],
    say: 'The observability quartet, one question word each. CloudWatch answers how is it performing: metrics, logs, alarms and dashboards; note that EC2 does not report memory or disk space by default, so that needs the CloudWatch agent. CloudTrail answers who did what: every API call, with a trail to S3 for long retention and log file validation for integrity. Config answers what changed and is it compliant: a configuration timeline with rules and automatic remediation. X-Ray answers where is the latency: distributed tracing with a service map. EventBridge glues them together, so notify when someone changes a security group is CloudTrail to EventBridge to SNS.' });

  D.push({ t: 'visual', crumb: O + ' · Management', title: 'Systems Manager and <em>infrastructure as code</em>',
    fig: V.cards({ w: 1290, cols: 3, items: [
      { title: 'Systems Manager', sub: 'Fleet management via the agent: Session Manager (shell without SSH or bastion), Patch Manager, Run Command, State Manager, Automation runbooks, Parameter Store, Inventory; on-prem via hybrid activation.', icon: 'gear', hue: C.GREEN },
      { title: 'CloudFormation', sub: 'Declarative JSON / YAML → stacks. StackSets across accounts and Regions, change sets, drift detection, custom resources via Lambda. "Repeatable environments."', icon: 'file', hue: C.BLUE },
      { title: 'CDK · SAM', sub: 'CDK: infra in TypeScript / Python, compiles to CloudFormation ("developers prefer a language"). SAM: shorthand for Lambda + API Gateway.', icon: 'box', hue: C.TEAL },
      { title: 'Elastic Beanstalk', sub: 'PaaS: code in, EC2 + ALB + ASG out. Deployment policies: all at once, rolling, immutable, blue/green.', icon: 'server', hue: C.OLIVE },
      { title: 'Control Tower · Service Catalog', sub: 'Control Tower: landing zone with guardrails over Organizations. Service Catalog: approved CloudFormation products for self-service.', icon: 'check', hue: C.PLUM },
      { title: 'OpsWorks', sub: 'Chef / Puppet, end of life. Recognize it only as a distractor.', icon: 'x', hue: C.MUTED }] }),
    say: 'Management tooling. Systems Manager manages the fleet through its agent: Session Manager gives a shell without SSH or a bastion, Patch Manager patches hundreds of instances, Run Command and State Manager apply configuration, Automation runs runbooks, and hybrid activation extends it to on-premises servers. CloudFormation is declarative infrastructure as code with StackSets to deploy the same baseline to every account and region. The CDK lets developers write that infrastructure in a programming language, and SAM is shorthand for serverless stacks. Elastic Beanstalk is the platform-as-a-service with rolling, immutable and blue-green deployment policies. Control Tower builds a multi-account landing zone with guardrails, Service Catalog offers approved stacks for self-service. OpsWorks is end of life; it only appears as a distractor.' });

  D.push({ t: 'visual', crumb: O + ' · Cost tools', title: 'Cost tools that <em>all sound the same</em>',
    fig: V.cards({ w: 1290, cols: 3, items: [
      { title: 'Cost Explorer', sub: 'Visualize and analyze past spend, forecast 12 months, RI / Savings Plan recommendations. "Where did the money go?"', icon: 'chart', hue: C.GOLD },
      { title: 'Budgets', sub: 'Alert at thresholds on cost, usage, or coverage. Budget Actions can apply an IAM policy or stop EC2 / RDS. "Automatically stop when breached."', icon: 'flag', hue: C.ACC },
      { title: 'Cost & Usage Report', sub: 'The most detailed line items, delivered to S3, queried with Athena. "Hourly granularity by resource and tag."', icon: 'file', hue: C.BLUE },
      { title: 'Compute Optimizer', sub: 'ML right-sizing recommendations for EC2, ASG, EBS, Lambda, Fargate. "Over-provisioned instances."', icon: 'gear', hue: C.GREEN },
      { title: 'Trusted Advisor', sub: 'Best-practice checks: cost, performance, security, fault tolerance, service quotas. Full checks need Business / Enterprise support.', icon: 'star', hue: C.PLUM },
      { title: 'Consolidated billing', sub: 'Organizations pools RI / SP discounts and volume tiers across accounts. Cost allocation tags for chargeback. Pricing Calculator estimates before you build.', icon: 'coin', hue: C.TEAL }] }),
    take: 'Hidden cost in "most cost-effective" questions: <b>data transfer</b>. Inbound free; cross-AZ and cross-Region charged; S3 to CloudFront free.',
    say: 'The cost tools. Cost Explorer visualizes and analyzes past spend with forecasts and reservation recommendations. Budgets alerts at thresholds, and Budget Actions can stop instances or apply a restrictive policy when a budget is breached. The Cost and Usage Report is the most detailed line-item data, delivered to S3 and queried with Athena. Compute Optimizer gives machine-learned right-sizing recommendations. Trusted Advisor checks best practices across cost, security, performance and service quotas. Consolidated billing through Organizations pools discounts across accounts, and cost allocation tags enable chargeback. The hidden cost in many most-cost-effective questions is data transfer: inbound is free, cross-zone and cross-region are charged, S3 to CloudFront is free.' });

  D.push({ t: 'visual', crumb: O + ' · Migration', title: 'Migration: <em>the 7 Rs and the tools</em>', side: true,
    fig: V.spectrum({ w: 760, h: 330, left: 'fastest · least change', right: 'most effort · most benefit', items: [
      { label: 'Retire / Retain', pos: 0.04, sub: 'turn off, or leave for now', hue: C.MUTED, up: true },
      { label: 'Rehost', pos: 0.22, sub: 'lift and shift · MGN', hue: C.BLUE, up: false, icon: 'truck' },
      { label: 'Relocate', pos: 0.4, sub: 'VMware Cloud on AWS', hue: C.TEAL, up: true },
      { label: 'Repurchase', pos: 0.56, sub: 'move to SaaS', hue: C.GOLD, up: false },
      { label: 'Replatform', pos: 0.74, sub: 'lift, tinker, shift · to RDS', hue: C.ACC, up: true, icon: 'db' },
      { label: 'Refactor', pos: 0.94, sub: 're-architect · serverless', hue: C.GREEN, up: false, icon: 'lambda' }] }),
    points: [
      { at: 2, txt: '<b>Application Migration Service (MGN)</b>: block-level continuous replication of servers; lift and shift with minimal downtime.' },
      { at: 5, txt: '<b>DMS</b> + <b>Schema Conversion Tool</b>: databases, homogeneous or heterogeneous, <b>continuous replication (CDC)</b> for near-zero downtime; SCT converts Oracle / SQL Server schemas.' },
      { at: 6, txt: '<b>Migration Hub</b> tracks; <b>Application Discovery Service</b> inventories on-prem servers and dependencies; <b>Migration Evaluator</b> builds the business case.' }],
    say: 'Migration has seven Rs along a spectrum from fastest to most beneficial. Retire or retain. Rehost, lift and shift with the Application Migration Service, which replicates servers block by block and cuts over with minimal downtime. Relocate, VMware Cloud on AWS. Repurchase, moving to SaaS. Replatform, lift, tinker and shift, for example onto RDS. Refactor, re-architecting to serverless. For databases, the Database Migration Service replicates continuously so the source keeps running, and the Schema Conversion Tool converts Oracle or SQL Server schemas to Aurora or PostgreSQL. Migration Hub tracks the portfolio, Application Discovery Service inventories servers and dependencies, and Migration Evaluator builds the business case.' });

  D.push({ t: 'eq', crumb: O, q: bankQ(/A company keeps CloudWatch log groups fo/), say: eqSay() });
  D.push({ t: 'eq', crumb: O, q: bankQ(/A nightly batch job can be interrupted a/), say: eqSay() });
  D.push({ t: 'eq', crumb: O, q: bankQ(/An order service calls a slow inventory/) || inlineQ(
    'A company wants to be alerted when the memory utilization of its EC2 instances exceeds 80%. Which solution meets this requirement?',
    ['Create a CloudWatch alarm on the default MemoryUtilization metric', 'Install the CloudWatch agent on the instances to publish a memory metric and create an alarm on it', 'Enable detailed monitoring on the instances', 'Use AWS Config to track memory usage'], 1,
    'EC2 does not report memory or disk space to CloudWatch by default; the CloudWatch agent publishes those as custom metrics.'), say: eqSay() });

  D.push({ t: 'pause', module: 'Chapters 8–9 · Resilience, ops, cost', mins: 10, title: 'Practice: <em>Resilience, ops, and cost</em>',
    exs: [
      { no: 'Quiz', txt: 'Quiz Me &rarr; topics <b>6. High Availability</b>, <b>7. Cost Optimization</b>, <b>9. Analytics &amp; Monitoring</b>. 25 questions.', href: '../quiz.html?section=s6' },
      { no: 'Write', txt: 'Four DR strategies in RTO order with one building block each. CloudWatch / CloudTrail / Config / X-Ray: how / who / what / where.', hint: 'no notes' }],
    say: 'Practice time for resilience, operations and cost. Twenty-five quiz questions across high availability, cost and monitoring, then the four DR strategies in order with one building block each.' });
})();
