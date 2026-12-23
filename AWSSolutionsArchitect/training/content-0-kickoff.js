// SAA-C03 kickoff deck — part 0: shared helpers, kickoff, how the exam thinks.
// Every content file appends to window.DECK; engine.js renders it.
// Each step carries `say`: the narration (caption bar now, Polly audio later).
(function () {
  'use strict';
  window.DECK = window.DECK || [];
  const D = window.DECK, V = window.V, C = V.C;

  // --- helpers shared by all content files ---------------------------------
  window.bankQ = function (re, opts) {
    opts = opts || {};
    const bank = typeof quizQuestions !== 'undefined' ? quizQuestions : (window.quizQuestions || []);
    const pool = bank.filter((x) => (!x.type || x.type === 'multi') && re.test(x.q) && (!opts.answer || opts.answer.test(x.options[Array.isArray(x.correct) ? x.correct[0] : x.correct])));
    if (!pool.length) { console.warn('bankQ: no match for', re); return null; }
    pool.sort((a, b) => a.q.length - b.q.length);
    return pool[0];
  };
  window.inlineQ = (q, options, correct, explanation) => ({ q, options, correct, explanation });
  window.tbl = function (head, rows, opts) {
    opts = opts || {};
    const start = opts.start == null ? 1 : opts.start, widths = opts.widths || [];
    return '<table class="tt' + (opts.cls ? ' ' + opts.cls : '') + '"><tr>' +
      head.map((h, i) => '<th' + (widths[i] ? ' style="width:' + widths[i] + '"' : '') + '>' + h + '</th>').join('') + '</tr>' +
      rows.map((r, i) => '<tr' + (opts.noReveal ? '' : ' class="reveal" data-at="' + (start + i) + '"') + '>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</table>';
  };
  window.ex = (s) => '<span class="mono">' + s + '</span>';
  // narration for an exam-check slide
  window.eqSay = (lead) => (lead || 'Exam check.') + ' Read the question, click the answer you would pick, and only then look at the explanation. Correct answers earn ten points; three in a row earns a streak bonus.';

  // --- kickoff -----------------------------------------------------------------
  D.push({ t: 'title', kicker: 'AWS Certified Solutions Architect &ndash; Associate &middot; SAA-C03 &middot; Study kickoff',
    title: 'Pass the Solutions Architect.<br><em>Know what they are really asking.</em>',
    sub: 'The map of the exam &middot; every service family in one lap &middot; the pairs people mix up &middot; how to study from here',
    say: 'Welcome to the Solutions Architect Associate kickoff. This deck is a map, not a textbook. In about ninety minutes we walk once around every service family the exam uses, stop at the pairs of services that people mix up, and end with a four-week study plan built on the practice tools on this site. Click or press the right arrow to move forward. Exam-check slides are interactive: pick an answer before the reveal and collect points.' });

  D.push({ t: 'stats',
    stats: [['65', 'questions (50 scored)'], ['130', 'minutes'], ['720', 'of 1000 to pass'], ['~2', 'minutes per question']],
    fig: V.donut({ w: 720, h: 300, center: 'SAA-C03', start: 1, items: [
      { label: 'Design Secure Architectures', value: 30, hue: C.GREEN },
      { label: 'Design Resilient Architectures', value: 26, hue: C.BLUE },
      { label: 'Design High-Performing Architectures', value: 24, hue: C.ACC },
      { label: 'Design Cost-Optimized Architectures', value: 20, hue: C.GOLD }] }),
    note: 'Every domain is a <b>lens</b>, not a service list. The same S3 bucket shows up in all four.',
    say: 'The exam in numbers. Sixty-five questions, of which fifty are scored and fifteen are unscored experiments you cannot tell apart. One hundred thirty minutes, so about two minutes per question. Seven hundred twenty out of one thousand passes. The four domains are security at thirty percent, resilience at twenty-six, performance at twenty-four, and cost at twenty. Treat each domain as a lens: the same S3 bucket can be a security question, a resilience question, a performance question, or a cost question. The wording tells you which.' });

  D.push({ t: 'visual', crumb: 'Kickoff · Anatomy of a question', title: 'Every question has <em>three parts</em>', side: true,
    fig: V.flow({ w: 760, h: 210, bw: 200, nodes: [
      { label: 'Scenario', sub: 'what is already there', icon: 'map', hue: C.BLUE },
      { label: 'Constraint', sub: 'the words in CAPITALS', icon: 'flag', hue: C.ACC },
      { label: 'Distractors', sub: 'work, but break the constraint', icon: 'x', hue: C.MUTED }] }),
    points: [
      { at: 1, txt: '<b>Scenario</b>: sketch it. The answer usually <i>extends</i> what exists.' },
      { at: 2, txt: '<b>Constraint</b>: LEAST operational overhead, MOST cost-effective, highly available, no public internet. This is the real question.' },
      { at: 3, txt: '<b>Distractors</b>: technically possible, wrong for a nameable reason.' }],
    take: 'Two answers both work? The <b>managed service with fewer moving parts</b> wins, unless the constraint says otherwise.',
    say: 'Every question has three parts. First the scenario: a company runs a three-tier app on EC2 behind a load balancer with an RDS database. Sketch it in your head and notice what is already there, because the right answer usually extends it rather than replaces it. Second, the constraint, often in capital letters: least operational overhead, most cost-effective, highly available. That is the actual question. Third, the distractors: options that would work but violate the constraint, use a tool at the wrong layer, or make you do work AWS would do for you. When two answers both work, the managed service with fewer moving parts wins.' });

  D.push({ t: 'visual', crumb: 'Kickoff · Keyword decoder', title: 'The phrase <em>hands you</em> the answer',
    fig: V.cards({ w: 1290, cols: 4, items: [
      { title: 'least operational overhead', sub: 'Lambda, Fargate, Aurora Serverless, DynamoDB, S3, anything managed', icon: 'bolt', hue: C.ACC, tag: 'serverless' },
      { title: 'most cost-effective', sub: 'S3 IA and Glacier tiers, Spot, Savings Plans, gp3, serverless for spiky load', icon: 'coin', hue: C.GOLD, tag: 'right-size' },
      { title: 'highly available', sub: 'Multi-AZ, ASG across AZs, ALB, RDS Multi-AZ, EFS', icon: 'shield', hue: C.BLUE, tag: 'survive an AZ' },
      { title: 'disaster recovery + RTO / RPO', sub: 'backup & restore, pilot light, warm standby, multi-site', icon: 'clock', hue: C.PLUM, tag: 'pick a tier' },
      { title: 'decouple / buffer spikes', sub: 'SQS; SNS for fan-out; Kinesis for streams', icon: 'queue', hue: C.OLIVE, tag: 'queue it' },
      { title: 'must not traverse the internet', sub: 'VPC endpoints, PrivateLink, Direct Connect, VPN', icon: 'lock', hue: C.GREEN, tag: 'private path' },
      { title: 'users worldwide / low latency', sub: 'CloudFront, Global Accelerator, Route 53 latency, Global Tables, Aurora Global', icon: 'globe', hue: C.TEAL, tag: 'edge / multi-region' },
      { title: 'compliance / immutable / audit', sub: 'CloudTrail, Config, S3 Object Lock, Vault Lock, KMS with logging', icon: 'eye', hue: C.INK, tag: 'prove and lock' }] }),
    say: 'Memorize this decoder. Least operational overhead means serverless or fully managed. Most cost-effective means the right storage tier, Spot, or a Savings Plan. Highly available means survive the loss of one availability zone. Disaster recovery with RTO and RPO numbers means pick one of the four DR tiers. Decouple or buffer means put a queue in the middle. Must not traverse the internet means VPC endpoints, PrivateLink, Direct Connect or VPN. Users worldwide means CloudFront, Global Accelerator, or multi-region data. Compliance and immutable mean CloudTrail, Config, and Object Lock. With these eight translations, a twelve-line scenario becomes a one-line question.' });

  D.push({ t: 'visual', crumb: 'Kickoff · The grading rubric', title: 'Well-Architected is the <em>rubric</em>', side: true,
    fig: V.mindmap({ w: 760, h: 440, r: 160, cr: 64, center: 'Well-Architected', branches: [
      { label: 'Security', items: ['D1 · 30%', 'who can reach this?'], hue: C.GREEN, icon: 'shield' },
      { label: 'Reliability', items: ['D2 · 26%', 'what if an AZ dies?'], hue: C.BLUE, icon: 'check' },
      { label: 'Performance', items: ['D3 · 24%', 'right tool, right size?'], hue: C.ACC, icon: 'bolt' },
      { label: 'Cost', items: ['D4 · 20%', 'paying for idle?'], hue: C.GOLD, icon: 'coin' },
      { label: 'Operational Excellence', items: ['hides inside "least overhead"'], hue: C.MUTED, icon: 'gear' },
      { label: 'Sustainability', items: ['rarely graded'], hue: C.MUTED, icon: 'cloud' }] }),
    points: [
      { at: 1, txt: '<b>Secure</b>: roles over keys, encrypt by default, private by default, log everything.' },
      { at: 2, txt: '<b>Resilient</b>: Multi-AZ, decouple, health checks, tested restores.' },
      { at: 3, txt: '<b>Performant</b>: cache, right database, right storage class.' },
      { at: 4, txt: '<b>Cost</b>: serverless for spiky, commitment for steady, tier for cold.' }],
    say: 'The four exam domains are four of the six Well-Architected pillars with new names. When you cannot decide between two valid answers, ask which pillar the question is grading. Secure: who can reach this and is it the least they need. Resilient: what happens when an availability zone, an instance, or a region disappears. High-performing and cost-optimized: is this the right tool at the right size. Operational excellence and sustainability are not separate domains, but they surface inside the phrase least operational overhead.' });

  D.push({ t: 'agenda', kicker: 'This deck', title: 'The <em>plan</em>',
    sub: 'One lap over every service family. Each chapter: a few diagrams, the <b>pairs people confuse</b>, interactive exam checks for points, and a dark slide pointing at the practice tools.',
    rows: [
      ['~10 min', '1', 'Compute — EC2 pricing, placement, scaling, and when not to use EC2 at all'],
      ['~12 min', '2', 'Storage — S3 classes and features, block vs file, the hybrid toolbox'],
      ['~12 min', '3', 'Databases — pick the engine, Multi-AZ vs read replica, DynamoDB extras'],
      ['~14 min', '4', 'Networking — VPC anatomy, SG vs NACL, endpoints, hybrid links, Route 53, load balancers, edge'],
      ['~12 min', '5', 'Security — IAM evaluation, identity services, encryption, perimeter and detection'],
      ['~10 min', '6', 'Integration — SQS, SNS, EventBridge, Kinesis, Step Functions, API Gateway'],
      ['~6 min', '7', 'Analytics — Athena, Redshift, EMR, Glue, Lake Formation, OpenSearch'],
      ['~8 min', '8', 'Resilience & DR — RTO/RPO, the four DR tiers, multi-region building blocks'],
      ['~8 min', '9', 'Operations, cost & migration — the observability trio, IaC, cost tools, the 7 Rs'],
      ['~8 min', '10', 'Thirty mix-ups speed round, then your study plan']],
    say: 'Here is the plan. Ten chapters, each a few minutes. Compute, storage, databases, networking, security, integration, analytics, resilience, operations and cost, and finally the speed round of easily confused pairs plus your study plan. Every chapter ends with exam checks you answer by clicking, and a dark practice slide that links straight into the quiz for that topic.' });
})();
