// SAA-C03 kickoff deck — part 4: Networking & content delivery
(function () {
  'use strict';
  const D = window.DECK, V = window.V, C = V.C, bankQ = window.bankQ, eqSay = window.eqSay;
  const CR = 'Chapter 4 · Networking';

  D.push({ t: 'chapter', no: '4', title: 'Networking &mdash; <em>the layer most answers hide in</em>',
    goals: 'Which VPC component solves a reachability or security problem, then Route 53, the three load balancers, and CloudFront vs Global Accelerator.',
    fig: V.mindmap({ w: 620, h: 520, r: 150, cr: 54, start: null, center: 'Networking', branches: [
      { label: 'VPC anatomy', hue: C.BLUE, icon: 'net' }, { label: 'SG vs NACL', hue: C.GREEN, icon: 'shield' }, { label: 'Endpoints', hue: C.ACC, icon: 'lock' },
      { label: 'Hybrid links', hue: C.PLUM, icon: 'globe' }, { label: 'Route 53', hue: C.GOLD, icon: 'map' }, { label: 'Load balancers', hue: C.TEAL, icon: 'server' }] }),
    say: 'Chapter four, networking, the biggest chapter. VPC questions are rarely about the VPC itself. They ask which component solves a reachability or security problem: security group or network ACL, NAT gateway or endpoint, peering or Transit Gateway, VPN or Direct Connect. Then Route 53 routing policies, the three load balancers, and CloudFront versus Global Accelerator.' });

  D.push({ t: 'visual', crumb: CR + ' · VPC anatomy', title: 'A VPC, <em>built up in six steps</em>',
    fig: V.arch({ w: 1290, h: 430, boxes: [
      { id: 'vpc', x: 160, y: 20, w: 1000, h: 400, label: 'VPC 10.0.0.0/16 · one Region', group: true, hue: C.INK, icon: 'cloud', at: 1 },
      { id: 'aza', x: 190, y: 60, w: 440, h: 340, label: 'AZ a', group: true, hue: C.MUTED, at: 1 },
      { id: 'azb', x: 690, y: 60, w: 440, h: 340, label: 'AZ b', group: true, hue: C.MUTED, at: 1 },
      { id: 'puba', x: 210, y: 100, w: 400, h: 120, label: 'public subnet 10.0.1.0/24', group: true, hue: C.GREEN, at: 2 },
      { id: 'pubb', x: 710, y: 100, w: 400, h: 120, label: 'public subnet 10.0.2.0/24', group: true, hue: C.GREEN, at: 2 },
      { id: 'priva', x: 210, y: 250, w: 400, h: 130, label: 'private subnet 10.0.11.0/24', group: true, hue: C.BLUE, at: 2 },
      { id: 'privb', x: 710, y: 250, w: 400, h: 130, label: 'private subnet 10.0.12.0/24', group: true, hue: C.BLUE, at: 2 },
      { id: 'igw', x: 20, y: 160, w: 110, h: 70, label: 'Internet Gateway', icon: 'globe', hue: C.GREEN, at: 3 },
      { id: 'alb', x: 240, y: 140, w: 150, h: 60, label: 'ALB', icon: 'net', hue: C.GREEN, at: 3 },
      { id: 'nata', x: 440, y: 140, w: 140, h: 60, label: 'NAT Gateway', sub: 'one per AZ', icon: 'bolt', hue: C.ACC, at: 4 },
      { id: 'natb', x: 940, y: 140, w: 140, h: 60, label: 'NAT Gateway', icon: 'bolt', hue: C.ACC, at: 4 },
      { id: 'ec2a', x: 240, y: 300, w: 150, h: 60, label: 'EC2 (ASG)', icon: 'server', hue: C.BLUE, at: 3 },
      { id: 'ec2b', x: 740, y: 300, w: 150, h: 60, label: 'EC2 (ASG)', icon: 'server', hue: C.BLUE, at: 3 },
      { id: 'rdsa', x: 440, y: 300, w: 140, h: 60, label: 'RDS primary', icon: 'db', hue: C.PLUM, at: 5 },
      { id: 'rdsb', x: 940, y: 300, w: 140, h: 60, label: 'RDS standby', icon: 'db', hue: C.PLUM, at: 5, dash: true },
      { id: 's3', x: 1180, y: 290, w: 100, h: 80, label: 'S3', icon: 'bucket', hue: C.GOLD, at: 6 }],
      arrows: [
        { from: 'igw', to: 'alb', at: 3, hue: C.GREEN }, { from: 'alb', to: 'ec2a', at: 3, hue: C.GREEN }, { from: 'alb', to: 'ec2b', at: 3, hue: C.GREEN },
        { from: 'ec2a', to: 'nata', at: 4, hue: C.ACC, dash: true, label: '0.0.0.0/0' }, { from: 'ec2b', to: 'natb', at: 4, hue: C.ACC, dash: true },
        { from: 'rdsa', to: 'rdsb', at: 5, hue: C.PLUM, label: 'sync' },
        { from: 'ec2b', to: 's3', at: 6, hue: C.GOLD, label: 'gateway endpoint', fromSide: 'right', toSide: 'left' }] }),
    points: [
      { at: 1, txt: '<b>VPC</b>: Regional, /16 to /28. <b>Subnet</b>: one AZ; AWS reserves 5 IPs.' },
      { at: 2, txt: '"Public" only means the <b>route table</b> has 0.0.0.0/0 &rarr; IGW.' },
      { at: 3, txt: '<b>IGW</b>: two-way internet for public IPs.' },
      { at: 4, txt: '<b>NAT Gateway</b>: outbound-only for private subnets, lives in a public subnet, one per AZ. Beats a NAT instance (self-managed, source/dest check off).' },
      { at: 5, txt: 'Database in private subnets, Multi-AZ.' },
      { at: 6, txt: '<b>Gateway endpoint</b>: S3/DynamoDB without NAT. <b>Flow Logs</b> for "why rejected"; <b>Session Manager</b> instead of a bastion.' }],
    say: 'Let us build a VPC in six steps. A VPC is a regional private network with a CIDR block. Subnets slice it, and each subnet lives in one availability zone; AWS reserves five addresses in each. A subnet is public only because its route table sends zero-dot-zero-dot-zero-dot-zero to an Internet Gateway. The Internet Gateway gives two-way internet to resources with public IPs, like the load balancer. Private instances reach out through a NAT Gateway, which sits in a public subnet, one per zone for high availability; the managed NAT Gateway beats a self-managed NAT instance in every exam answer. The database sits in private subnets with a Multi-AZ standby. Finally, a gateway endpoint lets private instances reach S3 without a NAT at all. For troubleshooting, VPC Flow Logs show why a connection was rejected, and Systems Manager Session Manager replaces the bastion host.' });

  D.push({ t: 'visual', crumb: CR + ' · SG vs NACL', title: 'Security groups vs network ACLs', side: true,
    fig: V.faceoff({ w: 760, rowH: 60, vs: true, labels: ['attached to', 'state', 'rules', 'source', 'use it for'], cols: [
      { title: 'Security group', icon: 'shield', hue: C.GREEN, items: ['ENI / instance (up to 5 per ENI)', 'stateful: return traffic allowed automatically', 'allow only; all rules evaluated', 'CIDR or another security group', 'the normal case: tier-to-tier least privilege'] },
      { title: 'Network ACL', icon: 'flag', hue: C.ACC, items: ['subnet (one per subnet)', 'stateless: allow inbound and outbound, incl. ephemeral 1024–65535', 'allow and deny; numbered, first match wins', 'CIDR only', '"block a specific IP" — SGs cannot deny'] }] }),
    points: [
      { at: 2, txt: 'Traffic allowed in the SG but still failing? Check the NACL for a missing <b>outbound ephemeral-port</b> rule.' },
      { at: 3, txt: 'A deny in <b>either</b> layer wins.' },
      { at: 4, txt: '"Only accept traffic from the ALB" &rarr; SG source = the ALB\u2019s SG.' }],
    say: 'Security groups versus network ACLs. A security group attaches to an instance\u2019s network interface, is stateful so return traffic is allowed automatically, holds allow rules only, and can name another security group as the source, which is how you say only accept traffic from the load balancer. A network ACL attaches to a subnet, is stateless so you must allow both directions including the ephemeral ports for responses, has numbered allow and deny rules where the first match wins, and takes only CIDR sources. The exam\u2019s favorite: block a specific IP address. Security groups cannot deny, so that is always the network ACL. And when traffic is allowed in the security group but still fails, look for a missing outbound ephemeral port rule in the ACL.' });

  D.push({ t: 'visual', crumb: CR + ' · Endpoints', title: 'VPC endpoints: <em>Gateway vs Interface</em>', side: true,
    fig: V.arch({ w: 760, h: 400, boxes: [
      { id: 'vpc', x: 20, y: 20, w: 420, h: 360, label: 'VPC', group: true, hue: C.INK, icon: 'cloud' },
      { id: 'ec2', x: 60, y: 160, w: 130, h: 80, label: 'EC2 (private)', icon: 'server', hue: C.BLUE, at: 1 },
      { id: 'rt', x: 250, y: 60, w: 160, h: 70, label: 'Route table entry', sub: 'prefix list → vpce', hue: C.GREEN, at: 1, dash: true },
      { id: 'eni', x: 250, y: 260, w: 160, h: 80, label: 'ENI + private IP', sub: 'security group · private DNS', icon: 'net', hue: C.ACC, at: 2 },
      { id: 's3', x: 540, y: 50, w: 200, h: 90, label: 'S3 · DynamoDB', sub: 'Gateway endpoint · free', icon: 'bucket', hue: C.GREEN, at: 1 },
      { id: 'svc', x: 540, y: 250, w: 200, h: 100, label: 'SQS, KMS, SSM, Kinesis… and partner services', sub: 'Interface endpoint · PrivateLink · hourly + per GB', icon: 'lock', hue: C.ACC, at: 2 }],
      arrows: [{ from: 'ec2', to: 'rt', at: 1, hue: C.GREEN }, { from: 'rt', to: 's3', at: 1, hue: C.GREEN }, { from: 'ec2', to: 'eni', at: 2, hue: C.ACC }, { from: 'eni', to: 'svc', at: 2, hue: C.ACC }] }),
    points: [
      { at: 1, txt: '<b>Gateway endpoint</b>: S3 and DynamoDB only. A route-table entry, free, same-VPC only.' },
      { at: 2, txt: '<b>Interface endpoint</b> (PrivateLink): an ENI with a private IP and SG; most services, reachable from on-prem over DX/VPN.' },
      { at: 3, txt: 'Lock it down: endpoint policy on the endpoint, bucket policy with <span class="mono">aws:SourceVpce</span>.' }],
    take: '"Private subnet needs S3, cheapest" &rarr; gateway endpoint, drop the NAT. "On-prem needs private S3" &rarr; interface endpoint.',
    say: 'VPC endpoints keep traffic to AWS services off the public internet. A gateway endpoint is just a route table entry, works only for S3 and DynamoDB, is free, and is reachable only from inside that VPC. An interface endpoint, also called PrivateLink, is a network interface with a private IP and a security group in your subnet; it covers almost every other service plus partner services, costs an hourly fee, and is reachable from on-premises over Direct Connect or VPN. Restrict what the endpoint may reach with an endpoint policy, and restrict a bucket to the endpoint with a bucket policy condition on the source VPC endpoint. Cheapest private S3 from a private subnet: gateway endpoint and drop the NAT gateway.' });

  D.push({ t: 'visual', crumb: CR + ' · Connecting VPCs', title: 'Peering vs Transit Gateway vs PrivateLink',
    fig: V.svg(1290, 360, [
      V.rev(1, `<rect x="20" y="20" width="400" height="320" rx="14" fill="${C.BLUE}" fill-opacity=".07"/>` + V.s(220, 52, 'VPC Peering', 20, C.BLUE, 'text-anchor="middle" font-weight="600"') +
        V.t(220, 74, 'one-to-one · NOT transitive', 12, C.MUTED, 'text-anchor="middle"') +
        [[90, 160], [330, 160], [210, 290]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="38" fill="${C.PAPER}" stroke="${C.BLUE}" stroke-width="2"/>` + V.t(x, y + 5, 'VPC ' + 'ABC'[i], 13, C.INK, 'text-anchor="middle" font-weight="600"')).join('') +
        `<path class="a-draw" style="--len:300" d="M128 160 L292 160" stroke="${C.BLUE}" stroke-width="2.5"/><path class="a-draw" style="--len:300" d="M110 194 L190 258" stroke="${C.BLUE}" stroke-width="2.5"/>` +
        `<path d="M310 194 L230 258" stroke="${C.ACC}" stroke-width="2" stroke-dasharray="4 4"/>` + V.m(300, 248, 'NO HOP VIA A', 9, C.ACC) +
        V.t(220, 330, 'N VPCs → N(N−1)/2 peerings · no overlapping CIDRs', 11.5, '#4a453b', 'text-anchor="middle"')),
      V.rev(2, `<rect x="445" y="20" width="400" height="320" rx="14" fill="${C.GREEN}" fill-opacity=".07"/>` + V.s(645, 52, 'Transit Gateway', 20, C.GREEN, 'text-anchor="middle" font-weight="600"') +
        V.t(645, 74, 'regional hub · transitive · routes per attachment', 12, C.MUTED, 'text-anchor="middle"') +
        `<circle class="a-pulse" cx="645" cy="200" r="40" fill="${C.GREEN}"/>` + V.m(645, 205, 'TGW', 12, C.PAPER, 'text-anchor="middle"') +
        [[520, 130, 'VPC'], [770, 130, 'VPC'], [520, 280, 'VPN'], [770, 280, 'Direct Connect'], [645, 310, 'VPC']].map(([x, y, l]) =>
          `<path class="a-draw" style="--len:200" d="M645 200 L${x} ${y}" stroke="${C.GREEN}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="26" fill="${C.PAPER}" stroke="${C.GREEN}" stroke-width="2"/>` + V.t(x, y + 4, l, 10, C.INK, 'text-anchor="middle" font-weight="600"')).join('') +
        V.t(645, 330, 'many VPCs + on-prem · centralized egress / inspection · peers across Regions', 11.5, '#4a453b', 'text-anchor="middle"')),
      V.rev(3, `<rect x="870" y="20" width="400" height="320" rx="14" fill="${C.ACC}" fill-opacity=".07"/>` + V.s(1070, 52, 'PrivateLink', 20, C.ACC, 'text-anchor="middle" font-weight="600"') +
        V.t(1070, 74, 'expose ONE service, not a network', 12, C.MUTED, 'text-anchor="middle"') +
        `<rect x="900" y="130" width="150" height="160" rx="12" fill="${C.PAPER}" stroke="${C.ACC}" stroke-width="2"/>` + V.m(975, 150, 'PROVIDER VPC', 9, C.ACC, 'text-anchor="middle"') +
        `<rect x="925" y="170" width="100" height="40" rx="8" fill="none" stroke="${C.INK}" stroke-width="1.5"/>` + V.t(975, 195, 'NLB', 12, C.INK, 'text-anchor="middle" font-weight="600"') +
        `<rect x="925" y="230" width="100" height="40" rx="8" fill="none" stroke="${C.INK}" stroke-width="1.5"/>` + V.t(975, 255, 'service', 12, C.INK, 'text-anchor="middle"') +
        [[1140, 150], [1140, 210], [1140, 270]].map(([x, y]) => `<rect x="${x}" y="${y - 20}" width="120" height="40" rx="8" fill="${C.PAPER}" stroke="${C.ACC}" stroke-width="1.5" stroke-dasharray="4 3"/>` + V.t(x + 60, y + 4, 'consumer VPC', 10.5, C.INK, 'text-anchor="middle"') +
          `<path class="a-draw" style="--len:120" d="M${x} ${y} L1052 190" stroke="${C.ACC}" stroke-width="1.5" marker-end="url(#arA)"/>`).join('') +
        V.t(1070, 330, 'hundreds of customers · overlapping CIDRs OK · one direction, TCP', 11.5, '#4a453b', 'text-anchor="middle"'))].join('')),
    take: 'Two VPCs &rarr; <b>peering</b>. Many VPCs or on-prem in the mix &rarr; <b>Transit Gateway</b>. Exposing a service, not a network &rarr; <b>PrivateLink</b>. One VPC for many accounts &rarr; <b>VPC sharing</b> (RAM).',
    say: 'Three ways to connect VPCs. Peering is one to one and not transitive: if A peers with B and B peers with C, A still cannot reach C. It is free apart from data transfer, but with many VPCs the number of peerings explodes and CIDRs must not overlap. Transit Gateway is a regional hub: VPCs, VPNs and Direct Connect attach to it, routing is transitive, and route tables per attachment give you segmentation. It is the answer for many VPCs across many accounts, for on-premises reaching all of them, and for centralized egress or inspection. PrivateLink exposes a single service behind a Network Load Balancer as an endpoint inside consumer VPCs, without connecting the networks; it works with overlapping CIDRs and is how SaaS providers reach hundreds of customer VPCs.' });

  D.push({ t: 'visual', crumb: CR + ' · Hybrid links', title: 'Site-to-Site VPN vs Direct Connect', side: true,
    fig: V.faceoff({ w: 760, rowH: 64, vs: true, labels: ['path', 'time to set up', 'performance', 'encryption', 'signal phrase'], cols: [
      { title: 'Site-to-Site VPN', icon: 'lock', hue: C.BLUE, items: ['IPsec tunnels over the public internet; two tunnels per connection', 'minutes to hours', 'up to 1.25 Gbps per tunnel, variable latency', 'encrypted by default', '"quickly", "cost-effective", "encrypted", "backup for DX"'] },
      { title: 'Direct Connect', icon: 'bolt', hue: C.ACC, items: ['dedicated private fibre into a DX location', 'weeks to months', '1 / 10 / 100 Gbps dedicated, consistent latency', 'NOT encrypted — add VPN over DX or MACsec', '"consistent performance", "large volumes", "bypass the internet"'] }] }),
    points: [
      { at: 2, txt: '"Need it <b>next week</b>" rules out Direct Connect.' },
      { at: 4, txt: '"Private <b>and encrypted</b>" &rarr; VPN over Direct Connect.' },
      { at: 5, txt: '<b>DX Gateway</b> reaches VPCs in many Regions. HA = two DX locations, or DX + VPN. <b>Client VPN</b> = laptops, not sites. Public / private / transit <b>VIF</b>.' }],
    say: 'Two ways to link a data center to AWS. Site-to-Site VPN runs IPsec tunnels over the public internet, is up in minutes to hours, gives about one and a quarter gigabits per tunnel with variable latency, and is encrypted by default. Direct Connect is dedicated fibre into an AWS location, takes weeks to months to provision, gives consistent latency at one, ten or one hundred gigabits, and is not encrypted on its own, so add a VPN over it or MACsec when the question demands encryption. If the scenario says quickly or next week, Direct Connect is out. A Direct Connect Gateway reaches VPCs in many regions, high availability means two locations or Direct Connect with a VPN backup, and Client VPN is for individual laptops, not sites.' });

  D.push({ t: 'visual', crumb: CR + ' · Route 53', title: 'Route 53: <em>seven routing policies</em>',
    fig: V.cards({ w: 1290, cols: 4, items: [
      { title: 'Simple', sub: 'one record; several values returned randomly; no health checks.', icon: 'map', hue: C.MUTED },
      { title: 'Weighted', sub: '"send 10% to the new version", blue/green, A/B.', icon: 'chart', hue: C.BLUE },
      { title: 'Latency', sub: 'lowest measured latency to an AWS Region. "Best performance for global users".', icon: 'bolt', hue: C.ACC },
      { title: 'Failover', sub: 'primary while healthy, else secondary. "Active-passive DR", S3 static page as fallback.', icon: 'shield', hue: C.GREEN },
      { title: 'Geolocation', sub: 'user\u2019s country / continent. "German content for Germany", legal restrictions.', icon: 'globe', hue: C.PLUM },
      { title: 'Geoproximity', sub: 'distance to a resource with a bias dial. "Shift more traffic to Frankfurt".', icon: 'net', hue: C.GOLD },
      { title: 'Multivalue answer', sub: 'up to 8 healthy records; client-side load balancing, not an ELB replacement.', icon: 'server', hue: C.TEAL },
      { title: 'Alias vs CNAME', sub: 'Alias → AWS resources, works at the zone apex, free queries. CNAME: not at apex.', icon: 'key', hue: C.INK, tag: 'record facts' }] }),
    take: 'Health checks can watch endpoints, other checks, or CloudWatch alarms (for private resources). <b>Private hosted zones</b> resolve inside a VPC; <b>Resolver endpoints</b> bridge DNS to on-prem.',
    say: 'Route 53 has seven routing policies. Simple: one record, no health checks. Weighted: percentages you set, for canaries and blue-green. Latency: the region with the lowest measured latency for the user. Failover: primary while healthy, otherwise the secondary, the active-passive DR pattern. Geolocation: by the user\u2019s country, for localized content or legal restrictions. Geoproximity: by distance to a resource, with a bias dial to shift the boundary. Multivalue answer: up to eight healthy records for simple client-side balancing. One record fact: Alias records point at AWS resources, work at the zone apex, and are free; CNAMEs cannot be used at the apex.' });

  D.push({ t: 'visual', crumb: CR + ' · Load balancers', title: 'ALB vs NLB vs Gateway Load Balancer',
    fig: V.faceoff({ w: 1290, rowH: 54, labels: ['layer', 'routing', 'addressing', 'signal phrase'], cols: [
      { title: 'Application LB', sub: 'HTTP · HTTPS · gRPC · WebSocket', icon: 'globe', hue: C.ACC, items: ['7', 'by path, host, header, query; targets: instances, IPs, Lambda, containers', 'DNS name only; IPs change', '"microservices", "/api to one group", "WAF", "authenticate with Cognito", "sticky sessions"'] },
      { title: 'Network LB', sub: 'TCP · UDP · TLS', icon: 'bolt', hue: C.BLUE, items: ['4', 'by port; targets: instances, IPs, an ALB', 'one static IP per AZ; Elastic IPs', '"static IP for firewall allowlisting", "millions of requests/s", "non-HTTP", "PrivateLink"'] },
      { title: 'Gateway LB', sub: 'GENEVE · port 6081', icon: 'shield', hue: C.GREEN, items: ['3', 'all traffic through a fleet of third-party appliances', 'endpoint-based', '"inspect traffic with Palo Alto / Fortinet", "centralized firewall appliances"'] }] }),
    take: 'Cross-zone: on by default for ALB, off for NLB. <b>SNI</b> = many certificates on one listener. Sticky sessions &rarr; better answer: externalize state to ElastiCache / DynamoDB. Classic LB is legacy.',
    say: 'Three load balancers. The Application Load Balancer works at layer seven: it routes by path, host, header or query string, can target Lambda functions, and is where WAF and Cognito authentication attach. The Network Load Balancer works at layer four: TCP and UDP, one static IP per availability zone, millions of requests per second, and it is the balancer behind PrivateLink. The Gateway Load Balancer works at layer three and sends all traffic through a fleet of third-party appliances for inspection. Details: cross-zone balancing is on by default for ALB and off for NLB; SNI lets one listener hold many certificates; and if an app needs sticky sessions, the better architecture answer is to move session state into ElastiCache or DynamoDB.' });

  D.push({ t: 'visual', crumb: CR + ' · Edge', title: 'CloudFront vs Global Accelerator', side: true,
    fig: V.faceoff({ w: 760, rowH: 66, vs: true, labels: ['what', 'improves', 'failover', 'signal phrase'], cols: [
      { title: 'CloudFront', icon: 'globe', hue: C.ACC, items: ['CDN: caches at 600+ edge locations; HTTP/HTTPS only', 'latency for cacheable content; proxies dynamic over the backbone', 'origin groups (primary / secondary origin)', '"static and dynamic web content", "video", "S3 origin", "signed URLs", "geo-restriction"'] },
      { title: 'Global Accelerator', icon: 'bolt', hue: C.BLUE, items: ['two static anycast IPs; TCP/UDP over the AWS backbone to the nearest healthy endpoint', 'latency and availability for non-cacheable traffic: gaming, VoIP, IoT, APIs', 'instant Regional failover, no DNS caching delays', '"static IP addresses", "UDP", "deterministic fast failover", "allowlist two IPs"'] }] }),
    points: [
      { at: 1, txt: '<b>OAC</b> keeps the bucket private, only CloudFront reads it.' },
      { at: 2, txt: '<b>Signed URL</b> = one file; <b>signed cookies</b> = many.' },
      { at: 3, txt: '<b>CloudFront Functions</b> = light header rewrites; <b>Lambda@Edge</b> = heavier logic.' },
      { at: 4, txt: '<b>Field-level encryption</b> protects specific form fields to the origin.' }],
    say: 'CloudFront versus Global Accelerator. CloudFront is a content delivery network that caches at hundreds of edge locations and speaks HTTP only; it is the answer for static and dynamic web content, video, and S3 origins, with signed URLs and geo-restriction. Origin Access Control keeps the bucket private so only CloudFront can read it. Global Accelerator gives you two static anycast IPs and routes TCP or UDP over the AWS backbone to the nearest healthy endpoint, with instant regional failover; it is the answer for gaming, voice, IoT, and any API that needs fixed IPs to allowlist. CloudFront Functions handle lightweight header rewrites at the edge, Lambda at Edge handles heavier logic.' });

  D.push({ t: 'eq', crumb: CR, q: bankQ(/A database needs 40,000 consistent IOPS/), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/A company wants instances in a private s/), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/An API receives requests whose paths sta/), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/A company runs a website in two Regions\./), say: eqSay() });

  D.push({ t: 'pause', module: 'Chapter 4 · Networking', mins: 14, title: 'Practice: <em>Networking</em>',
    exs: [
      { no: 'Quiz', txt: 'Quiz Me &rarr; topic <b>3. Networking &amp; CDN</b>. 30 questions; the biggest chapter.', href: '../quiz.html?section=s3' },
      { no: 'Cards', txt: 'Flashcards &rarr; Networking stack.', href: '../flashcards.html' },
      { no: 'Draw', txt: 'Sketch the six-step VPC from this chapter with every route labelled.', hint: 'pen and paper' },
      { no: 'Write', txt: 'SG vs NACL in five rows. Seven Route 53 policies with one phrase each.', hint: 'no notes' }],
    say: 'Practice time for networking. Thirty quiz questions, then sketch the six-step VPC from this chapter with every route labelled, and write security group versus network ACL in five rows.' });
})();
