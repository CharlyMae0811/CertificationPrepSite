// SAA-C03 kickoff deck — part 5: Security & identity
(function () {
  'use strict';
  const D = window.DECK, V = window.V, C = V.C, bankQ = window.bankQ, eqSay = window.eqSay, inlineQ = window.inlineQ;
  const CR = 'Chapter 5 · Security';

  D.push({ t: 'chapter', no: '5', title: 'Security &mdash; <em>30% of the exam, mostly about “who”</em>',
    goals: 'IAM mechanics, identity services for people who are not IAM users, KMS vs CloudHSM, the perimeter, and the detection services whose names all sound alike.',
    fig: V.mindmap({ w: 620, h: 520, r: 150, cr: 54, start: null, center: 'Security', branches: [
      { label: 'IAM', hue: C.GREEN, icon: 'user' }, { label: 'Identity services', hue: C.BLUE, icon: 'key' }, { label: 'Encryption', hue: C.GOLD, icon: 'lock' },
      { label: 'Perimeter', hue: C.ACC, icon: 'shield' }, { label: 'Detection', hue: C.PLUM, icon: 'eye' }] }),
    say: 'Chapter five, security, the largest domain at thirty percent. It splits into IAM mechanics, how a request is allowed or denied; identity services for people who are not IAM users; encryption with KMS and CloudHSM; the perimeter with WAF, Shield and Network Firewall; and the detection services whose names all sound alike.' });

  D.push({ t: 'visual', crumb: CR + ' · IAM', title: 'IAM: <em>how a request is decided</em>', side: true,
    fig: V.checklist({ w: 760, rowH: 58, items: [
      { title: 'Explicit deny anywhere?', sub: 'Any Deny ends it. Deny always wins.', hue: C.ACC },
      { title: 'SCP (Organizations)', sub: 'Caps what the whole account may do. Never grants. Not on the management account.', hue: C.PLUM },
      { title: 'Resource-based policy', sub: 'Bucket, queue, key, Lambda policy. Enough on its own for cross-account access.', hue: C.BLUE },
      { title: 'Permission boundary', sub: 'Ceiling for a user or role. "Developers may create roles but never exceed X."', hue: C.GOLD },
      { title: 'Session policy', sub: 'Further cap passed when assuming a role.', hue: C.TEAL },
      { title: 'Identity-based policy', sub: 'What the user / group / role may do. The one you write most.', hue: C.GREEN }] }),
    points: [
      { at: 1, txt: 'Everything is <b>denied by default</b>; allowed only if something allows and nothing denies.' },
      { at: 3, txt: '<b>Cross-account</b>: resource policy, or a role in the target account with a trust policy + <b>STS AssumeRole</b>.' },
      { at: 6, txt: '<b>Roles over keys, always.</b> EC2 &rarr; instance profile. Lambda &rarr; execution role. Humans &rarr; federation. Access keys in code is always the wrong option.' },
      { at: 6, txt: '<b>IAM Access Analyzer</b> finds resources shared outside your zone of trust.' }],
    say: 'How IAM decides a request. Everything is denied by default; a request succeeds only if some policy allows it and nothing denies it. The evaluation order you should be able to recite: first, any explicit deny anywhere ends it. Second, service control policies from Organizations cap what the whole account may do; they never grant. Third, resource-based policies on buckets, queues, keys and functions, which alone are enough for cross-account access. Fourth, permission boundaries, a ceiling for a user or role. Fifth, session policies passed when assuming a role. Sixth, the identity-based policy you write most often. And the principle behind every security answer: roles over keys. Instances get instance profiles, Lambda gets an execution role, humans federate. Access keys in code is always the wrong option.' });

  D.push({ t: 'visual', crumb: CR + ' · Identity services', title: 'Four identity services the exam <em>confuses on purpose</em>',
    fig: V.cards({ w: 1290, cols: 4, items: [
      { title: 'Cognito User Pools', sub: 'App users (customers). Sign-up, sign-in, MFA, social and SAML login → JWT tokens. "User directory for the application", "ALB authenticates users".', icon: 'user', hue: C.ACC, tag: 'who are you' },
      { title: 'Cognito Identity Pools', sub: 'App users who call AWS directly. Token → temporary AWS credentials via STS, mapped to IAM roles; guest access. "Mobile app uploads straight to S3."', icon: 'key', hue: C.GOLD, tag: 'what may you touch' },
      { title: 'IAM Identity Center', sub: 'Workforce. SSO into many AWS accounts and SaaS apps; permission sets; connects to AD or an external IdP. "Employees use corporate credentials for the console."', icon: 'lock', hue: C.BLUE, tag: 'ex AWS SSO' },
      { title: 'Directory Service', sub: 'Managed Microsoft AD (real AD, trust with on-prem) · AD Connector (proxy to on-prem AD, nothing stored) · Simple AD. "Join EC2 to a domain", "FSx for Windows needs AD".', icon: 'server', hue: C.GREEN, tag: 'Windows world' }] }),
    take: '<b>User Pool</b> = authentication &middot; <b>Identity Pool</b> = authorization to AWS. Many apps use both: log in with the User Pool, swap the token for credentials with the Identity Pool.',
    say: 'Four identity services the exam swaps on purpose. Cognito User Pools are a user directory for your application\u2019s customers: sign-up, sign-in, multi-factor, social and SAML login, and they hand back JWT tokens. Cognito Identity Pools take such a token and exchange it for temporary AWS credentials, so a mobile app can upload straight to S3. IAM Identity Center, formerly AWS SSO, is for your workforce: single sign-on into many accounts with permission sets, connected to Active Directory or an external identity provider. Directory Service covers the Windows world: Managed Microsoft AD is a real domain in AWS, AD Connector proxies to your on-premises domain without storing anything, Simple AD is the small option. The pair to remember: User Pool answers who are you, Identity Pool answers which AWS resources may you touch.' });

  D.push({ t: 'visual', crumb: CR + ' · Encryption', title: 'KMS vs CloudHSM', side: true,
    fig: V.faceoff({ w: 760, rowH: 76, vs: true, labels: ['what', 'key kinds', 'pick it when'], cols: [
      { title: 'KMS', icon: 'key', hue: C.GOLD, items: ['managed, multi-tenant HSMs, integrated with nearly every service, every use logged in CloudTrail', 'customer managed (you rotate, policy, audit) · AWS managed (aws/s3…) · AWS owned (invisible) · multi-Region keys · imported material (BYOK)', 'nearly always: "encrypt at rest", "audit key usage", "rotate", "cross-account access to encrypted data"'] },
      { title: 'CloudHSM', icon: 'lock', hue: C.PLUM, items: ['dedicated single-tenant HSM cluster you manage; AWS has no access to the keys', 'your own keys; can back a KMS custom key store', '"must control the HSM", "SSL offload", "Oracle TDE", "regulatory need for dedicated hardware"'] }] }),
    points: [
      { at: 1, txt: '<b>Envelope encryption</b>: KMS encrypts a data key, the data key encrypts the data (<span class="mono">GenerateDataKey</span>). The 4 KB direct limit is why.' },
      { at: 2, txt: 'The <b>key policy</b> is the resource policy of the key; cross-account use is granted there.' },
      { at: 3, txt: '<b>ACM</b>: free public TLS certificates, auto-renewed, never exportable; CloudFront certs live in <b>us-east-1</b>. <b>Private CA</b> for internal certs.' }],
    say: 'KMS versus CloudHSM. KMS is the managed key service: multi-tenant hardware, integrated with nearly every AWS service, and every key use is logged in CloudTrail, which is why audit questions point here. Keys come in three kinds: customer managed keys you control and rotate, AWS managed keys per service, and AWS owned keys you never see. Multi-region keys and imported key material cover the bring-your-own-key cases. CloudHSM is a dedicated single-tenant hardware security module cluster that you manage and AWS cannot access; choose it only when the question demands control of the hardware, SSL offload, Oracle transparent data encryption, or a regulation. Envelope encryption is the pattern: KMS encrypts a data key, the data key encrypts the data. Certificate Manager issues free public TLS certificates, and the certificate for CloudFront must live in us-east-1.' });

  D.push({ t: 'visual', crumb: CR + ' · Secrets', title: 'Secrets Manager vs Parameter Store', side: true,
    fig: V.faceoff({ w: 760, rowH: 70, vs: true, labels: ['purpose', 'cost', 'signal phrase'], cols: [
      { title: 'Secrets Manager', icon: 'key', hue: C.ACC, items: ['secrets with automatic rotation (RDS, Redshift, DocumentDB built in; Lambda for others)', '$0.40 per secret per month + API calls', '"rotate database credentials automatically", "replicate secrets to another Region", "cross-account secret"'] },
      { title: 'SSM Parameter Store', icon: 'file', hue: C.BLUE, items: ['configuration and secrets (SecureString via KMS), hierarchy by path, versions', 'Standard tier free (10,000 params, 4 KB); Advanced paid (8 KB, policies, expiry)', '"store config values", "least cost", "no rotation needed"'] }] }),
    points: [{ at: 3, txt: 'Both encrypt with KMS and have VPC endpoints. <b>Rotation</b> is the deciding word.' }],
    say: 'Secrets Manager versus Parameter Store. Secrets Manager stores secrets and rotates them automatically, with built-in rotation for RDS, Redshift and DocumentDB, at forty cents per secret per month. Parameter Store holds configuration values and secrets as encrypted strings, organized in a path hierarchy, and the standard tier is free. Both encrypt with KMS. The deciding word is rotation: if the scenario says rotate, it is Secrets Manager; if it says cheapest or config, it is Parameter Store.' });

  D.push({ t: 'visual', crumb: CR + ' · Perimeter', title: 'WAF, Shield, Network Firewall, Firewall Manager',
    fig: V.arch({ w: 1290, h: 400, boxes: [
      { id: 'inet', x: 20, y: 160, w: 140, h: 80, label: 'Internet', icon: 'globe', hue: C.MUTED, at: 1 },
      { id: 'shield', x: 230, y: 60, w: 820, h: 300, label: 'SHIELD STANDARD · free, always on, L3/4 DDoS  ·  SHIELD ADVANCED · $3k/mo, DDoS response team, cost protection', group: true, hue: C.BLUE, icon: 'shield', at: 2 },
      { id: 'cf', x: 260, y: 160, w: 150, h: 80, label: 'CloudFront / ALB / API Gateway', hue: C.INK, at: 1 },
      { id: 'waf', x: 260, y: 270, w: 150, h: 70, label: 'WAF', sub: 'L7: SQLi, XSS, bots, geo, rate rules', icon: 'flag', hue: C.ACC, at: 3 },
      { id: 'vpc', x: 470, y: 110, w: 560, h: 230, label: 'VPC', group: true, hue: C.INK, at: 1 },
      { id: 'nfw', x: 500, y: 160, w: 170, h: 80, label: 'Network Firewall', sub: 'firewall subnet: stateful, IPS, domain filtering, east-west + egress', icon: 'shield', hue: C.GREEN, at: 4 },
      { id: 'app', x: 820, y: 160, w: 170, h: 80, label: 'App subnets', icon: 'server', hue: C.INK, at: 1 },
      { id: 'fm', x: 1090, y: 140, w: 180, h: 120, label: 'Firewall Manager', sub: 'applies WAF, Shield Adv, SG, Network Firewall rules to ALL accounts in the Organization', icon: 'gear', hue: C.PLUM, at: 5 }],
      arrows: [{ from: 'inet', to: 'cf', at: 1 }, { from: 'waf', to: 'cf', at: 3, hue: C.ACC }, { from: 'cf', to: 'nfw', at: 1 }, { from: 'nfw', to: 'app', at: 4, hue: C.GREEN, label: 'inspected' },
        { from: 'fm', to: 'waf', at: 5, hue: C.PLUM, dash: true }, { from: 'fm', to: 'nfw', at: 5, hue: C.PLUM, dash: true }] }),
    points: [
      { at: 3, txt: '<b>WAF</b> attaches to CloudFront, ALB, API Gateway, AppSync, Cognito &mdash; <b>never</b> NLB or EC2 directly.' },
      { at: 4, txt: '<b>Network Firewall</b> for all VPC traffic incl. egress; usually centralized via Transit Gateway.' },
      { at: 5, txt: '<b>Firewall Manager</b> protects nothing itself; it <i>deploys rules everywhere</i>.' }],
    say: 'The perimeter services by layer. Shield Standard is free, always on, and absorbs common layer three and four DDoS attacks; Shield Advanced adds larger protections, a response team, and cost protection against scaling bills. WAF works at layer seven against SQL injection, cross-site scripting, bad bots, geo-blocking, and rate-based rules, and it attaches to CloudFront, ALB, API Gateway, AppSync and Cognito, never to a Network Load Balancer or an instance directly. Network Firewall is a stateful firewall with intrusion prevention and domain filtering for all VPC traffic including east-west and egress, usually centralized through Transit Gateway. Firewall Manager protects nothing by itself; it pushes WAF, Shield, security group and Network Firewall rules to every account in the organization.' });

  D.push({ t: 'visual', crumb: CR + ' · Detection', title: 'Detection: <em>who finds what</em>',
    fig: V.cards({ w: 1290, cols: 4, items: [
      { title: 'GuardDuty', sub: 'Threats. Reads CloudTrail, Flow Logs, DNS, EKS audit, S3 events; no agents. Compromised credentials, crypto-mining, malware on EBS.', icon: 'eye', hue: C.ACC, tag: 'threats' },
      { title: 'Inspector', sub: 'Vulnerabilities. Scans EC2, ECR images, Lambda for CVEs and network exposure.', icon: 'shield', hue: C.BLUE, tag: 'CVEs' },
      { title: 'Macie', sub: 'Sensitive data. Finds PII, credentials, financial data in S3.', icon: 'bucket', hue: C.GOLD, tag: 'PII in S3' },
      { title: 'Detective', sub: 'Investigation. Graph of GuardDuty findings and logs over time; root cause and scope.', icon: 'net', hue: C.PLUM, tag: 'root cause' },
      { title: 'Security Hub', sub: 'Aggregation. One dashboard for all findings, compliance scores (CIS, PCI), across accounts.', icon: 'chart', hue: C.GREEN, tag: 'single pane' },
      { title: 'Config', sub: 'Compliance. Configuration timeline, rules, auto-remediation via SSM. "Ensure every volume is encrypted."', icon: 'check', hue: C.TEAL, tag: 'what changed' },
      { title: 'CloudTrail', sub: 'Audit. Every API call: who, what, when, from where. Log file validation; organization trail.', icon: 'file', hue: C.INK, tag: 'who did it' },
      { title: 'Trusted Advisor', sub: 'Best-practice checks across cost, security, performance, limits. Recommendations, not detection.', icon: 'star', hue: C.OLIVE, tag: 'advice' }] }),
    say: 'The detection services, and who finds what. GuardDuty finds threats by reading CloudTrail, flow logs and DNS logs with no agents: compromised credentials, crypto-mining, malware. Inspector finds software vulnerabilities in instances, container images and Lambda functions. Macie finds sensitive data, personal information and credentials, in S3. Detective investigates a finding and shows root cause and scope. Security Hub aggregates everything into one dashboard with compliance scores. Config tracks configuration over time, evaluates rules, and can remediate automatically. CloudTrail records every API call: who did what, when, from where. Trusted Advisor is best-practice advice, not detection. One noun each: threats, vulnerabilities, data, investigation, aggregation, compliance, audit.' });

  D.push({ t: 'eq', crumb: CR, q: bankQ(/An application on Amazon EC2 needs to re/) || inlineQ(
    'A company is building a mobile application. Users must sign up and sign in with their social media accounts, and after sign-in the app must upload files directly to a private S3 bucket using temporary AWS credentials. Which combination of services meets these requirements with the LEAST operational overhead?',
    ['IAM users for each app user with long-lived access keys stored in the app',
     'Amazon Cognito user pool for sign-in and Amazon Cognito identity pool to exchange the token for temporary AWS credentials',
     'An EC2-based authentication server that issues STS tokens',
     'AWS IAM Identity Center with a permission set for each mobile user'], 1,
    'User pools handle authentication including social identity providers; identity pools exchange the resulting token for scoped temporary credentials so the app can call S3 directly. IAM users per app user and self-hosted auth servers are anti-patterns; Identity Center is for workforce users.'), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: inlineQ(
    'A security team notices malicious traffic from a single public IP address hitting the web servers in a public subnet. Which action blocks this IP with the least effort?',
    ['Add an inbound deny rule for the IP in the instances\u2019 security group', 'Add an inbound deny rule for the IP in the subnet\u2019s network ACL', 'Enable Amazon GuardDuty', 'Attach AWS Shield Advanced to the subnet'], 1,
    'Security groups cannot contain deny rules; network ACLs can. GuardDuty detects but does not block; Shield Advanced protects against DDoS, not a single bad IP.'), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/A company wants every developer to sign/), say: eqSay() });

  D.push({ t: 'pause', module: 'Chapter 5 · Security', mins: 12, title: 'Practice: <em>Security</em>',
    exs: [
      { no: 'Quiz', txt: 'Quiz Me &rarr; topic <b>5. Security &amp; Identity</b>. 25 questions. Then domain filter <b>D1</b> alone.', href: '../quiz.html?section=s5' },
      { no: 'Cards', txt: 'Flashcards &rarr; Security stack.', href: '../flashcards.html' },
      { no: 'Write', txt: 'IAM evaluation order. Four identity services with one audience each. Seven detection services, one noun each.', hint: 'no notes' }],
    say: 'Practice time for security. Twenty-five quiz questions on the security topic, then the domain one filter alone. From memory: the IAM evaluation order, the four identity services with their audiences, and the detection services with one noun each.' });
})();
