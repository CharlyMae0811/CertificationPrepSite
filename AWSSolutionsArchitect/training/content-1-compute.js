// SAA-C03 kickoff deck — part 1: Compute
(function () {
  'use strict';
  const D = window.DECK, V = window.V, C = V.C, bankQ = window.bankQ, eqSay = window.eqSay;
  const CR = 'Chapter 1 · Compute';

  D.push({ t: 'chapter', no: '1', title: 'Compute &mdash; <em>EC2 and everything that replaces it</em>',
    goals: 'How you <b>pay</b> for EC2, where it is <b>placed</b>, how it <b>scales</b>, and when you should not use it at all.',
    fig: V.mindmap({ w: 620, h: 520, r: 150, cr: 54, start: null, center: 'Compute', branches: [
      { label: 'Pricing', hue: C.GOLD, icon: 'coin' }, { label: 'Placement', hue: C.BLUE, icon: 'map' },
      { label: 'Scaling', hue: C.GREEN, icon: 'chart' }, { label: 'Serverless', hue: C.ACC, icon: 'lambda' }, { label: 'Containers', hue: C.TEAL, icon: 'box' }] }),
    say: 'Chapter one, compute. EC2 is the most-asked service in the question bank, but the exam rarely asks what EC2 is. It asks how you pay for it, where the instances physically sit, how they scale, and increasingly, when you should not use EC2 at all and reach for Lambda, Fargate, or Batch instead.' });

  D.push({ t: 'visual', crumb: CR + ' · EC2 pricing', title: 'Seven ways to pay for the <em>same instance</em>',
    fig: V.bars({ w: 1290, labelW: 330, rowH: 50, max: 100, items: [
      { label: 'On-Demand', value: 0, text: 'full price · "unpredictable", "cannot be interrupted"', hue: C.INK },
      { label: 'Reserved Instances', value: 72, text: 'up to 72% · 1 or 3 yrs, specific family · "steady state"', hue: C.BLUE },
      { label: 'Savings Plans', value: 66, text: 'up to 66–72% · $/hour · "flexibility", also Fargate + Lambda', hue: C.TEAL },
      { label: 'Spot', value: 90, text: 'up to 90% · 2-minute warning · "fault-tolerant", "batch"', hue: C.ACC },
      { label: 'Dedicated Host', value: 0, text: 'pay per server · "per-socket licence", "hardware visibility"', hue: C.PLUM },
      { label: 'Dedicated Instance', value: 0, text: 'single-tenant · "must not share hardware"', hue: C.OLIVE },
      { label: 'Capacity Reservation', value: 0, text: 'guarantee in one AZ · "must launch during DR"', hue: C.GOLD }] }),
    take: '<b>Steady or spiky?</b> <b>Interruptible or not?</b> Those two words decide every EC2 cost question.',
    say: 'Seven ways to pay for the same instance. On-demand is full price for anything unpredictable or short. Reserved instances give up to seventy-two percent off for a one or three year commitment to a specific instance family. Savings Plans commit to dollars per hour instead, so they stay flexible across families and regions and also cover Fargate and Lambda. Spot gives up to ninety percent off but AWS can reclaim it with a two-minute warning, so it is only for fault-tolerant, stateless, or batch work. Dedicated Host gives you the whole physical server, which matters for per-socket licences. Dedicated Instance only promises single-tenant hardware. Capacity Reservation guarantees you can launch in one availability zone. Two words decide every cost question: steady or spiky, and interruptible or not.' });

  D.push({ t: 'visual', crumb: CR + ' · Placement groups', title: 'Where the instances <em>physically sit</em>', side: true,
    fig: V.svg(760, 330, [
      // cluster
      V.rev(1, `<rect x="20" y="40" width="220" height="230" rx="14" fill="${C.ACC}" opacity=".08"/>` +
        [0, 1, 2, 3, 4, 5].map((i) => `<rect class="a-fade" style="--d:${i * 0.08}s" x="${70 + (i % 3) * 42}" y="${110 + Math.floor(i / 3) * 42}" width="34" height="34" rx="6" fill="${C.ACC}"/>`).join('') +
        `<rect x="60" y="100" width="130" height="86" rx="10" fill="none" stroke="${C.ACC}" stroke-width="2" stroke-dasharray="5 4"/>` +
        V.m(130, 70, 'ONE RACK · ONE AZ', 10, C.ACC, 'text-anchor="middle"') + V.s(130, 230, 'Cluster', 20, C.ACC, 'text-anchor="middle" font-weight="600"') +
        V.t(130, 252, 'lowest latency · HPC', 12, '#4a453b', 'text-anchor="middle"')),
      // spread
      V.rev(2, `<rect x="270" y="40" width="220" height="230" rx="14" fill="${C.BLUE}" opacity=".08"/>` +
        [0, 1, 2, 3, 4, 5, 6].map((i) => `<g class="a-fade" style="--d:${i * 0.08}s"><rect x="${290 + (i % 4) * 50}" y="${105 + Math.floor(i / 4) * 60}" width="40" height="46" rx="6" fill="none" stroke="${C.BLUE}" stroke-width="1.5"/><rect x="${300 + (i % 4) * 50}" y="${115 + Math.floor(i / 4) * 60}" width="20" height="20" rx="4" fill="${C.BLUE}"/></g>`).join('') +
        V.m(380, 70, 'EACH ON ITS OWN RACK', 10, C.BLUE, 'text-anchor="middle"') + V.s(380, 230, 'Spread', 20, C.BLUE, 'text-anchor="middle" font-weight="600"') +
        V.t(380, 252, 'max 7 per AZ · critical few', 12, '#4a453b', 'text-anchor="middle"')),
      // partition
      V.rev(3, `<rect x="520" y="40" width="220" height="230" rx="14" fill="${C.GREEN}" opacity=".08"/>` +
        [0, 1, 2].map((p) => `<g class="a-fade" style="--d:${p * 0.12}s"><rect x="${538 + p * 66}" y="100" width="58" height="96" rx="8" fill="none" stroke="${C.GREEN}" stroke-width="1.5"/>` +
          [0, 1, 2, 3].map((i) => `<rect x="${546 + p * 66 + (i % 2) * 22}" y="${110 + Math.floor(i / 2) * 22}" width="18" height="18" rx="3" fill="${C.GREEN}"/>`).join('') + `</g>`).join('') +
        V.m(630, 70, 'GROUPS ON SEPARATE RACKS', 10, C.GREEN, 'text-anchor="middle"') + V.s(630, 230, 'Partition', 20, C.GREEN, 'text-anchor="middle" font-weight="600"') +
        V.t(630, 252, 'Hadoop · Kafka · Cassandra', 12, '#4a453b', 'text-anchor="middle"'))].join('')),
    points: [
      { at: 1, txt: '<b>Cluster</b>: packed together in one AZ. "HPC", "tightly coupled", "10 Gbps node-to-node".' },
      { at: 2, txt: '<b>Spread</b>: each instance on distinct hardware. "Small number of critical instances", 7 per AZ.' },
      { at: 3, txt: '<b>Partition</b>: groups of instances, groups do not share racks. "Rack-level fault isolation", large distributed systems.' }],
    take: 'Spread vs Partition: <b>few critical</b> instances vs a <b>large topology-aware</b> system.',
    say: 'Placement groups decide where instances physically sit. Cluster packs them close together in one availability zone for the lowest network latency; that is the answer for HPC and tightly coupled workloads, and the risk is that one rack failure takes everything. Spread puts each instance on its own rack, power, and network, limited to seven per zone; that is for a small number of critical instances that must never fail together. Partition groups instances into partitions that do not share racks, for large distributed systems like Hadoop, Kafka, or Cassandra that understand their own topology. The trap is spread versus partition: few critical instances versus a large topology-aware cluster.' });

  D.push({ t: 'visual', crumb: CR + ' · Auto Scaling', title: 'Auto Scaling: <em>four policies</em>', side: true,
    fig: V.svg(760, 340, [
      `<path d="M40 300 L720 300" stroke="${C.INK}" stroke-width="1.5" marker-end="url(#ar)"/><path d="M40 300 L40 40" stroke="${C.INK}" stroke-width="1.5" marker-end="url(#ar)"/>` +
      V.m(720, 322, 'time', 10, C.MUTED, 'text-anchor="end"') + V.m(30, 36, 'load', 10, C.MUTED, 'text-anchor="end"') +
      `<rect x="548" y="40" width="200" height="98" rx="10" fill="${C.PAPER}" stroke="${C.LINE}"/>`,
      V.rev(1, `<path class="a-draw" style="--len:800" d="M40 240 C120 230 160 120 220 130 S320 220 380 200 S480 90 540 110 S660 230 720 180" fill="none" stroke="${C.MUTED}" stroke-width="2"/>` +
        `<line x1="40" y1="170" x2="720" y2="170" stroke="${C.ACC}" stroke-width="2" stroke-dasharray="6 5"/>` + V.m(50, 162, 'TARGET: CPU 50%', 10, C.ACC) +
        V.s(560, 60, 'Target tracking', 16, C.ACC, 'font-weight="600"')),
      V.rev(2, `<line x1="40" y1="120" x2="720" y2="120" stroke="${C.BLUE}" stroke-width="1.5" stroke-dasharray="3 4"/>` + V.m(50, 112, '> 80%: +4', 10, C.BLUE) +
        `<line x1="40" y1="200" x2="720" y2="200" stroke="${C.BLUE}" stroke-width="1.5" stroke-dasharray="3 4"/>` + V.m(50, 212, '> 60%: +2', 10, C.BLUE) +
        V.s(560, 82, 'Step scaling', 16, C.BLUE, 'font-weight="600"')),
      V.rev(3, `<rect class="a-fade" x="200" y="40" width="60" height="260" fill="${C.GREEN}" opacity=".12"/>` + V.m(230, 290, 'MON 9AM', 9, C.GREEN, 'text-anchor="middle"') +
        V.s(560, 104, 'Scheduled', 16, C.GREEN, 'font-weight="600"')),
      V.rev(4, `<path class="a-draw" style="--len:800" d="M40 230 C120 220 160 110 220 120 S320 210 380 190 S480 80 540 100 S660 220 720 170" fill="none" stroke="${C.PLUM}" stroke-width="2" stroke-dasharray="4 4" transform="translate(-30 0)"/>` +
        V.s(560, 126, 'Predictive (ML, ahead)', 16, C.PLUM, 'font-weight="600"'))].join('')),
    points: [
      { at: 1, txt: '<b>Target tracking</b>: "keep average CPU at 50%". The default recommendation.' },
      { at: 2, txt: '<b>Step scaling</b>: alarm thresholds add different amounts per band.' },
      { at: 3, txt: '<b>Scheduled</b>: "every Monday 9 AM", "month-end batch".' },
      { at: 4, txt: '<b>Predictive</b>: ML forecast, scales <i>before</i> the recurring spike.' },
      { at: 5, txt: 'Turn on <b>ELB health checks</b> so a dead app (OS alive) gets replaced. <b>Launch templates</b>, never launch configurations.' }],
    say: 'An Auto Scaling group is a launch template plus minimum, desired, and maximum counts, spread across availability zones, driven by a policy. Target tracking keeps one metric at a value, like CPU at fifty percent, and is the default recommendation. Step scaling adds different numbers of instances at different alarm thresholds. Scheduled scaling changes capacity at a known time, like Monday nine a.m. Predictive scaling uses machine learning to scale ahead of a recurring daily pattern. Two details the exam likes: enable ELB health checks so an instance whose application died but whose operating system is fine still gets replaced, and always answer launch template, never launch configuration.' });

  D.push({ t: 'visual', crumb: CR + ' · Beyond EC2', title: 'The <em>less-you-manage</em> ladder',
    fig: V.ladder({ w: 1290, h: 420, xLabel: 'you manage everything', xRight: 'AWS manages everything', yLabel: 'less to operate', steps: [
      { label: 'EC2', sub: 'OS, patches, scaling', icon: 'server', hue: C.INK },
      { label: 'Elastic Beanstalk', sub: 'just your code; still EC2 underneath', icon: 'box', hue: C.OLIVE },
      { label: 'ECS / EKS on EC2', sub: 'you run the nodes', icon: 'box', hue: C.BLUE },
      { label: 'Fargate', sub: 'containers, no servers', icon: 'cloud', hue: C.TEAL },
      { label: 'AWS Batch', sub: 'thousands of jobs, Spot-friendly', icon: 'gear', hue: C.PLUM },
      { label: 'Lambda', sub: '15 min · 10 GB · event-driven', icon: 'lambda', hue: C.ACC }] }),
    take: '<b>Lambda vs Fargate:</b> over 15 minutes, more than 10 GB, or a long-lived process &rarr; Fargate. <b>"Kubernetes"</b> &rarr; EKS, otherwise ECS.',
    say: 'Think of compute as a ladder of how much you manage. At the bottom, EC2: you own the operating system, patching, and scaling. Elastic Beanstalk takes your code and provisions the EC2, load balancer and scaling group for you, but it is still EC2 underneath. ECS and EKS on EC2 run containers while you manage the nodes; EKS whenever the question says Kubernetes. Fargate runs containers with no servers to manage at all. AWS Batch runs thousands of container jobs with dynamic provisioning and Spot. Lambda is a function with no server: fifteen minutes maximum, ten gigabytes of memory, pay only while running. The exam rewards climbing as high as the requirements allow. Lambda versus Fargate is the common pair: anything over fifteen minutes or long-lived goes to Fargate.' });

  D.push({ t: 'visual', crumb: CR + ' · Small facts', title: 'EC2 facts the exam <em>likes</em>',
    fig: V.cards({ w: 1290, cols: 3, items: [
      { title: 'Instance metadata', sub: '169.254.169.254 · role credentials, instance ID, user data. IMDSv2 = session token = the "harden" answer.', icon: 'key', hue: C.BLUE },
      { title: 'User data', sub: 'bootstrap script, runs once at first boot as root. Repeat config → Systems Manager.', icon: 'file', hue: C.OLIVE },
      { title: 'AMI', sub: 'Region-scoped; copy to use elsewhere. Golden AMI = faster ASG launches. Share by permission, not copy.', icon: 'camera', hue: C.PLUM },
      { title: 'Instance store vs EBS root', sub: 'Instance store = fastest, lost on stop. "Scratch / buffer" → instance store. Must survive → EBS.', icon: 'disk', hue: C.ACC },
      { title: 'Elastic IP', sub: 'static public IPv4, 5 per Region, charged when idle. Prefer a load balancer or Route 53.', icon: 'net', hue: C.TEAL },
      { title: 'Hibernate', sub: 'RAM saved to encrypted EBS root; resumes with state; up to 60 days.', icon: 'clock', hue: C.GREEN }] }),
    say: 'A handful of small EC2 facts. The instance metadata service at one six nine dot two five four dot one six nine dot two five four hands out the instance id, user data and temporary role credentials; version two requires a session token and is the hardening answer. User data runs once at first boot as root. AMIs are regional, so copy them to launch in another region, and a golden AMI speeds up Auto Scaling launches. Instance store is the fastest disk but disappears on stop, so it is only for scratch and buffers. Elastic IPs are static public addresses, five per region, and you pay when they sit idle. Hibernate saves RAM to the encrypted root volume so an instance resumes where it left off.' });

  D.push({ t: 'eq', crumb: CR, q: bankQ(/An Auto Scaling group runs web servers b/), say: eqSay('First exam check of the deck.') });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/An image-processing function runs for ab/), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/A team runs containers on Amazon ECS and/), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/A database server runs 24 hours a day an/), say: eqSay() });

  D.push({ t: 'pause', module: 'Chapter 1 · Compute', mins: 10, title: 'Practice: <em>Compute</em>',
    exs: [
      { no: 'Quiz', txt: 'Quiz Me &rarr; topic <b>1. Compute</b>. Aim for 20 questions.', href: '../quiz.html?section=s1' },
      { no: 'Cards', txt: 'Flashcards &rarr; Compute stack until it is clear.', href: '../flashcards.html' },
      { no: 'Write', txt: 'From memory: the seven pricing options with one signal phrase each. Then the three placement groups.', hint: 'no notes' }],
    say: 'Practice time for compute. Open the quiz filtered to compute and do about twenty questions. Then, without notes, write the seven pricing options with one signal phrase each, and the three placement groups. If you can do that, move on.' });
})();
