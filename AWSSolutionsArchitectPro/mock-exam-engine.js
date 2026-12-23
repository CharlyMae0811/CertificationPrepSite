// Mock Exam Engine for AWS Solutions Architect Professional (SAP-C02)
// 75 questions, 180 minutes, 75% pass mark (750/1000)
let examDeck = [];
let examAnswers = [];
let examShuffled = [];
let currentQ = 0;
let timerInterval = null;
let timeRemaining = 180 * 60; // 180 minutes in seconds
let paused = false;

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shuffleExamOptions(q) {
  const type = q.type || 'single';
  if (type === 'order') return { options: [...q.options], correct: q.correct };
  if (type === 'match') {
    // Shuffle the draggable blocks; remap correct[promptIdx] to the new indices
    const idx = q.options.map((_, i) => i);
    shuffle(idx);
    return { options: idx.map(i => q.options[i]), correct: q.correct.map(c => idx.indexOf(c)) };
  }
  const indices = q.options.map((_, i) => i);
  shuffle(indices);
  const newOptions = indices.map(i => q.options[i]);
  let newCorrect;
  if (type === 'multi') {
    const correctSet = Array.isArray(q.correct) ? q.correct : [q.correct];
    newCorrect = correctSet.map(c => indices.indexOf(c));
  } else {
    const correctIdx = Array.isArray(q.correct) ? q.correct[0] : q.correct;
    newCorrect = indices.indexOf(correctIdx);
  }
  return { options: newOptions, correct: newCorrect };
}

// Question source toggles (AWS Practice / AI Generated / Dojo), shared with Quiz Me.
// Questions without an explicit source flag are treated as AI generated.
const SRC_KEY = 'sapSourceToggles';
function getSrcToggles() {
  return Object.assign({aws:true, ai:true, dojo:true, udemy:true}, JSON.parse(localStorage.getItem(SRC_KEY) || '{}'));
}
function sourceAllowed(q) {
  if (window.CertPrepStudy && !CertPrepStudy.allowedByRepetition(q)) return false;
  return getSrcToggles()[q.source || 'ai'] !== false;
}
function renderSrcChips() {
  const t = getSrcToggles();
  ['aws','ai','dojo','udemy'].forEach(s => {
    const el = document.getElementById('src-' + s);
    if (el) el.classList.toggle('on', t[s] !== false);
  });
}
function toggleSource(s) {
  const t = getSrcToggles();
  t[s] = !t[s];
  localStorage.setItem(SRC_KEY, JSON.stringify(t));
  renderSrcChips();
}
document.addEventListener('DOMContentLoaded', renderSrcChips);

// Match questions keep their full text as the identity key, but on screen we
// show only the instruction — the prompts render as drop rows on the board.
function examMatchInstruction(q) {
  const cut = q.q.search(/:\s*\(1\)/);
  return cut > 0 ? q.q.slice(0, cut) + ':' : q.q;
}

function buildExamDeck() {
  // Domain weights for SAP-C02: d1=20(26%), d2=22(29%), d3=18(25%), d4=15(20%) = 75
  const targets = {d1:20, d2:22, d3:18, d4:15};
  const deck = [];
  const allowed = quizQuestions.filter(sourceAllowed);

  for (const [domain, count] of Object.entries(targets)) {
    let pool = allowed.filter(q => q.domain === domain);
    pool = shuffle(pool);
    deck.push(...pool.slice(0, count));
  }

  // Fill if any domain was short
  const total = deck.length;
  if (total < 75) {
    const remaining = 75 - total;
    const usedSet = new Set(deck.map(q => q.q));
    let extras = allowed.filter(q => !usedSet.has(q.q));
    extras = shuffle(extras);
    deck.push(...extras.slice(0, remaining));
  }

  return shuffle(deck);
}

function startExam() {
  if (quizQuestions.filter(sourceAllowed).length === 0) {
    alert('No questions match the selected sources. Enable at least one source that has questions.');
    return;
  }
  examDeck = buildExamDeck();
  examAnswers = new Array(examDeck.length).fill(null);
  examShuffled = examDeck.map(q => shuffleExamOptions(q));
  currentQ = 0;
  timeRemaining = 180 * 60;
  paused = false;

  document.getElementById('startScreen').style.display = 'none';
  document.getElementById('timerBar').classList.add('visible');
  document.getElementById('examCard').classList.add('visible');
  document.getElementById('eqNav').classList.add('visible');
  document.getElementById('resultsScreen').classList.remove('visible');

  startTimer();
  renderQuestion();
}

function startTimer() {
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    if (!paused) {
      timeRemaining--;
      updateTimerDisplay();
      if (timeRemaining <= 0) {
        clearInterval(timerInterval);
        submitExam();
      }
    }
  }, 1000);
}

function updateTimerDisplay() {
  const min = Math.floor(timeRemaining / 60);
  const sec = timeRemaining % 60;
  const display = document.getElementById('timerDisplay');
  display.textContent = min + ':' + (sec < 10 ? '0' : '') + sec;
  display.classList.toggle('warning', timeRemaining < 600);
}

function togglePause() {
  paused = !paused;
  document.getElementById('pauseBtn').textContent = paused ? 'Resume' : 'Pause';
  document.getElementById('examCard').style.opacity = paused ? '0.3' : '1';
  document.getElementById('examCard').style.pointerEvents = paused ? 'none' : '';
}

function renderQuestion() {
  const q = examDeck[currentQ];
  const s = examShuffled[currentQ];
  const type = q.type || 'single';

  document.getElementById('eqNum').textContent = 'Question ' + (currentQ + 1) + ' of ' + examDeck.length;
  document.getElementById('eqText').textContent = type === 'match' ? examMatchInstruction(q) : q.q;
  document.getElementById('progressText').textContent = (currentQ + 1) + ' / ' + examDeck.length;

  const container = document.getElementById('eqOptions');
  container.innerHTML = '';

  if (type === 'match') {
    // Drag & drop board. Answer is only stored once the user places a block,
    // so untouched questions still count as unanswered in the review prompt.
    const st = Array.isArray(examAnswers[currentQ]) ? examAnswers[currentQ] : q.prompts.map(() => -1);
    buildMatchBoard(container, q.prompts, s.options, st, () => { examAnswers[currentQ] = st; });
  } else if (type === 'multi') {
    s.options.forEach((opt, i) => {
      const div = document.createElement('div');
      div.className = 'eq-option';
      if (examAnswers[currentQ] && examAnswers[currentQ].includes(i)) div.classList.add('selected');
      div.innerHTML = '<span class="checkbox">' + (div.classList.contains('selected') ? '✓' : '') + '</span><span>' + opt + '</span>';
      div.onclick = () => toggleExamMulti(div, i);
      container.appendChild(div);
    });
  } else if (type === 'order') {
    const labels = q.orderLabels || q.correct.map((_, i) => (i+1) + '.');
    q.correct.forEach((_, i) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:8px;';
      const label = document.createElement('span');
      label.style.cssText = 'font-size:9pt;font-weight:600;color:#2e86c1;min-width:100px;';
      label.textContent = labels[i];
      row.appendChild(label);
      const sel = document.createElement('select');
      sel.style.cssText = 'font-family:Inter,sans-serif;font-size:9.5pt;padding:8px 12px;border-radius:8px;border:1.5px solid rgba(46,134,193,0.2);background:rgba(255,255,255,0.7);color:#1a3d5c;cursor:pointer;flex:1;';
      sel.dataset.pos = i;
      const ph = document.createElement('option');
      ph.value = ''; ph.textContent = '— Select —';
      sel.appendChild(ph);
      s.options.forEach((opt, j) => {
        const o = document.createElement('option');
        o.value = j; o.textContent = opt;
        if (examAnswers[currentQ] && examAnswers[currentQ][i] === j) o.selected = true;
        sel.appendChild(o);
      });
      sel.onchange = () => saveOrderAnswer();
      row.appendChild(sel);
      container.appendChild(row);
    });
  } else {
    s.options.forEach((opt, i) => {
      const div = document.createElement('div');
      div.className = 'eq-option' + (examAnswers[currentQ] === i ? ' selected' : '');
      div.innerHTML = '<span class="checkbox">' + (examAnswers[currentQ] === i ? '✓' : '') + '</span><span>' + opt + '</span>';
      div.onclick = () => selectExamAnswer(i);
      container.appendChild(div);
    });
  }

  document.getElementById('prevBtn').disabled = currentQ === 0;
  document.getElementById('nextBtn').textContent = currentQ === examDeck.length - 1 ? 'Review' : 'Next →';
}

function selectExamAnswer(idx) {
  examAnswers[currentQ] = idx;
  renderQuestion();
}

function toggleExamMulti(div, idx) {
  if (!examAnswers[currentQ]) examAnswers[currentQ] = [];
  const arr = examAnswers[currentQ];
  const pos = arr.indexOf(idx);
  if (pos > -1) arr.splice(pos, 1);
  else arr.push(idx);
  renderQuestion();
}

function saveOrderAnswer() {
  const selects = document.querySelectorAll('#eqOptions select');
  examAnswers[currentQ] = [...selects].map(s => s.value === '' ? -1 : parseInt(s.value));
}

function nextQ() {
  if (currentQ < examDeck.length - 1) { currentQ++; renderQuestion(); }
  else { confirmSubmit(); }
}
function prevQ() {
  if (currentQ > 0) { currentQ--; renderQuestion(); }
}

function confirmSubmit() {
  const unanswered = examAnswers.filter(a => a === null).length;
  const msg = unanswered > 0
    ? `You have ${unanswered} unanswered question(s). Submit anyway?`
    : 'Submit your exam for grading?';
  if (confirm(msg)) submitExam();
}

function submitExam() {
  clearInterval(timerInterval);
  document.getElementById('timerBar').classList.remove('visible');
  document.getElementById('examCard').classList.remove('visible');
  document.getElementById('eqNav').classList.remove('visible');

  let totalCorrect = 0;
  const domainScores = {d1:{correct:0,total:0}, d2:{correct:0,total:0}, d3:{correct:0,total:0}, d4:{correct:0,total:0}};
  const results = [];

  examDeck.forEach((q, i) => {
    const type = q.type || 'single';
    const userAnswer = examAnswers[i];
    const s = examShuffled[i];
    let isCorrect = false;

    if (type === 'match') {
      const userMap = Array.isArray(userAnswer) ? userAnswer : [];
      isCorrect = s.correct.length === userMap.length && s.correct.every((c, idx) => c === userMap[idx]);
    } else if (type === 'multi') {
      const correctSet = Array.isArray(s.correct) ? s.correct : [s.correct];
      const userSet = Array.isArray(userAnswer) ? userAnswer : [];
      isCorrect = correctSet.length === userSet.length && correctSet.every(c => userSet.includes(c));
    } else if (type === 'order') {
      const correctOrder = s.correct;
      const userOrder = Array.isArray(userAnswer) ? userAnswer : [];
      isCorrect = correctOrder.length === userOrder.length && correctOrder.every((c, idx) => c === userOrder[idx]);
    } else {
      const correctIdx = Array.isArray(s.correct) ? s.correct[0] : s.correct;
      isCorrect = userAnswer === correctIdx;
    }

    if (isCorrect) totalCorrect++;
    const d = q.domain || 'd1';
    if (domainScores[d]) { domainScores[d].total++; if (isCorrect) domainScores[d].correct++; }
    results.push({q, s, userAnswer, isCorrect});
  });

  const pct = Math.round((totalCorrect / examDeck.length) * 100);
  const passed = pct >= 75;
  const timeTaken = (180 * 60) - timeRemaining;
  const minTaken = Math.floor(timeTaken / 60);
  const secTaken = timeTaken % 60;

  // Save to history
  const examHistory = JSON.parse(localStorage.getItem('sapMockExamHistory') || '[]');
  examHistory.push({
    date: new Date().toISOString(),
    score: pct, correct: totalCorrect, total: examDeck.length,
    passed, timeTaken, domainScores
  });
  localStorage.setItem('sapMockExamHistory', JSON.stringify(examHistory));
  // Mock exams count toward the daily streak; refresh the widget/streak now.
  try { if (window.CertPrepStudy) CertPrepStudy.pushWidget(); } catch (e) {}

  // Render results
  const domainLabelsMap = {d1:'D1: Organizational Complexity', d2:'D2: Design for New Solutions', d3:'D3: Continuous Improvement', d4:'D4: Migration & Modernization'};
  let domainHtml = '';
  for (const [d, scores] of Object.entries(domainScores)) {
    if (scores.total === 0) continue;
    const dPct = Math.round((scores.correct / scores.total) * 100);
    domainHtml += `<div class="domain-row"><span class="d-name">${domainLabelsMap[d]}</span><span class="d-score ${dPct >= 75 ? 'good' : 'bad'}">${scores.correct}/${scores.total} (${dPct}%)</span></div>`;
  }

  let reviewHtml = '';
  const bookmarks = JSON.parse(localStorage.getItem('sapQuizBookmarks') || '[]');
  results.forEach((r, i) => {
    const q = r.q;
    const type = q.type || 'single';
    // The answers were recorded against the options in the order they were shown
    // (shuffled per exam), so the review must use that same order.
    const sh = examShuffled[i];
    const shownOpts = sh.options;
    const correctIdx = Array.isArray(sh.correct) ? sh.correct : [sh.correct];
    let answerHtml = '';

    if (type === 'match') {
      // userAnswer indices refer to the shuffled options of this exam (r.s)
      const userMap = Array.isArray(r.userAnswer) ? r.userAnswer : [];
      answerHtml = q.prompts.map((p, idx) => {
        const u = userMap[idx] !== undefined ? userMap[idx] : -1;
        const ok = u === r.s.correct[idx];
        const userOpt = u >= 0 ? r.s.options[u] : 'unanswered';
        const correctOpt = r.s.options[r.s.correct[idx]];
        const pick = ok ? '<b>✓ ' + userOpt + '</b>'
                        : '<span class="wrong-pick">✗ ' + userOpt + '</span> → <b>✓ ' + correctOpt + '</b>';
        return (idx + 1) + '. ' + p + ' — ' + pick;
      }).join('<br>');
    } else if (type === 'order') {
      const userOrder = Array.isArray(r.userAnswer) ? r.userAnswer : [];
      answerHtml = '<span>Your order: ' + userOrder.map((v, idx) => {
        const isRight = v === q.correct[idx];
        return (isRight ? '<b>' : '<span class="wrong-pick">') + (v >= 0 ? q.options[v] : 'unanswered') + (isRight ? '</b>' : '</span>');
      }).join(' → ') + '</span>';
    } else if (type === 'multi') {
      const userSel = Array.isArray(r.userAnswer) ? r.userAnswer : [];
      answerHtml = shownOpts.map((opt, idx) => {
        if (correctIdx.includes(idx) && userSel.includes(idx)) return '<b>✓ ' + opt + '</b>';
        if (correctIdx.includes(idx) && !userSel.includes(idx)) return '<b>✓ ' + opt + ' (missed)</b>';
        if (!correctIdx.includes(idx) && userSel.includes(idx)) return '<span class="wrong-pick">✗ ' + opt + '</span>';
        return '';
      }).filter(x => x).join('<br>');
    } else {
      const correctOpt = shownOpts[correctIdx[0]];
      if (r.isCorrect) {
        answerHtml = '<b>✓ ' + correctOpt + '</b>';
      } else {
        const userOpt = r.userAnswer !== null ? shownOpts[r.userAnswer] : 'unanswered';
        answerHtml = '<span class="wrong-pick">✗ ' + userOpt + '</span> → <b>✓ ' + correctOpt + '</b>';
      }
    }

    reviewHtml += `<div class="review-item ${r.isCorrect ? 'correct' : 'wrong'}">
      <div class="ri-q">${i+1}. ${q.q}</div>
      <div class="ri-answer">${answerHtml}</div>
      <div class="ri-explanation">${q.explanation || ''}</div>
    </div>`;
  });

  document.getElementById('resultsScreen').innerHTML = `
    <div class="results-box">
      <h2 class="${passed ? 'pass' : 'fail'}">${passed ? 'PASSED' : 'NOT YET'} — ${pct}%</h2>
      <p style="font-size:11pt;color:#1a3d5c;font-weight:600;">${totalCorrect} / ${examDeck.length} correct</p>
      <p class="score-detail">Time: ${minTaken}m ${secTaken}s · Pass mark: 75% (750/1000)</p>
      <div class="domain-breakdown">${domainHtml}</div>
    </div>
    <h3 style="font-size:12pt;color:#1a5276;margin-bottom:12px;text-align:left;">Review All Questions</h3>
    ${reviewHtml}
    <button class="start-btn" style="margin-top:20px;" onclick="location.reload()">Take Another Exam</button>
  `;
  document.getElementById('resultsScreen').classList.add('visible');
}
