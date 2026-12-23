// SAA-C03 kickoff deck — part 6: Application integration & serverless, part 7: Analytics
(function () {
  'use strict';
  const D = window.DECK, V = window.V, C = V.C, bankQ = window.bankQ, eqSay = window.eqSay;
  const CR = 'Chapter 6 · Integration';

  D.push({ t: 'chapter', no: '6', title: 'Integration &mdash; <em>decouple, buffer, fan out, stream</em>',
    goals: 'SQS in detail, the SQS / SNS / EventBridge / Kinesis / MQ decision, the Kinesis family, and the orchestration pieces.',
    fig: V.mindmap({ w: 620, h: 520, r: 150, cr: 54, start: null, center: 'Integration', branches: [
      { label: 'SQS', hue: C.ACC, icon: 'queue' }, { label: 'SNS · EventBridge', hue: C.BLUE, icon: 'mail' }, { label: 'Kinesis', hue: C.GREEN, icon: 'stream' },
      { label: 'Step Functions', hue: C.PLUM, icon: 'gear' }, { label: 'API Gateway', hue: C.GOLD, icon: 'globe' }] }),
    say: 'Chapter six, integration. Resilience questions often resolve to put a queue here. You need SQS in detail, the decision between SQS, SNS, EventBridge, Kinesis and Amazon MQ, the Kinesis family, and the orchestration pieces, Step Functions and API Gateway.' });

  D.push({ t: 'visual', crumb: CR + ' · SQS', title: 'SQS: <em>the life of a message</em>',
    fig: V.arch({ w: 1290, h: 380, boxes: [
      { id: 'prod', x: 20, y: 140, w: 150, h: 80, label: 'Producer', icon: 'server', hue: C.INK, at: 1 },
      { id: 'q', x: 260, y: 120, w: 360, h: 120, label: 'Queue', sub: 'retention 4 d (1 min – 14 d) · 256 KB max · long polling 20 s · delay up to 15 min', icon: 'queue', hue: C.ACC, at: 1 },
      { id: 'cons', x: 720, y: 140, w: 160, h: 80, label: 'Consumer (ASG)', sub: 'scales on queue depth', icon: 'server', hue: C.BLUE, at: 2 },
      { id: 'vis', x: 720, y: 30, w: 300, h: 60, label: 'Visibility timeout 30 s', sub: 'hidden while processing; not deleted → reappears', hue: C.GOLD, at: 3, dash: true },
      { id: 'dlq', x: 960, y: 260, w: 300, h: 90, label: 'Dead-letter queue', sub: 'after maxReceiveCount failures · inspect · redrive', icon: 'flag', hue: C.PLUM, at: 4 },
      { id: 'fifo', x: 260, y: 290, w: 360, h: 70, label: 'FIFO queue (.fifo)', sub: 'exactly-once · strict order per group · 300 msg/s (3,000 batched)', hue: C.GREEN, at: 5, dash: true }],
      arrows: [{ from: 'prod', to: 'q', at: 1, label: 'send' }, { from: 'q', to: 'cons', at: 2, label: 'receive' }, { from: 'cons', to: 'vis', at: 3, hue: C.GOLD, dash: true },
        { from: 'cons', to: 'q', at: 3, hue: C.GOLD, label: 'delete when done', fromSide: 'bottom', toSide: 'bottom' }, { from: 'q', to: 'dlq', at: 4, hue: C.PLUM, label: 'poison message', fromSide: 'bottom', toSide: 'left' }] }),
    points: [
      { at: 1, txt: '<b>Standard</b>: unlimited throughput, at-least-once, best-effort order.' },
      { at: 2, txt: 'Scale workers on <span class="mono">ApproximateNumberOfMessagesVisible</span>.' },
      { at: 3, txt: '"Messages processed twice" &rarr; increase the <b>visibility timeout</b>.' },
      { at: 4, txt: '"Isolate messages that keep failing" &rarr; <b>DLQ</b>.' },
      { at: 5, txt: '"Order matters / no duplicates" &rarr; <b>FIFO</b>. &gt; 256 KB &rarr; pointer in S3.' }],
    say: 'The life of an SQS message. A producer sends it to the queue, where it waits up to fourteen days, two hundred fifty-six kilobytes maximum. A consumer, typically an Auto Scaling group that scales on queue depth, receives it. While the consumer works, the message is hidden for the visibility timeout, thirty seconds by default; if the consumer does not delete it in time, it reappears and gets processed twice, so the fix for duplicates is a longer visibility timeout. A message that fails too many times moves to a dead-letter queue for inspection. Standard queues give unlimited throughput with at-least-once delivery; FIFO queues give exactly-once and strict order per message group at three hundred messages per second, three thousand batched. Long polling waits up to twenty seconds instead of returning empty, which cuts cost.' });

  D.push({ t: 'visual', crumb: CR + ' · Choosing a messenger', title: 'SQS vs SNS vs EventBridge vs Kinesis vs MQ',
    fig: V.cards({ w: 1290, cols: 5, items: [
      { title: 'SQS', sub: 'Queue. Pull. One logical consumer; message deleted once processed. "Decouple", "buffer spikes", "retry safely".', icon: 'queue', hue: C.ACC, tag: 'queue' },
      { title: 'SNS', sub: 'Pub/sub. Push to many subscribers: SQS, Lambda, HTTP, email, SMS. "Fan-out to several queues", message filtering.', icon: 'mail', hue: C.BLUE, tag: 'fan-out' },
      { title: 'EventBridge', sub: 'Event bus with content-based rules, schedules, schema registry, archive & replay, SaaS partners. "React to AWS events", "cron".', icon: 'bolt', hue: C.GREEN, tag: 'route by content' },
      { title: 'Kinesis Data Streams', sub: 'Stream. Ordered shards, retained up to 365 d, replayable, many consumers read the same data. "Real-time analytics", "replay".', icon: 'stream', hue: C.PLUM, tag: 'stream' },
      { title: 'Amazon MQ', sub: 'Managed ActiveMQ / RabbitMQ with AMQP, MQTT, STOMP, JMS. Only for "migrate an existing broker without rewriting".', icon: 'server', hue: C.MUTED, tag: 'legacy protocols' }] }),
    take: '<b>SQS vs Kinesis:</b> SQS deletes after one consumer; Kinesis keeps the record for many consumers and replay. <b>SNS vs EventBridge:</b> simple fan-out vs routing on event content.',
    say: 'Five messengers. SQS is a queue: consumers pull, and a message disappears once one consumer handles it; use it to decouple and buffer. SNS is pub-sub: it pushes one message to many subscribers, queues, Lambda functions, email or SMS; use it for fan-out. EventBridge is an event bus with rules that route on the event\u2019s content, plus schedules, archive and replay, and SaaS partner events; use it to react to AWS service events or run cron. Kinesis Data Streams is a stream: ordered shards, records kept for days, replayable, and many consumers can read the same data in real time. Amazon MQ is a managed ActiveMQ or RabbitMQ broker and is only the answer when an existing application needs its protocols unchanged.' });

  D.push({ t: 'visual', crumb: CR + ' · Kinesis family', title: 'Kinesis: <em>Streams vs Firehose vs Flink</em>',
    fig: V.arch({ w: 1290, h: 380, boxes: [
      { id: 'src', x: 20, y: 150, w: 150, h: 80, label: 'Producers', sub: 'SDK, KPL, Agent, IoT', icon: 'server', hue: C.INK, at: 1 },
      { id: 'kds', x: 250, y: 130, w: 260, h: 120, label: 'Kinesis Data Streams', sub: 'shards (1 MB/s in, 2 MB/s out) or on-demand · ~200 ms · replay · enhanced fan-out', icon: 'stream', hue: C.ACC, at: 1 },
      { id: 'flink', x: 620, y: 30, w: 260, h: 90, label: 'Managed Service for Apache Flink', sub: 'SQL / Flink on the stream: windows, alerts (was Kinesis Data Analytics)', icon: 'chart', hue: C.PLUM, at: 3 },
      { id: 'lam', x: 620, y: 150, w: 260, h: 80, label: 'Lambda / KCL app', sub: 'custom consumers', icon: 'lambda', hue: C.BLUE, at: 2 },
      { id: 'fh', x: 620, y: 260, w: 260, h: 100, label: 'Amazon Data Firehose', sub: 'buffer 60 s+ / 1 MB+ · batch, compress, Parquet, Lambda transform · no code, no storage', icon: 'bolt', hue: C.GREEN, at: 4 },
      { id: 'dst', x: 990, y: 250, w: 280, h: 120, label: 'S3 · Redshift · OpenSearch · Splunk · HTTP', icon: 'bucket', hue: C.GREEN, at: 4 },
      { id: 'msk', x: 250, y: 290, w: 260, h: 70, label: 'MSK (Kafka)', sub: '"Kafka" in the question', icon: 'stream', hue: C.MUTED, at: 5, dash: true }],
      arrows: [{ from: 'src', to: 'kds', at: 1 }, { from: 'kds', to: 'lam', at: 2, hue: C.BLUE }, { from: 'kds', to: 'flink', at: 3, hue: C.PLUM }, { from: 'kds', to: 'fh', at: 4, hue: C.GREEN },
        { from: 'src', to: 'fh', at: 4, hue: C.GREEN, dash: true, fromSide: 'bottom', toSide: 'left' }, { from: 'fh', to: 'dst', at: 4, hue: C.GREEN, label: 'near real-time' }, { from: 'msk', to: 'fh', at: 5, hue: C.MUTED, dash: true }] }),
    points: [
      { at: 1, txt: '<b>Streams</b>: "real-time", "custom consumers", "replay", "ProvisionedThroughputExceeded" &rarr; more shards / better partition key.' },
      { at: 3, txt: '<b>Flink</b>: "alert if more than 100 errors in 10 seconds", sliding windows.' },
      { at: 4, txt: '<b>Firehose</b>: "load streaming data into S3 / Redshift with least effort", "convert to Parquet". Never for sub-second latency or replay.' },
      { at: 5, txt: '<b>Kinesis Video Streams</b> for camera feeds.' }],
    say: 'The Kinesis family. Kinesis Data Streams is the durable stream itself: shards you provision, or on-demand mode, about two hundred milliseconds latency, replay, and enhanced fan-out so each consumer gets its own throughput. Consumers are Lambda, custom applications, or Managed Service for Apache Flink, formerly Kinesis Data Analytics, which runs SQL or Flink on the stream for windowed aggregations and alerts like more than one hundred errors in ten seconds. Amazon Data Firehose is the delivery truck: it buffers for at least sixty seconds or one megabyte, converts to Parquet, optionally transforms with Lambda, and lands in S3, Redshift, OpenSearch or Splunk with no code and no storage of its own. Firehose is never the answer when the consumer needs sub-second latency or replay. MSK is the answer when the question says Kafka.' });

  D.push({ t: 'visual', crumb: CR + ' · Orchestration', title: 'Step Functions, API Gateway, Lambda plumbing',
    fig: V.cards({ w: 1290, cols: 3, items: [
      { title: 'Step Functions', sub: 'Visual state machine: sequence, branch, parallel, map, retry, catch, wait, human approval. Standard: up to 1 year, exactly-once. Express: 5 min, high volume. "Orchestrate several Lambdas with error handling."', icon: 'gear', hue: C.PLUM },
      { title: 'API Gateway', sub: 'Front door for REST / HTTP / WebSocket APIs: throttling, usage plans + API keys, caching, validation, Cognito / Lambda authorizers, canaries; 29 s timeout. HTTP API = cheaper; REST = full features; private via VPC endpoint.', icon: 'globe', hue: C.GOLD },
      { title: 'AppSync', sub: 'Managed GraphQL with real-time subscriptions and offline sync. "GraphQL", "offline mobile app that syncs when back online".', icon: 'net', hue: C.TEAL },
      { title: 'Lambda triggers', sub: 'S3 / SNS / EventBridge invoke async (2 retries → DLQ / destination). SQS / Kinesis / DynamoDB Streams = event source mapping (Lambda polls). API Gateway / ALB = sync.', icon: 'lambda', hue: C.ACC },
      { title: 'Lambda concurrency', sub: 'Reserved concurrency caps a function ("too many connections to the DB" + RDS Proxy). Provisioned concurrency kills cold starts.', icon: 'bolt', hue: C.BLUE },
      { title: 'Step Functions vs SQS', sub: 'Ordered multi-step process with error handling → Step Functions. Independent work items to absorb → SQS. SWF is the legacy distractor.', icon: 'check', hue: C.GREEN }] }),
    say: 'Orchestration and APIs. Step Functions is a visual state machine with sequence, branching, parallel steps, retries and catches, waits and human approval; standard workflows run up to a year with exactly-once semantics, express workflows five minutes at high volume. API Gateway is the front door for REST, HTTP and WebSocket APIs with throttling, usage plans and API keys, caching, authorizers, and a twenty-nine second timeout. AppSync is managed GraphQL with real-time subscriptions and offline sync. Lambda plumbing: S3, SNS and EventBridge invoke Lambda asynchronously with two retries then a dead-letter destination; SQS, Kinesis and DynamoDB Streams are event source mappings that Lambda polls; API Gateway and ALB invoke synchronously. Reserved concurrency caps a function so it cannot overwhelm a database, and provisioned concurrency removes cold starts.' });

  D.push({ t: 'eq', crumb: CR, q: bankQ(/Messages in an Amazon SQS queue contain/), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/A worker sometimes fails to process a me/), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/An alarm should notify the operations te/), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/A website must ingest clickstream events/), say: eqSay() });

  D.push({ t: 'pause', module: 'Chapter 6 · Integration', mins: 10, title: 'Practice: <em>Integration</em>',
    exs: [
      { no: 'Quiz', txt: 'Quiz Me &rarr; topic <b>8. App Integration &amp; Serverless</b>. 20 questions.', href: '../quiz.html?section=s8' },
      { no: 'Write', txt: 'SQS / SNS / EventBridge / Kinesis / MQ: one sentence each on <i>when</i>. Streams vs Firehose in two lines.', hint: 'no notes' }],
    say: 'Practice time for integration. Twenty quiz questions, then one sentence each on when to use SQS, SNS, EventBridge, Kinesis and MQ.' });

  // ---------------------------------------------------------------------------
  const A = 'Chapter 7 · Analytics';
  D.push({ t: 'chapter', no: '7', title: 'Analytics &mdash; <em>mostly name recognition</em>',
    goals: 'Match a sentence to the right analytics service and know which ones are serverless.',
    fig: V.mindmap({ w: 620, h: 520, r: 150, cr: 54, start: null, center: 'Analytics', branches: [
      { label: 'Query', hue: C.ACC, icon: 'chart' }, { label: 'Warehouse', hue: C.BLUE, icon: 'db' }, { label: 'ETL', hue: C.GREEN, icon: 'gear' }, { label: 'Govern', hue: C.PLUM, icon: 'lock' }, { label: 'Visualize', hue: C.GOLD, icon: 'eye' }] }),
    say: 'Chapter seven, analytics. A short chapter. The exam does not go deep here; it wants you to match a sentence to the right service and to know which ones are serverless.' });

  D.push({ t: 'visual', crumb: A + ' · Pipeline', title: 'An analytics pipeline, <em>service by service</em>',
    fig: V.arch({ w: 1290, h: 400, boxes: [
      { id: 'src', x: 20, y: 150, w: 130, h: 80, label: 'Sources', sub: 'logs, DBs, SaaS', icon: 'server', hue: C.INK, at: 1 },
      { id: 'ing', x: 200, y: 40, w: 180, h: 70, label: 'Firehose · MSK · AppFlow', sub: 'ingest · SaaS without code', icon: 'stream', hue: C.TEAL, at: 1 },
      { id: 'dms', x: 200, y: 290, w: 180, h: 70, label: 'DMS · DataSync · Data Exchange', sub: 'databases · files · 3rd-party datasets', icon: 'truck', hue: C.TEAL, at: 1 },
      { id: 's3', x: 450, y: 130, w: 180, h: 120, label: 'S3 data lake', sub: 'Parquet / ORC, partitioned', icon: 'bucket', hue: C.ACC, at: 1 },
      { id: 'glue', x: 450, y: 300, w: 180, h: 70, label: 'Glue', sub: 'Crawler → Data Catalog · serverless ETL · DataBrew', icon: 'gear', hue: C.GREEN, at: 2 },
      { id: 'lf', x: 450, y: 30, w: 180, h: 70, label: 'Lake Formation', sub: 'row / column permissions', icon: 'lock', hue: C.PLUM, at: 3 },
      { id: 'ath', x: 720, y: 40, w: 170, h: 70, label: 'Athena', sub: 'serverless SQL on S3, pay per TB scanned', icon: 'chart', hue: C.ACC, at: 4 },
      { id: 'rs', x: 720, y: 150, w: 170, h: 80, label: 'Redshift', sub: 'warehouse · Spectrum reads S3 · serverless option', icon: 'db', hue: C.BLUE, at: 4 },
      { id: 'emr', x: 720, y: 270, w: 170, h: 70, label: 'EMR', sub: 'Spark / Hadoop clusters, Spot task nodes', icon: 'server', hue: C.OLIVE, at: 4 },
      { id: 'os', x: 720, y: 360, w: 170, h: 36, label: 'OpenSearch · log search', hue: C.MUTED, at: 4 },
      { id: 'qs', x: 1000, y: 130, w: 270, h: 120, label: 'QuickSight', sub: 'serverless BI, SPICE, embedding, natural-language Q', icon: 'eye', hue: C.GOLD, at: 5 }],
      arrows: [{ from: 'src', to: 'ing', at: 1 }, { from: 'src', to: 'dms', at: 1 }, { from: 'ing', to: 's3', at: 1 }, { from: 'dms', to: 's3', at: 1 },
        { from: 'glue', to: 's3', at: 2, hue: C.GREEN, label: 'catalog + transform' }, { from: 'lf', to: 's3', at: 3, hue: C.PLUM, label: 'govern' },
        { from: 's3', to: 'ath', at: 4 }, { from: 's3', to: 'rs', at: 4 }, { from: 's3', to: 'emr', at: 4 },
        { from: 'ath', to: 'qs', at: 5, hue: C.GOLD }, { from: 'rs', to: 'qs', at: 5, hue: C.GOLD }] }),
    points: [
      { at: 2, txt: '<b>Glue</b>: "convert CSV to Parquet", "discover schema", "central catalog", serverless ETL. <b>EMR</b> when existing Spark code or petabyte scale.' },
      { at: 3, txt: '<b>Lake Formation</b>: "fine-grained access for analysts".' },
      { at: 4, txt: '<b>Athena</b> ad hoc + serverless vs <b>Redshift</b> heavy concurrent BI. <b>Spectrum</b>: query S3 from Redshift without loading.' },
      { at: 5, txt: '<b>QuickSight</b>: "dashboards for business users", "embed analytics".' }],
    say: 'Picture an analytics pipeline. Sources land in an S3 data lake, ingested by Firehose for streams, MSK for Kafka, AppFlow for SaaS data without code, DMS for databases, DataSync for files, and Data Exchange for third-party datasets. Glue crawlers discover the schema into the Data Catalog and Glue jobs transform the data serverlessly, for example CSV to Parquet. Lake Formation governs row and column level permissions. Then you query: Athena for serverless ad hoc SQL directly on S3, paying per terabyte scanned, Redshift as a warehouse for heavy concurrent BI, with Spectrum to read S3 without loading, EMR for existing Spark or Hadoop code at petabyte scale, and OpenSearch for log search. QuickSight puts dashboards on top. Cut Athena cost with Parquet, partitioning and compression.' });

  D.push({ t: 'eq', crumb: A, q: bankQ(/A team wants streaming log data to be de/), say: eqSay() });
  D.push({ t: 'eq', crumb: A, q: bankQ(/A data team needs a serverless service t/), say: eqSay() });
  D.push({ t: 'eq', crumb: A, q: bankQ(/Analysts want to run SQL on files in Ama/), say: eqSay() });
})();
