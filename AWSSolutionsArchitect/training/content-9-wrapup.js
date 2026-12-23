// SAA-C03 kickoff deck — part 10: the mix-ups speed round, the study plan, the end
(function () {
  'use strict';
  const D = window.DECK, V = window.V, C = V.C;
  const W = 'Chapter 10 · Wrap-up';
  const SP = 'Speed round: say the difference out loud before each reveal. Every pair here is one the exam swaps on purpose. If a pair feels fuzzy, that is your next flashcard.';

  D.push({ t: 'chapter', no: '10', title: 'The <em>mix-ups</em>, then your study plan',
    goals: 'Thirty pairs the exam swaps on purpose, as a speed round. Then how to turn this site into a passing score.',
    fig: V.mindmap({ w: 620, h: 520, r: 150, cr: 54, start: null, center: 'Wrap-up', branches: [
      { label: 'Speed round', hue: C.ACC, icon: 'bolt' }, { label: 'The reflex', hue: C.BLUE, icon: 'check' }, { label: 'Study plan', hue: C.GREEN, icon: 'map' }] }),
    say: 'Chapter ten. Every chapter had a pair the exam swaps on purpose. Here they all are in one place as a speed round: name the difference in one sentence before the reveal. Then the three-question reflex for every option, and how to turn this site into a passing score.' });

  D.push({ t: 'speed', crumb: W + ' · Speed round 1 of 3', title: 'Easily mistaken pairs <em>(1/3)</em>', sub: 'Say the difference out loud, then reveal', say: SP,
    rows: [
      ['Reserved Instance vs Savings Plan', 'RI = specific instance; SP = $/hour commitment, flexible across family / Region / Fargate / Lambda'],
      ['Dedicated Host vs Dedicated Instance', 'Host = you control the physical server (per-socket licences); Instance = just single-tenant hardware'],
      ['Spread vs Partition placement', 'Spread = few critical instances, 7 per AZ; Partition = large distributed systems with rack isolation'],
      ['Lambda vs Fargate', 'Lambda = &le; 15 min, event-driven; Fargate = long-running containers, no 15-min cap'],
      ['Standard-IA vs One Zone-IA', 'One Zone = single AZ, cheaper, for re-creatable data'],
      ['Glacier Flexible vs Deep Archive', 'Flexible = minutes to hours, 90-day minimum; Deep Archive = 12&ndash;48 h, 180-day minimum, cheapest'],
      ['EBS vs EFS', 'EBS = block, one instance, one AZ; EFS = NFS, many instances, Regional, Linux'],
      ['FSx for Windows vs FSx for Lustre', 'Windows = SMB + Active Directory; Lustre = HPC / ML throughput linked to S3'],
      ['Storage Gateway vs DataSync', 'Gateway = on-prem keeps using cloud storage; DataSync = move / sync data'],
      ['Multi-AZ vs read replica', 'Multi-AZ = sync standby for availability; replica = async copy for read scaling and DR']] });

  D.push({ t: 'speed', crumb: W + ' · Speed round 2 of 3', title: 'Easily mistaken pairs <em>(2/3)</em>', sub: 'Say the difference out loud, then reveal', say: SP,
    rows: [
      ['DAX vs ElastiCache', 'DAX = DynamoDB-only, same API, no code change; ElastiCache = any app, needs code'],
      ['Redis vs Memcached', 'Redis = HA, persistence, rich types; Memcached = simple, multithreaded, no persistence'],
      ['Security group vs NACL', 'SG = stateful, allow only, per ENI; NACL = stateless, allow + deny, per subnet, ordered'],
      ['Gateway vs Interface endpoint', 'Gateway = S3 + DynamoDB, route table, free; Interface = ENI + SG, most services, paid'],
      ['VPC peering vs Transit Gateway', 'Peering = 1:1, not transitive; TGW = hub for many VPCs, VPNs, DX'],
      ['Transit Gateway vs PrivateLink', 'TGW connects networks; PrivateLink exposes one service without network access'],
      ['Site-to-Site VPN vs Direct Connect', 'VPN = internet, encrypted, minutes; DX = private fibre, consistent, weeks, unencrypted'],
      ['ALB vs NLB', 'ALB = L7 routing, Lambda targets, WAF; NLB = L4, static IP, extreme performance'],
      ['CloudFront vs Global Accelerator', 'CloudFront = cache HTTP at the edge; GA = static anycast IPs, TCP/UDP, fast failover'],
      ['Geolocation vs Geoproximity', 'Geolocation = user\u2019s country; Geoproximity = distance to resource with a bias dial']] });

  D.push({ t: 'speed', crumb: W + ' · Speed round 3 of 3', title: 'Easily mistaken pairs <em>(3/3)</em>', sub: 'Say the difference out loud, then reveal', say: SP,
    rows: [
      ['Cognito User Pool vs Identity Pool', 'User Pool = authenticate app users (JWT); Identity Pool = temporary AWS credentials'],
      ['KMS vs CloudHSM', 'KMS = managed, multi-tenant, integrated everywhere; CloudHSM = dedicated hardware you control'],
      ['Secrets Manager vs Parameter Store', 'Secrets Manager = rotation, paid; Parameter Store = config + secrets, free tier, no rotation'],
      ['GuardDuty vs Inspector vs Macie', 'threats from logs vs software vulnerabilities vs sensitive data in S3'],
      ['SQS vs Kinesis Data Streams', 'SQS = one consumer deletes the message; Kinesis = many consumers, ordered, replayable'],
      ['SNS vs EventBridge', 'SNS = fan-out and notifications; EventBridge = content-based routing, schedules, SaaS events'],
      ['Kinesis Data Streams vs Firehose', 'Streams = real-time, custom consumers, replay; Firehose = near-real-time delivery to S3 / Redshift / OpenSearch, no code'],
      ['Pilot light vs Warm standby', 'Pilot light = data on, app off; Warm standby = everything on, scaled down'],
      ['CloudWatch vs CloudTrail vs Config', 'how it performs vs who called the API vs what the configuration was'],
      ['Athena vs Redshift', 'Athena = serverless ad hoc SQL on S3; Redshift = warehouse for heavy, concurrent BI']] });

  D.push({ t: 'decide', kicker: 'The reflex', title: 'Three questions to ask <em>every option</em>',
    cards: [
      { h: 'Does it <em>work</em>?', p: 'Eliminate options that cannot technically satisfy the scenario: wrong layer, wrong protocol, a limit it would hit (Lambda 15 min, SG cannot deny, gateway endpoint is S3/DynamoDB only).', when: 'usually removes two' },
      { h: 'Does it meet the <em>constraint</em>?', p: 'Of the survivors, which best satisfies the underlined phrase: least overhead, most cost-effective, highest availability, no internet?', when: 'managed beats self-built unless told otherwise' },
      { h: 'Is it the <em>AWS way</em>?', p: 'Roles not keys. Multi-AZ by default. Decouple with queues. Encrypt with KMS. Private by default. If an option fights these, it is the distractor.', when: 'tie-breaker' }],
    sub: 'Two minutes per question. Flag and move on when stuck; the unscored 15 are indistinguishable from the real ones.',
    say: 'The reflex for every option, three questions. One: does it work? Eliminate anything that cannot technically satisfy the scenario, wrong layer, wrong protocol, a limit it would hit. That usually removes two. Two: does it meet the constraint? Of the survivors, which best satisfies the underlined phrase. Managed beats self-built unless the question says otherwise. Three: is it the AWS way? Roles not keys, Multi-AZ by default, decouple with queues, encrypt with KMS, private by default. If an option fights these, it is the distractor. Two minutes per question; flag and move on when stuck.' });

  D.push({ t: 'visual', crumb: W + ' · Study plan', title: 'Four weeks, <em>this site</em>',
    fig: V.flow({ w: 1290, h: 230, bw: 270, nodes: [
      { label: 'Week 1 · Map', sub: 'Overview + Cheat Sheet. Your own one-liner per service. Rewatch this deck at the end of the week.', icon: 'map', hue: C.BLUE },
      { label: 'Week 2 · Drill', sub: 'One topic per day: Flashcards until clear, then 25–30 Quiz questions on that topic. Read every explanation.', icon: 'gear', hue: C.OLIVE },
      { label: 'Week 3 · Mix', sub: 'Quiz Me, all topics, 40 at a time. Then domain filters D1–D4 to find the weak domain. Re-drill it.', icon: 'chart', hue: C.ACC },
      { label: 'Week 4 · Simulate', sub: 'Two or three Mock Exams, 130 min, no pausing. Review every miss. Last two days: speed rounds and your notes only.', icon: 'flag', hue: C.GREEN }] }),
    points: [
      { at: 1, txt: '<b>Goal</b>: you can name what every service is <i>for</i>.' },
      { at: 2, txt: '<b>Goal</b>: &ge; 75% per topic; every miss goes in a notes list with the <i>reason</i>.' },
      { at: 3, txt: '<b>Goal</b>: &ge; 80% mixed; weak domain closed. Check <b>History</b> for accuracy per topic.' },
      { at: 4, txt: '<b>Goal</b>: &ge; 80% on two mocks in a row &rarr; book the exam.' }],
    take: 'Ready when: you read the constraint before the scenario, eliminate two options in seconds, the speed-round pairs feel obvious, and mock scores are stable, not lucky.',
    say: 'How to study from here, four weeks on this site. Week one, map: read every service once in the Overview and Cheat Sheet, write your own one-liner per service, and rewatch this deck at the end of the week. Week two, drill: one topic per day, flashcards until clear, then twenty-five to thirty quiz questions on that topic, reading every explanation, aiming for seventy-five percent and keeping a notes list of every miss with the reason. Week three, mix: quiz across all topics forty at a time, then use the domain filters to find your weak domain and re-drill it until you are above eighty percent. Week four, simulate: two or three full mock exams under time, review every miss, and spend the last two days on the speed rounds and your notes. Book the exam when two mocks in a row are above eighty percent.' });

  D.push({ t: 'final', kicker: 'That is the map &mdash; the rest is reps', title: 'Go get <em>certified</em>.', sub: 'Overview &middot; Flashcards &middot; Quiz Me &middot; Mock Exam &mdash; all in the menu above',
    say: 'That is the map. The rest is repetitions. Overview, flashcards, quiz, mock exam, all in the menu. Go get certified.' });
})();
