// SAA-C03 kickoff deck — part 2: Storage
(function () {
  'use strict';
  const D = window.DECK, V = window.V, C = V.C, bankQ = window.bankQ, eqSay = window.eqSay;
  const CR = 'Chapter 2 · Storage';

  D.push({ t: 'chapter', no: '2', title: 'Storage &mdash; <em>object, block, file, and the bridge to on-prem</em>',
    goals: 'S3 classes and features, the S3 security model, EBS vs EFS vs FSx, and the hybrid toolbox that moves data in.',
    fig: V.mindmap({ w: 620, h: 520, r: 150, cr: 54, start: null, center: 'Storage', branches: [
      { label: 'S3 classes', hue: C.ACC, icon: 'bucket' }, { label: 'S3 features', hue: C.GOLD, icon: 'star' },
      { label: 'Block · EBS', hue: C.BLUE, icon: 'disk' }, { label: 'File · EFS / FSx', hue: C.GREEN, icon: 'file' }, { label: 'Hybrid', hue: C.PLUM, icon: 'truck' }] }),
    say: 'Chapter two, storage. S3 is the second most-asked service. You need its storage classes cold, its feature list, and its security model. Then the three non-object families, EBS, EFS and FSx, and the toolbox that bridges on-premises storage into AWS.' });

  D.push({ t: 'visual', crumb: CR + ' · S3 classes', title: 'S3 classes: <em>access pattern decides the tier</em>',
    fig: V.ladder({ w: 1290, h: 430, xLabel: 'cheapest storage · slowest retrieval', xRight: 'most expensive storage · instant', yLabel: 'cost per GB', steps: [
      { label: 'Deep Archive', sub: '180 days min · 12–48 h · "7-year retention"', icon: 'tape', hue: C.INK },
      { label: 'Glacier Flexible', sub: '90 days min · minutes to hours · "archive"', icon: 'tape', hue: C.PLUM },
      { label: 'Glacier Instant', sub: '90 days min · ms · "quarterly access"', icon: 'bolt', hue: C.BLUE },
      { label: 'One Zone-IA', sub: '30 days · 1 AZ · "re-creatable"', icon: 'disk', hue: C.OLIVE },
      { label: 'Standard-IA', sub: '30 days · retrieval fee · "monthly backups"', icon: 'file', hue: C.TEAL },
      { label: 'Intelligent-Tiering', sub: 'no min · auto-moves · "unknown pattern"', icon: 'gear', hue: C.GOLD },
      { label: 'Standard', sub: 'default · frequent access', icon: 'bucket', hue: C.ACC }] }),
    take: 'All classes: <b>11 nines durability</b>. "Minimum duration" means early deletion is <i>charged</i>, not blocked. <b>Lifecycle rules</b> move objects down the ladder.',
    say: 'S3 storage classes form a ladder from cheapest and slowest to most expensive and instant. Deep Archive at the bottom: one hundred eighty day minimum, twelve to forty-eight hours to retrieve, for seven-year retention. Glacier Flexible Retrieval: ninety day minimum, minutes to hours. Glacier Instant Retrieval: still archive pricing but millisecond access, for data touched about once a quarter. One Zone Infrequent Access: a single availability zone, cheapest of the instant tiers, only for data you can re-create. Standard Infrequent Access: thirty day minimum and a per-gigabyte retrieval fee. Intelligent-Tiering moves objects automatically and is the answer for unknown or changing access patterns. Standard at the top. Every class has eleven nines of durability. Lifecycle rules walk objects down the ladder as they age.' });

  D.push({ t: 'visual', crumb: CR + ' · S3 features', title: 'S3 features: <em>one line each</em>',
    fig: V.cards({ w: 1290, cols: 4, items: [
      { title: 'Versioning', sub: 'every version kept; delete = marker. Needed for replication and Object Lock.', icon: 'file', hue: C.ACC },
      { title: 'Replication (CRR / SRR)', sub: 'async copy to another bucket. Not retroactive → Batch Replication.', icon: 'globe', hue: C.BLUE },
      { title: 'Object Lock', sub: 'WORM. Compliance = nobody. Governance = privileged can. Legal Hold = indefinite.', icon: 'lock', hue: C.GREEN },
      { title: 'Presigned URL', sub: 'time-limited link with the creator\u2019s permissions.', icon: 'key', hue: C.GOLD },
      { title: 'Transfer Acceleration', sub: 'upload via nearest edge over AWS backbone.', icon: 'bolt', hue: C.TEAL },
      { title: 'Multipart upload', sub: 'parallel parts; required > 5 GB; clean incomplete parts by lifecycle.', icon: 'box', hue: C.PLUM },
      { title: 'Event notifications', sub: 'object created → SNS, SQS, Lambda, EventBridge.', icon: 'mail', hue: C.OLIVE },
      { title: 'S3 Select', sub: 'SQL on one object, return only matching rows.', icon: 'chart', hue: C.INK }] }),
    take: 'S3 reads are <b>strongly consistent</b> since 2020. "Eventually consistent" S3 answers are outdated.',
    say: 'The S3 feature list in one line each. Versioning keeps every version and turns a delete into a marker; it is required for replication and Object Lock. Replication copies objects asynchronously to another bucket in the same or another region, and only for new objects unless you run Batch Replication. Object Lock is write-once-read-many: compliance mode means nobody can shorten it, governance mode lets privileged users, and legal hold is indefinite. Presigned URLs give time-limited access with the creator\u2019s permissions. Transfer Acceleration uploads through the nearest edge location. Multipart upload is required above five gigabytes. Event notifications trigger Lambda, SQS, SNS or EventBridge on uploads. S3 Select runs SQL on a single object. And S3 has been strongly consistent since 2020.' });

  D.push({ t: 'visual', crumb: CR + ' · S3 security', title: 'Who can read the bucket, <em>how it is encrypted</em>', side: true,
    fig: V.arch({ w: 760, h: 380, boxes: [
      { id: 'u', x: 20, y: 150, w: 130, h: 80, label: 'Principal', sub: 'user, role, other account', icon: 'user', hue: C.BLUE, at: 1 },
      { id: 'iam', x: 200, y: 40, w: 160, h: 70, label: 'IAM policy', sub: 'identity side', hue: C.BLUE, at: 1 },
      { id: 'bp', x: 200, y: 160, w: 160, h: 70, label: 'Bucket policy', sub: 'resource side, cross-account', hue: C.GREEN, at: 2 },
      { id: 'bpa', x: 200, y: 280, w: 160, h: 70, label: 'Block Public Access', sub: 'account-level safety net', hue: C.ACC, at: 3 },
      { id: 's3', x: 440, y: 130, w: 150, h: 120, label: 'Bucket', icon: 'bucket', hue: C.INK, at: 1 },
      { id: 'kms', x: 640, y: 150, w: 100, h: 80, label: 'KMS', icon: 'key', hue: C.GOLD, at: 4 }],
      arrows: [{ from: 'u', to: 'iam', at: 1 }, { from: 'iam', to: 's3', at: 1 }, { from: 'bp', to: 's3', at: 2 }, { from: 'bpa', to: 's3', at: 3, hue: C.ACC, label: 'overrides' }, { from: 's3', to: 'kms', at: 4, label: 'SSE-KMS', hue: C.GOLD }] }),
    points: [
      { at: 1, txt: '<b>IAM policy</b>: one identity, many services.' },
      { at: 2, txt: '<b>Bucket policy</b>: "allow another account", "deny unless HTTPS", "deny unless from this VPC endpoint".' },
      { at: 3, txt: '<b>Block Public Access</b> at the account level: "no bucket can ever become public". ACLs: disable them.' },
      { at: 4, txt: '<b>SSE-S3</b> default · <b>SSE-KMS</b> "audit key use, rotate" · <b>SSE-C</b> you send the key · client-side = S3 never sees plaintext.' }],
    say: 'Who can read the bucket. Access is the sum of the identity policy on the caller, the bucket policy on the resource, and Block Public Access as the safety net on top. Bucket policies are the answer for cross-account access, for denying unencrypted transport, and for restricting a bucket to one VPC endpoint. Block Public Access at the account level guarantees no bucket can ever be made public. ACLs are legacy; the best-practice answer disables them. Encryption at rest has four flavors: SSE-S3 is the default, SSE-KMS when you need to audit or rotate keys, SSE-C when you send your own key with each request, and client-side encryption when S3 must never see plaintext.' });

  D.push({ t: 'visual', crumb: CR + ' · Block and file', title: 'EBS vs EFS vs FSx vs <em>instance store</em>',
    fig: V.faceoff({ w: 1290, rowH: 50, labels: ['attaches to', 'protocol', 'pick it when'], cols: [
      { title: 'Instance store', icon: 'bolt', hue: C.ACC, items: ['one instance, physically', 'local NVMe / SSD', '"temporary", "scratch", "highest IOPS"; gone on stop'] },
      { title: 'EBS', icon: 'disk', hue: C.BLUE, items: ['one instance, one AZ (Multi-Attach: io1/io2 only)', 'block device', 'boot volumes, databases on EC2; snapshot to move AZ'] },
      { title: 'EFS', icon: 'file', hue: C.GREEN, items: ['thousands of instances, across AZs', 'NFS · Linux only · Regional', '"shared Linux file system", Lambda / ECS shared files'] },
      { title: 'FSx', icon: 'box', hue: C.PLUM, items: ['Windows · HPC · NetApp clients', 'SMB (Windows) · Lustre (HPC, linked to S3) · ONTAP / OpenZFS', '"SMB + Active Directory" · "HPC / ML throughput" · "migrate from NetApp"'] }] }),
    say: 'Four kinds of disk. Instance store is physically attached, the fastest, and lost when the instance stops: scratch and buffers only. EBS is a block device for one instance in one availability zone; boot volumes and databases on EC2; move it to another zone with a snapshot. EFS is a shared NFS file system for thousands of Linux instances across zones, and it scales by itself. FSx is the family of specialized file systems: FSx for Windows speaks SMB and joins Active Directory, FSx for Lustre is for HPC and machine learning throughput linked to S3, and FSx for NetApp ONTAP or OpenZFS are for migrating existing NetApp or ZFS estates.' });

  D.push({ t: 'visual', crumb: CR + ' · EBS types', title: 'EBS volume types', side: true,
    fig: V.spectrum({ w: 760, h: 340, left: 'throughput · sequential · HDD', right: 'IOPS · random · SSD', items: [
      { label: 'sc1 Cold HDD', pos: 0.08, sub: 'cheapest · rarely read', hue: C.MUTED, icon: 'tape' },
      { label: 'st1 Throughput HDD', pos: 0.32, sub: '500 MB/s · logs, big data', hue: C.OLIVE, icon: 'chart' },
      { label: 'gp3 General SSD', pos: 0.62, sub: '3,000 IOPS baseline → 16,000, independent of size', hue: C.BLUE, icon: 'disk' },
      { label: 'io2 Block Express', pos: 0.92, sub: 'up to 256,000 IOPS · Multi-Attach', hue: C.ACC, icon: 'bolt' }] }),
    points: [
      { at: 1, txt: 'HDDs <b>cannot be boot volumes</b>.' },
      { at: 3, txt: '<b>gp3</b> is the default answer; gp2 ties IOPS to size.' },
      { at: 4, txt: '"Database needs more than 16,000 IOPS" &rarr; <b>io2</b>.' },
      { at: 5, txt: 'Snapshots are incremental, live in S3, copy cross-Region. <b>Fast Snapshot Restore</b>, <b>Recycle Bin</b>, <b>Data Lifecycle Manager</b>. Encrypt an unencrypted volume: snapshot &rarr; copy encrypted &rarr; new volume.' }],
    say: 'EBS volume types sit on a spectrum from throughput to IOPS. On the HDD side, sc1 cold HDD is the cheapest for rarely read data, and st1 throughput HDD handles sequential workloads like logs and big data. Neither HDD can be a boot volume. On the SSD side, gp3 is the default answer: three thousand IOPS baseline, scaling to sixteen thousand independent of size. io2 Block Express goes up to two hundred fifty-six thousand IOPS and is the only type that supports Multi-Attach. Snapshots are incremental, stored in S3, and can be copied across regions. To encrypt an existing unencrypted volume, snapshot it, copy the snapshot with encryption, and create a new volume.' });

  D.push({ t: 'visual', crumb: CR + ' · Hybrid', title: 'Getting data <em>in</em>: the hybrid toolbox',
    fig: V.arch({ w: 1290, h: 400, boxes: [
      { id: 'op', x: 20, y: 20, w: 400, h: 360, label: 'ON-PREMISES', group: true, hue: C.MUTED, icon: 'server' },
      { id: 'aws', x: 870, y: 20, w: 400, h: 360, label: 'AWS', group: true, hue: C.ACC, icon: 'cloud' },
      { id: 'app', x: 50, y: 70, w: 150, h: 80, label: 'Apps keep using a share', sub: 'NFS / SMB / iSCSI / tape', icon: 'file', hue: C.GREEN, at: 1 },
      { id: 'sgw', x: 240, y: 70, w: 150, h: 80, label: 'Storage Gateway', sub: 'File · Volume · Tape · FSx', icon: 'box', hue: C.GREEN, at: 1 },
      { id: 'nas', x: 50, y: 180, w: 150, h: 80, label: 'Existing NAS / HDFS', sub: 'migrate or sync', icon: 'disk', hue: C.BLUE, at: 2 },
      { id: 'ds', x: 240, y: 180, w: 150, h: 80, label: 'DataSync agent', sub: 'schedule · verify · 10 Gbps', icon: 'bolt', hue: C.BLUE, at: 2 },
      { id: 'pb', x: 50, y: 290, w: 150, h: 70, label: 'Petabytes, thin pipe', sub: '> 1 week over network', icon: 'tape', hue: C.PLUM, at: 3 },
      { id: 'snow', x: 240, y: 290, w: 150, h: 70, label: 'Snow family', sub: 'Snowcone · Snowball · Snowmobile', icon: 'truck', hue: C.PLUM, at: 3 },
      { id: 'part', x: 560, y: 300, w: 160, h: 70, label: 'External partners', sub: 'SFTP / FTPS / AS2', icon: 'user', hue: C.GOLD, at: 4 },
      { id: 'tf', x: 900, y: 300, w: 150, h: 70, label: 'Transfer Family', sub: 'managed SFTP endpoint', icon: 'key', hue: C.GOLD, at: 4 },
      { id: 's3', x: 1080, y: 60, w: 160, h: 90, label: 'S3', icon: 'bucket', hue: C.ACC, at: 1 },
      { id: 'efs', x: 1080, y: 180, w: 160, h: 90, label: 'EFS · FSx', icon: 'file', hue: C.ACC, at: 2 }],
      arrows: [
        { from: 'app', to: 'sgw', at: 1 }, { from: 'sgw', to: 's3', at: 1, hue: C.GREEN, label: 'cache local, store in cloud' },
        { from: 'nas', to: 'ds', at: 2 }, { from: 'ds', to: 'efs', at: 2, hue: C.BLUE, label: 'move / sync' },
        { from: 'pb', to: 'snow', at: 3 }, { from: 'snow', to: 's3', at: 3, hue: C.PLUM, dash: true, label: 'ship the device' },
        { from: 'part', to: 'tf', at: 4, hue: C.GOLD }, { from: 'tf', to: 's3', at: 4, hue: C.GOLD }] }),
    take: '<b>Gateway</b> = keep using it &middot; <b>DataSync</b> = move it &middot; <b>Snow</b> = too big for the wire &middot; <b>Transfer Family</b> = partners over SFTP',
    say: 'Four ways to bridge on-premises and AWS, and the decision is about intent. Storage Gateway lets on-premises applications keep using a file share, a block volume, or a virtual tape library while the data lives in S3; File Gateway for NFS and SMB, Volume Gateway for iSCSI in cached or stored mode, Tape Gateway to replace physical tapes. DataSync moves or synchronizes data over the network on a schedule with verification, up to ten gigabits per agent; it is for migration, not ongoing access. The Snow family ships physical devices when the data would take more than a week over the wire: Snowcone, Snowball Edge, and the Snowmobile truck. Transfer Family is a managed SFTP endpoint so external partners can drop files into S3 with their existing clients.' });

  D.push({ t: 'eq', crumb: CR, q: bankQ(/A bucket with invoices was accidentally/), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/A company stores objects whose access pa/), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/A research team runs a tightly coupled h/), say: eqSay() });
  D.push({ t: 'eq', crumb: CR, q: bankQ(/Log files in Amazon S3 are read often fo/), say: eqSay() });

  D.push({ t: 'pause', module: 'Chapter 2 · Storage', mins: 12, title: 'Practice: <em>Storage</em>',
    exs: [
      { no: 'Quiz', txt: 'Quiz Me &rarr; topic <b>2. Storage</b>. 25 questions; note which S3 class or gateway flavour you missed.', href: '../quiz.html?section=s2' },
      { no: 'Cards', txt: 'Flashcards &rarr; Storage stack.', href: '../flashcards.html' },
      { no: 'Draw', txt: 'The S3 class ladder from memory with minimum durations and retrieval times. Then EBS vs EFS vs FSx in three lines.', hint: 'no notes' }],
    say: 'Practice time for storage. Twenty-five quiz questions on the storage topic, then draw the S3 class ladder from memory with minimum durations and retrieval times.' });
})();
