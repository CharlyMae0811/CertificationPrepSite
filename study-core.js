// ============================================================================
// study-core.js: mastery, daily streak and widget data, shared by all pages.
//
// - Every answer in Quiz Me is logged in the certification's event log with
//   the question key (k). Event logs sync across devices (see sync.js).
// - A question is MASTERED when its last two logged answers were both correct.
//   Answers logged before mastery tracking existed have no key and don't count.
// - A day counts for the STREAK when at least 10 questions were answered
//   (any certification, local time). Quiz Me answers and completed mock exams
//   both count; a mock contributes its number of questions on the day it was
//   submitted. Adding mock exams is additive, so it can never shorten a streak.
// - In the Android app, daily counts are passed to the home-screen widget.
//
// NOTE: identical copies live in the root folder and in each certification
// folder (Firefox forbids file:// pages from loading ../study-core.js).
// ============================================================================
(function () {
  'use strict';
  var DAILY_GOAL = 10;

  var CERTS = {
    aip: { name: 'AI Practitioner', code: 'AIF-C01', folder: 'AIPractitioner',
           events: 'quizEvents', history: 'quizHistory', mock: 'mockExamHistory', keyStyle: 'related',
           sections: { s1: '1. Foundation Models & GenAI', s2: '2. SageMaker Platform', s3: '3. Pre-Built AI Services',
             s4: '4. Data, Storage & Analytics', s5: '5. Compute & Architecture', s6: '6. Security, Governance & Compliance',
             a: 'A. GenAI Prompting & Controls', b: 'B. ML Task Types', c: 'C. Evaluation Metrics', d: 'D. Training & Behaviour' },
           domains: { d1: 'D1: AI/ML Fundamentals', d2: 'D2: GenAI Fundamentals', d3: 'D3: FM Applications',
             d4: 'D4: Responsible AI', d5: 'D5: Security/Compliance' } },
    saa: { name: 'Solutions Architect Associate', code: 'SAA-C03', folder: 'AWSSolutionsArchitect',
           events: 'saaQuizEvents', history: 'saaQuizHistory', mock: 'saaMockExamHistory', keyStyle: 'id',
           sections: { s1: '1. Compute', s2: '2. Storage', s3: '3. Networking & CDN', s4: '4. Databases',
             s5: '5. Security & Identity', s6: '6. High Availability', s7: '7. Cost Optimization',
             s8: '8. App Integration & Serverless', s9: '9. Analytics & Monitoring', concepts: 'Concepts' },
           domains: { d1: 'D1: Secure', d2: 'D2: Resilient', d3: 'D3: High-Performing', d4: 'D4: Cost-Optimized' } },
    abs: { name: 'AI Business Strategist', code: 'AIB-C01', folder: 'AIBusinessStrategist',
           events: 'absQuizEvents', history: 'absQuizHistory', mock: 'absMockExamHistory', keyStyle: 'related',
           sections: { s1: '1. AWS AI Services & Platforms', s2: '2. Frameworks & Governance Tools', s3: '3. Pricing & Cost Management',
             a: 'A. AI Fundamentals & GenAI', b: 'B. Strategy, KPIs & ROI', c: 'C. Governance, Risk & Responsible AI',
             d: 'D. Readiness, Change & Scaling' },
           domains: { d1: 'D1: AI Fundamentals', d2: 'D2: Strategy & Value', d3: 'D3: Governance & RAI', d4: 'D4: Readiness' } },
    sap: { name: 'Solutions Architect Professional', code: 'SAP-C02', folder: 'AWSSolutionsArchitectPro',
           events: 'sapQuizEvents', history: 'sapQuizHistory', mock: 'sapMockExamHistory', keyStyle: 'id',
           sections: { s1: '1. Compute', s2: '2. Storage', s3: '3. Networking & CDN', s4: '4. Databases',
             s5: '5. Security & Identity', s6: '6. High Availability', s7: '7. Cost Optimization',
             s8: '8. App Integration & Serverless', s9: '9. Analytics & Monitoring', concepts: 'Concepts' },
           domains: { d1: 'D1: Org Complexity', d2: 'D2: New Solutions', d3: 'D3: Continuous Improvement',
             d4: 'D4: Migration & Modernization' } },
    dea: { name: 'Data Engineer Associate', code: 'DEA-C01', folder: 'AWSDataEngineer',
           events: 'deaQuizEvents', history: 'deaQuizHistory', mock: 'deaMockExamHistory', keyStyle: 'id',
           sections: { s1: '1. Ingestion & Streaming', s2: '2. Transformation & Processing', s3: '3. Orchestration & Integration',
             s4: '4. Storage & Data Lakes', s5: '5. Databases & Warehousing', s6: '6. Catalog, Analytics & Query',
             s7: '7. AI, Vectors & ML Data', s8: '8. Monitoring, Ops & Cost', s9: '9. Security & Governance', concepts: 'Concepts' },
           domains: { d1: 'D1: Ingestion & Transformation', d2: 'D2: Data Store Management', d3: 'D3: Operations & Support',
             d4: 'D4: Security & Governance' } },
    mla: { name: 'Machine Learning Engineer Associate', code: 'MLA-C02', folder: 'AWSMLEngineer',
           events: 'mlaQuizEvents', history: 'mlaQuizHistory', mock: 'mlaMockExamHistory', keyStyle: 'id',
           sections: { s1: '1. SageMaker AI', s2: '2. Bedrock & GenAI', s3: '3. Agents', s4: '4. Data Ingestion & Prep',
             s5: '5. Vector Stores & Databases', s6: '6. AI Services', s7: '7. CI/CD & Orchestration',
             s8: '8. Monitoring & Cost', s9: '9. Security & Networking', concepts: 'Concepts' },
           domains: { d1: 'D1: Data Preparation', d2: 'D2: Model & FM Development', d3: 'D3: Deployment & MLOps',
             d4: 'D4: Monitor, Cost & Security' } },
    gai: { name: 'Generative AI Developer Professional', code: 'AIP-C01', folder: 'GenAIDeveloperPro',
           events: 'gaiQuizEvents', history: 'gaiQuizHistory', mock: 'gaiMockExamHistory', keyStyle: 'id',
           sections: { s1: '1. Bedrock Core', s2: '2. RAG & Vector Stores', s3: '3. Prompt Engineering & Management',
             s4: '4. Agents & Tools', s5: '5. Guardrails, Security & Privacy', s6: '6. Integration & Deployment',
             s7: '7. Cost, Performance & Monitoring', s8: '8. Evaluation & Troubleshooting', concepts: 'Concepts' },
           domains: { d1: 'D1: FM Integration & Data', d2: 'D2: Implementation & Integration', d3: 'D3: Safety, Security & Governance',
             d4: 'D4: Cost, Performance & Monitoring', d5: 'D5: Testing & Troubleshooting' } }
  };

  function certForPath() {
    var p = decodeURIComponent(location.pathname);
    // Check the longest folder name first (AWSSolutionsArchitectPro contains AWSSolutionsArchitect).
    var ids = Object.keys(CERTS).sort(function (a, b) { return CERTS[b].folder.length - CERTS[a].folder.length; });
    for (var i = 0; i < ids.length; i++) if (p.indexOf('/' + CERTS[ids[i]].folder + '/') >= 0) return ids[i];
    return null;
  }

  // Same key the quiz pages use for history entries.
  function keyFor(cert, q) {
    if (!q) return '';
    if (CERTS[cert].keyStyle === 'id') return q.id || (q.q ? q.q.substring(0, 80) : '');
    return q.related + '||' + (q.q || '').substring(0, 60);
  }

  function read(k, d) {
    try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; }
  }

  // ---------- mastery ----------
  // key -> number of correct answers in a row (from the event log, oldest first)
  function runs(cert) {
    var ev = read(CERTS[cert].events, []);
    if (!Array.isArray(ev)) return {};
    ev = ev.filter(function (e) { return e && e.k; }).sort(function (a, b) { return a.t - b.t; });
    var r = {};
    ev.forEach(function (e) { r[e.k] = e.ok ? (r[e.k] || 0) + 1 : 0; });
    return r;
  }
  function masteredSet(cert) {
    var r = runs(cert), out = {};
    Object.keys(r).forEach(function (k) { if (r[k] >= 2) out[k] = true; });
    return out;
  }
  function seenSet(cert) {
    var h = read(CERTS[cert].history, {}), out = {};
    Object.keys(h || {}).forEach(function (k) {
      var v = h[k] || {};
      if ((v.correct || 0) + (v.wrong || 0) > 0) out[k] = true;
    });
    return out;
  }

  // ---------- streak ----------
  function dayKey(t) {
    var d = new Date(t);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function dailyCounts() {
    var c = {};
    Object.keys(CERTS).forEach(function (id) {
      var ev = read(CERTS[id].events, []);
      (Array.isArray(ev) ? ev : []).forEach(function (e) {
        if (e && e.t) { var k = dayKey(e.t); c[k] = (c[k] || 0) + 1; }
      });
      // Completed mock exams also count. They aren't in the event log, so add
      // each exam's question count on the day it was submitted. A mock has far
      // more than the daily goal, so finishing one secures the day on its own.
      var mh = read(CERTS[id].mock, []);
      (Array.isArray(mh) ? mh : []).forEach(function (e) {
        var t = e && (e.date ? Date.parse(e.date) : e.t);
        if (t) { var k = dayKey(t); c[k] = (c[k] || 0) + (+e.total > 0 ? +e.total : DAILY_GOAL); }
      });
    });
    return c;
  }
  function shiftDay(key, n) {
    var p = key.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2] + n);
    return dayKey(d.getTime());
  }
  function streakInfo() {
    var c = dailyCounts(), today = dayKey(Date.now());
    var todayCount = c[today] || 0, doneToday = todayCount >= DAILY_GOAL;
    // Count back from today if it's done, else from yesterday (streak still alive until midnight).
    var cur = 0, d = doneToday ? today : shiftDay(today, -1);
    while ((c[d] || 0) >= DAILY_GOAL) { cur++; d = shiftDay(d, -1); }
    var best = 0, run = 0, days = Object.keys(c).sort(), prev = null;
    days.forEach(function (k) {
      if (c[k] < DAILY_GOAL) { run = 0; prev = k; return; }
      run = (prev && shiftDay(prev, 1) === k && c[prev] >= DAILY_GOAL) ? run + 1 : 1;
      best = Math.max(best, run); prev = k;
    });
    var week = [];
    for (var i = 6; i >= 0; i--) {
      var k = shiftDay(today, -i);
      week.push({ day: k, count: c[k] || 0, done: (c[k] || 0) >= DAILY_GOAL, today: i === 0 });
    }
    return { streak: cur, best: Math.max(best, cur), today: todayCount, goal: DAILY_GOAL,
             doneToday: doneToday, atRisk: !doneToday && cur > 0, week: week, counts: c };
  }

  // ---------- curated-set progress ----------
  // Progress inside the curated set needs the question list, which only quiz
  // pages (and the progress page via stats frames) have. They work it out and
  // cache the counts here so the home page and the widget can show them.
  var CSTATS_KEY = 'cpCuratedStats';
  function countIn(cert, keys) {
    var seen = seenSet(cert), mast = masteredSet(cert), st = { total: 0, seen: 0, mastered: 0 };
    Object.keys(keys).forEach(function (k) {
      st.total++;
      if (mast[k]) { st.mastered++; st.seen++; } else if (seen[k]) st.seen++;
    });
    return st;
  }
  function saveCuratedStats(cert, st) {
    var all = read(CSTATS_KEY, {}) || {};
    all[cert] = st;
    try { localStorage.setItem(CSTATS_KEY, JSON.stringify(all)); } catch (e) { }
  }
  function curatedStats(cert) { return (read(CSTATS_KEY, {}) || {})[cert] || null; }
  // On a quiz page: recount the current certification's curated progress.
  function refreshCuratedStats() {
    var cert = certForPath();
    if (!cert || typeof quizQuestions === 'undefined' || typeof quizCurated === 'undefined') return;
    var keys = {};
    quizQuestions.forEach(function (q) { if (isCurated(q)) keys[keyFor(cert, q)] = true; });
    saveCuratedStats(cert, countIn(cert, keys));
  }
  // ---------- Android home-screen widget ----------
  // The app exposes window.CertPrepNative. Only the last 60 days are sent;
  // the widget works out today's state itself, so it stays right after midnight.
  function pushWidget() {
    if (!window.CertPrepNative || !window.CertPrepNative.updateWidget) return;
    var c = dailyCounts(), recent = {}, cutoff = dayKey(Date.now() - 60 * 86400000);
    Object.keys(c).forEach(function (k) { if (k >= cutoff) recent[k] = c[k]; });
    // Per-certification seen/mastered counts for the Cert Ring widget,
    // for the whole bank and (when known) for the curated set.
    refreshCuratedStats();
    var certs = {}, cur = read(CSTATS_KEY, {});
    Object.keys(CERTS).forEach(function (id) {
      var seen = seenSet(id), mast = masteredSet(id);
      Object.keys(mast).forEach(function (k) { seen[k] = true; });
      certs[id] = { seen: Object.keys(seen).length, mastered: Object.keys(mast).length, curated: cur[id] || null };
    });
    try {
      window.CertPrepNative.updateWidget(JSON.stringify({ goal: DAILY_GOAL, days: recent, certs: certs }));
    } catch (e) { }
  }

  // Called by the quiz pages right after an answer is saved. The question and
  // result are kept (one entry) so the study mascot can explain the last mistake.
  function onAnswer(q, ok) {
    pushWidget();
    var detail = null;
    if (q && typeof ok === 'boolean') {
      var cert = certForPath();
      var corr = Array.isArray(q.correct) ? q.correct : [q.correct];
      detail = {
        t: Date.now(), cert: cert, ok: ok, q: q.q, type: q.type || 'single',
        options: Array.isArray(q.options) ? q.options : [],
        correct: corr.map(function (i) { return (q.options || [])[i]; }).filter(Boolean),
        explanation: q.explanation || '', related: q.related || '',
        section: cert && CERTS[cert].sections[q.section] || q.section || '',
        domain: cert && CERTS[cert].domains[q.domain] || q.domain || ''
      };
      try { localStorage.setItem('cpMascotLastAnswer', JSON.stringify(detail)); } catch (e) { }
    }
    try { window.dispatchEvent(new CustomEvent('certprep:answer', { detail: detail })); } catch (e) { }
  }

  // ---------- "Unmastered only" toggle used by Quiz Me ----------
  var TOGGLE_KEY = 'cpUnmasteredOnly';
  function unmasteredOnly() { return localStorage.getItem(TOGGLE_KEY) === '1'; }
  function filterUnmastered(cert, list) {
    if (!unmasteredOnly()) return list;
    var m = masteredSet(cert);
    return list.filter(function (q) { return !m[keyFor(cert, q)]; });
  }
  // ---------- "Less repetitive" toggle (hides near-duplicate questions) ----------
  // <cert>/duplicates.js (generated by AWS_Question_Bank/tools/dedupe.py) defines
  // quizDuplicates: normalised stems of questions that repeat another one with
  // the same answer. On by default; the full bank is one click away.
  var REPEAT_KEY = 'cpLessRepetitive';
  function lessRepetitive() { return localStorage.getItem(REPEAT_KEY) !== '0'; }
  function normStem(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().substring(0, 200); }
  function isDuplicate(q) {
    var d = typeof quizDuplicates !== 'undefined' ? quizDuplicates : null;
    return !!(d && q && d.has(normStem(q.q)));
  }
  // ---------- "Curated" toggle (small set covering every topic, see tools/curate.py) ----------
  var CURATED_KEY = 'cpCurated';
  function curatedOnly() { return localStorage.getItem(CURATED_KEY) === '1'; }
  function isCurated(q) {
    var c = typeof quizCurated !== 'undefined' ? quizCurated : null;
    return !!(c && q && c.has(normStem(q.q)));
  }
  // Used by every quiz-data.js sourceAllowed(), so Quiz Me and Mock Exam both respect it.
  function allowedByRepetition(q) {
    if (curatedOnly() && typeof quizCurated !== 'undefined') return isCurated(q) && !isDuplicate(q);
    return !(lessRepetitive() && isDuplicate(q));
  }
  function mountRepetitionToggle(restart) {
    var bar = document.querySelector('.controls-bar') || document.querySelector('.src-group');
    if (!bar || document.getElementById('cpLessRepetitive') || typeof quizDuplicates === 'undefined') return;
    var b = document.createElement('button');
    b.id = 'cpLessRepetitive'; b.type = 'button'; b.className = 'src-chip';
    b.title = 'Hide questions that repeat another one with the same answer in a reworded scenario';
    var paint = function () {
      b.textContent = 'Less repetitive' + (lessRepetitive() ? ' (' + quizDuplicates.size + ' hidden)' : '');
      b.classList.toggle('on', lessRepetitive());
    };
    paint();
    b.addEventListener('click', function () {
      localStorage.setItem(REPEAT_KEY, lessRepetitive() ? '0' : '1');
      paint();
      if (typeof restart === 'function') restart();
    });
    var anchor = document.getElementById('cpUnmastered') || bar.querySelector('.ctrl-btn');
    if (!bar.classList.contains('controls-bar')) anchor = null; // mock exam: append after the source chips
    bar.insertBefore(b, anchor || null);
    if (typeof quizCurated !== 'undefined') {
      var c = document.createElement('button');
      c.id = 'cpCurated'; c.type = 'button'; c.className = 'src-chip';
      c.title = 'Only the curated set: the best question for each piece of knowledge, covering every topic and format';
      var paintC = function () {
        c.textContent = 'Curated (' + quizCurated.size + ')';
        c.classList.toggle('on', curatedOnly());
        b.style.opacity = curatedOnly() ? '.45' : '';
      };
      paintC();
      c.addEventListener('click', function () {
        localStorage.setItem(CURATED_KEY, curatedOnly() ? '0' : '1');
        paintC();
        if (typeof restart === 'function') restart();
      });
      bar.insertBefore(c, b.nextSibling);
    }
  }
  function mountToggle(cert, restart) {
    var bar = document.querySelector('.controls-bar');
    mountRepetitionToggle(restart);
    if (!bar || document.getElementById('cpUnmastered')) return;
    var b = document.createElement('button');
    b.id = 'cpUnmastered'; b.type = 'button';
    b.className = 'src-chip' + (unmasteredOnly() ? ' on' : '');
    b.title = 'Hide questions you answered correctly twice in a row';
    var paint = function () {
      var n = Object.keys(masteredSet(cert)).length;
      b.textContent = 'Unmastered only' + (n ? ' (' + n + ' mastered)' : '');
      b.classList.toggle('on', unmasteredOnly());
    };
    paint();
    b.addEventListener('click', function () {
      localStorage.setItem(TOGGLE_KEY, unmasteredOnly() ? '0' : '1');
      paint();
      if (typeof restart === 'function') restart();
    });
    window.addEventListener('certprep:answer', paint);
    var anchor = bar.querySelector('.ctrl-btn');
    bar.insertBefore(b, anchor || null);
  }

  window.CertPrepStudy = {
    CERTS: CERTS, DAILY_GOAL: DAILY_GOAL, certForPath: certForPath, keyFor: keyFor,
    masteredSet: masteredSet, seenSet: seenSet, runs: runs, streakInfo: streakInfo, dayKey: dayKey,
    onAnswer: onAnswer, pushWidget: pushWidget,
    unmasteredOnly: unmasteredOnly, filterUnmastered: filterUnmastered, mountToggle: mountToggle,
    lessRepetitive: lessRepetitive, isDuplicate: isDuplicate, allowedByRepetition: allowedByRepetition,
    mountRepetitionToggle: mountRepetitionToggle, curatedOnly: curatedOnly, isCurated: isCurated,
    curatedStats: curatedStats, saveCuratedStats: saveCuratedStats, countIn: countIn
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pushWidget);
  else pushWidget();
})();
