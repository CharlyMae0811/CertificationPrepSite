// SAA-C03 kickoff deck — part 3: Databases
(function () {
  'use strict';
  const D = window.DECK, V = window.V, C = V.C, bankQ = window.bankQ, eqSay = window.eqSay;
  const CR = 'Chapter 3 · Databases';

  D.push({ t: 'chapter', no: '3', title: 'Databases &mdash; <em>pick the engine, then make it survive</em>',
    goals: 'Choose the database from one line about the data, tell <b>Multi-AZ from read replicas</b>, know the Aurora and DynamoDB extras by name, and cache.',
    fig: V.mindmap({ w: 620, h: 520, r: 150, cr: 54, start: null, center: 'Databases', branches: [
      { label: 'Relational', hue: C.BLUE, icon: 'db' }, { label: 'NoSQL', hue: C.ACC, icon: 'bolt' },
      { label: 'HA vs scale', hue: C.GREEN, icon: 'shield' }, { label: 'Cache', hue: C.GOLD, icon: 'clock' }, { label: 'Special-purpose', hue: C.PLUM, icon: 'star' }] }),
    say: 'Chapter three, databases. Three skills. Choose the right database from a one-line description of the data. Tell Multi-AZ from read replicas, which is the single most tested database distinction. And know the Aurora and DynamoDB extras by name. Caching closes the chapter.' });

  D.push({ t: 'visual', crumb: CR + ' · Choosing', title: 'Which database? <em>Follow the data</em>',
    fig: V.mindmap({ w: 1290, h: 470, r: 190, cr: 70, dot: 7, center: 'What does the data look like?', branches: [
      { label: 'Relational, existing SQL', items: ['RDS: MySQL, PostgreSQL, Oracle, SQL Server', 'Aurora: MySQL/PG, 5x faster, 15 replicas'], hue: C.BLUE, icon: 'db' },
      { label: 'Key-value at any scale', items: ['DynamoDB: serverless, single-digit ms', 'MemoryDB: durable Redis as primary DB'], hue: C.ACC, icon: 'bolt' },
      { label: 'Analytics over history', items: ['Redshift: columnar warehouse, PB', 'Athena: serverless SQL on S3'], hue: C.GOLD, icon: 'chart' },
      { label: 'In-memory, microseconds', items: ['ElastiCache Redis / Memcached', 'DAX for DynamoDB'], hue: C.GREEN, icon: 'clock' },
      { label: 'Relationships', items: ['Neptune: graph, friend-of-friend, fraud rings'], hue: C.PLUM, icon: 'net' },
      { label: 'Documents', items: ['DocumentDB: MongoDB-compatible'], hue: C.TEAL, icon: 'file' },
      { label: 'Time series / ledger / Cassandra', items: ['Timestream · QLDB (immutable, verifiable) · Keyspaces'], hue: C.OLIVE, icon: 'star' }] }),
    say: 'Pick the database by following the data. Relational data with joins and an existing SQL application goes to RDS, or to Aurora when the engine is MySQL or PostgreSQL and the question stresses performance or availability. Key-value access at huge scale with no schema goes to DynamoDB. Analytics over history goes to Redshift, or Athena when it should be serverless and ad hoc. Microsecond reads go to ElastiCache, or DAX when it is specifically in front of DynamoDB. Data that is mostly relationships goes to Neptune. MongoDB documents go to DocumentDB. Time series to Timestream, an immutable verifiable ledger to QLDB, and Cassandra to Keyspaces.' });

  D.push({ t: 'visual', crumb: CR + ' · Multi-AZ vs read replica', title: 'Multi-AZ vs read replicas: <em>availability vs scale</em>',
    fig: V.arch({ w: 1290, h: 400, boxes: [
      { id: 'g1', x: 20, y: 20, w: 600, h: 360, label: 'MULTI-AZ · HIGH AVAILABILITY', group: true, hue: C.GREEN, icon: 'shield' },
      { id: 'app1', x: 260, y: 60, w: 130, h: 60, label: 'App', sub: 'one DNS endpoint', icon: 'server', hue: C.INK, at: 1 },
      { id: 'p1', x: 80, y: 220, w: 200, h: 100, label: 'Primary · AZ-a', sub: 'reads + writes', icon: 'db', hue: C.GREEN, at: 1 },
      { id: 's1', x: 360, y: 220, w: 200, h: 100, label: 'Standby · AZ-b', sub: 'not readable (RDS)', icon: 'db', hue: C.GREEN, at: 1, dash: true },
      { id: 'g2', x: 670, y: 20, w: 600, h: 360, label: 'READ REPLICAS · SCALE + DR', group: true, hue: C.BLUE, icon: 'chart' },
      { id: 'app2', x: 700, y: 60, w: 130, h: 60, label: 'App writes', icon: 'server', hue: C.INK, at: 3 },
      { id: 'rep', x: 1050, y: 60, w: 190, h: 60, label: 'Reporting / reads', icon: 'chart', hue: C.BLUE, at: 3 },
      { id: 'p2', x: 700, y: 220, w: 190, h: 100, label: 'Primary', sub: 'writes', icon: 'db', hue: C.INK, at: 3 },
      { id: 'r1', x: 940, y: 180, w: 150, h: 70, label: 'Replica', sub: 'same or other AZ', icon: 'db', hue: C.BLUE, at: 3 },
      { id: 'r2', x: 1110, y: 270, w: 150, h: 70, label: 'Replica · other Region', sub: 'promote for DR', icon: 'globe', hue: C.BLUE, at: 3 }],
      arrows: [
        { from: 'app1', to: 'p1', at: 1 }, { from: 'p1', to: 's1', at: 1, hue: C.GREEN, label: 'SYNC replication' },
        { from: 'app1', to: 's1', at: 2, hue: C.ACC, dash: true, label: 'automatic failover 1–2 min' },
        { from: 'app2', to: 'p2', at: 3 }, { from: 'p2', to: 'r1', at: 3, hue: C.BLUE, label: 'ASYNC' }, { from: 'p2', to: 'r2', at: 3, hue: C.BLUE, label: 'ASYNC' },
        { from: 'rep', to: 'r1', at: 3, hue: C.BLUE }] }),
    points: [
      { at: 1, txt: '<b>Multi-AZ</b>: synchronous standby, same endpoint. "Minimize downtime", "maintenance without outage".' },
      { at: 2, txt: 'Failover is <b>automatic</b>; DNS flips to the standby. Aurora: ~30 s, replicas double as failover targets.' },
      { at: 3, txt: '<b>Read replica</b>: asynchronous, own endpoint, up to 5 (RDS) / 15 (Aurora), cross-Region. "Read-heavy", "reporting slows the app". Promote manually for DR.' }],
    take: 'Both at once is normal. Replica encrypted <b>iff</b> the source is. Unencrypted &rarr; encrypted: snapshot, copy encrypted, restore.',
    say: 'Multi-AZ and read replicas both make copies of the database, for different reasons. Multi-AZ is about availability: a synchronous standby in another availability zone, behind the same DNS endpoint. When the primary fails, RDS flips DNS to the standby automatically within a minute or two, and the standby is not readable in the meantime. Read replicas are about scale: asynchronous copies with their own endpoints, up to five on RDS and fifteen on Aurora, in the same zone, another zone, or another region. Point reporting queries at them so they stop slowing the application. Failover to a replica is manual: you promote it. Using both together is normal. One detail the exam loves: a replica is encrypted exactly when its source is, so to encrypt an unencrypted database you snapshot, copy with encryption, and restore.' });

  D.push({ t: 'visual', crumb: CR + ' · Aurora', title: 'Aurora: <em>features by name</em>',
    fig: V.cards({ w: 1290, cols: 3, items: [
      { title: 'Cluster endpoints', sub: 'Writer → primary. Reader → load-balanced replicas. Custom → a chosen subset (big instances for analytics).', icon: 'net', hue: C.BLUE },
      { title: 'Global Database', sub: 'one primary Region, up to 5 secondaries, storage-level replication, < 1 s lag, promote in < 1 min. "Cross-Region DR with RPO of seconds."', icon: 'globe', hue: C.ACC },
      { title: 'Serverless v2', sub: 'capacity in ACUs, fine-grained scaling, Multi-AZ. "Unpredictable load", "dev / test", "pay only for what is used".', icon: 'bolt', hue: C.GREEN },
      { title: 'Backtrack', sub: 'rewind the cluster in place up to 72 h, MySQL only, no restore. "Undo a bad migration in minutes."', icon: 'clock', hue: C.PLUM },
      { title: 'Cloning', sub: 'copy-on-write clone in minutes. "Test against production data without copying it all."', icon: 'camera', hue: C.GOLD },
      { title: 'RDS Proxy', sub: 'pools connections, makes failover near-transparent. "Lambda opens too many connections", "reduce failover time for the app".', icon: 'gear', hue: C.TEAL }] }),
    take: '<b>RDS vs Aurora:</b> Aurora when MySQL/PostgreSQL + performance, availability, or global. RDS when another engine is named or "minimal change".',
    say: 'Aurora is AWS\u2019s own MySQL and PostgreSQL compatible engine, with six copies of the data across three zones and storage that grows automatically. The exam asks about its features by name. Cluster endpoints: the writer endpoint for the primary, the reader endpoint load-balancing across replicas, custom endpoints for a chosen subset. Global Database replicates to up to five regions at the storage layer with under a second of lag, and a secondary can be promoted in under a minute. Serverless version two scales capacity in fine steps for unpredictable load. Backtrack rewinds the cluster in place without a restore. Cloning makes a copy-on-write copy in minutes. RDS Proxy pools connections, which saves you when Lambda opens too many. Rule: Aurora when the engine is MySQL or PostgreSQL and the question stresses performance, availability or global reach; RDS when another engine is named.' });

  D.push({ t: 'visual', crumb: CR + ' · DynamoDB', title: 'DynamoDB: <em>the extras that get asked</em>',
    fig: V.arch({ w: 1290, h: 400, boxes: [
      { id: 'app', x: 20, y: 160, w: 150, h: 80, label: 'App', icon: 'server', hue: C.INK, at: 1 },
      { id: 'dax', x: 240, y: 160, w: 170, h: 80, label: 'DAX', sub: 'in-memory cache, same API, µs reads', icon: 'bolt', hue: C.GOLD, at: 2 },
      { id: 'tbl', x: 490, y: 120, w: 260, h: 160, label: 'Table', sub: 'on-demand or provisioned · 400 KB items · GSI / LSI · TTL · PITR 35 days', icon: 'db', hue: C.ACC, at: 1 },
      { id: 'gt', x: 490, y: 320, w: 260, h: 60, label: 'Global Tables · other Regions', sub: 'multi-active replication', icon: 'globe', hue: C.PLUM, at: 4 },
      { id: 'str', x: 850, y: 60, w: 180, h: 80, label: 'Streams', sub: 'ordered change log, 24 h', icon: 'stream', hue: C.BLUE, at: 3 },
      { id: 'lam', x: 1090, y: 60, w: 170, h: 80, label: 'Lambda', sub: 'react to every change', icon: 'lambda', hue: C.BLUE, at: 3 },
      { id: 's3', x: 850, y: 240, w: 180, h: 80, label: 'S3', sub: 'large payloads → pointer in table', icon: 'bucket', hue: C.GREEN, at: 5 }],
      arrows: [
        { from: 'app', to: 'dax', at: 2, hue: C.GOLD }, { from: 'dax', to: 'tbl', at: 2, hue: C.GOLD }, { from: 'app', to: 'tbl', at: 1, hue: C.MUTED, dash: true },
        { from: 'tbl', to: 'str', at: 3, hue: C.BLUE }, { from: 'str', to: 'lam', at: 3, hue: C.BLUE },
        { from: 'tbl', to: 'gt', at: 4, hue: C.PLUM, label: 'needs Streams' }, { from: 'tbl', to: 's3', at: 5, hue: C.GREEN, label: '> 400 KB' }] }),
    points: [
      { at: 1, txt: '<b>On-Demand</b> for spiky, <b>Provisioned</b> (+ auto scaling) for steady and cheaper. <b>GSI</b> = query by another attribute; <b>LSI</b> = same partition key, at creation. <b>TTL</b> expires items free. <b>PITR</b> 35 days.' },
      { at: 2, txt: '<b>DAX</b>: "read-heavy DynamoDB, microseconds, no application changes" (ElastiCache needs code).' },
      { at: 3, txt: '<b>Streams</b> &rarr; Lambda: "react to every item change", replicate to OpenSearch, audit.' },
      { at: 4, txt: '<b>Global Tables</b>: "users on several continents read and write locally".' },
      { at: 5, txt: 'Hot partition &rarr; better key, write sharding, DAX, or on-demand.' }],
    say: 'DynamoDB is serverless key-value storage with single-digit millisecond latency at any scale. The extras that get asked. Capacity modes: on-demand for spiky traffic, provisioned with auto scaling for steady traffic because it is cheaper. DAX is an in-memory cache in front of DynamoDB with the same API, so microsecond reads need no application change. Streams is an ordered change log kept for twenty-four hours that triggers Lambda, and it is what Global Tables use to replicate across regions in multi-active mode. TTL deletes expired items for free. Point-in-time recovery goes back thirty-five days. Items max out at four hundred kilobytes, so larger payloads go to S3 with a pointer in the table. A hot partition throttles one popular key; the fix is a better partition key, write sharding, DAX, or on-demand mode.' });

  D.push({ t: 'visual', crumb: CR + ' · Caching', title: 'ElastiCache: <em>Redis vs Memcached</em>', side: true,
    fig: V.faceoff({ w: 760, rowH: 70, vs: true, labels: ['data model', 'durability & HA', 'pick it when'], cols: [
      { title: 'Redis / Valkey', icon: 'shield', hue: C.ACC, items: ['rich types: sorted sets (leaderboards), pub/sub, geospatial, streams', 'replication, Multi-AZ auto-failover, snapshots, cluster-mode sharding', '"high availability", "persistence", "leaderboard", "pub/sub", "session store that must survive"'] },
      { title: 'Memcached', icon: 'bolt', hue: C.BLUE, items: ['simple key-value strings / objects', 'none: no replication, no persistence; lost on node failure', '"simplest cache", "multithreaded", "scale by adding nodes", "can lose the cache without harm"'] }] }),
    points: [
      { at: 1, txt: 'Where caches sit: <b>CloudFront</b> at the edge &middot; <b>API Gateway cache</b> &middot; <b>ElastiCache / DAX</b> before the DB &middot; <b>read replicas</b> when queries are too varied to cache.' },
      { at: 2, txt: '<b>Lazy loading</b>: cache on miss, may go stale. <b>Write-through</b>: update cache on every write, never stale, more writes. Add a <b>TTL</b> either way.' },
      { at: 3, txt: '<b>MemoryDB</b> when Redis must be the durable <i>primary</i> database.' }],
    say: 'ElastiCache gives you managed Redis or Memcached. Redis has rich data types like sorted sets for leaderboards, pub/sub, replication with Multi-AZ failover, and persistence. Memcached is a simple multithreaded key-value cache with no replication and no persistence, which is fine when losing the cache does no harm. Caches appear at several layers: CloudFront at the edge, API Gateway caching responses, ElastiCache or DAX between the application and the database, and read replicas when the queries are too varied to cache. Lazy loading fills the cache on a miss and may serve stale data; write-through updates the cache on every write. When Redis must be the durable primary database rather than a cache, the answer is MemoryDB.' });

  D.push({ t: 'eq', crumb: CR, q: bankQ(/An application stores a database passwor/), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/An Amazon RDS for MySQL database must fa/), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/A DynamoDB table must be readable and wr/), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/An application needs a relational databa/), say: eqSay() });

  D.push({ t: 'pause', module: 'Chapter 3 · Databases', mins: 12, title: 'Practice: <em>Databases</em>',
    exs: [
      { no: 'Quiz', txt: 'Quiz Me &rarr; topic <b>4. Databases</b>. 25 questions.', href: '../quiz.html?section=s4' },
      { no: 'Cards', txt: 'Flashcards &rarr; Databases stack.', href: '../flashcards.html' },
      { no: 'Write', txt: 'Multi-AZ vs read replica in four rows. Five Aurora features and five DynamoDB features by name.', hint: 'no notes' }],
    say: 'Practice time for databases. Twenty-five quiz questions, then from memory: Multi-AZ versus read replica in four rows, and five features each for Aurora and DynamoDB.' });
})();
