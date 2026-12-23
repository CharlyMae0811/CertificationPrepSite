// mock-exam-flags.js: "Flag for review" for the mock exam, like the real exam.
// Loaded after mock-exam-engine.js; same file in every certification folder (keep identical).
// Adds a flag button next to Previous / Next, a numbered strip to jump to any question
// (answered, flagged and current are marked), flagged/unanswered counts in the submit
// prompt, and a "Flagged" tag on those questions in the results review.
(function () {
  'use strict';
  if (typeof renderQuestion !== 'function' || typeof startExam !== 'function') return;

  var flags = [];

  var css =
    '.eq-flag-btn.on{color:#fff;background:var(--accent,#c75b12);border-color:var(--accent,#c75b12);}' +
    '.eq-grid{display:none;flex-wrap:wrap;gap:5px;justify-content:center;max-width:720px;margin:14px auto 0;}' +
    '.eq-grid.visible{display:flex;}' +
    '.eq-grid button{position:relative;width:34px;height:30px;font-family:"JetBrains Mono",monospace;font-size:8pt;' +
      'color:var(--muted,#8a8275);background:#fff;border:1px dashed var(--line,#d8d2c4);border-radius:6px;cursor:pointer;padding:0;}' +
    '.eq-grid button.answered{color:var(--ink,#16130f);border-style:solid;background:rgba(22,19,15,.04);}' +
    '.eq-grid button.flagged{border:1.5px solid var(--accent,#c75b12);color:var(--accent,#c75b12);}' +
    '.eq-grid button.flagged:after{content:"\\2691";position:absolute;top:-7px;right:-5px;font-size:8pt;color:var(--accent,#c75b12);}' +
    '.eq-grid button.current{outline:2px solid var(--ink,#16130f);outline-offset:1px;}' +
    '.eq-grid-legend{display:none;width:100%;text-align:center;margin-top:6px;font-family:"JetBrains Mono",monospace;' +
      'font-size:7pt;letter-spacing:1px;text-transform:uppercase;color:var(--muted,#8a8275);}' +
    '.eq-grid.visible + .eq-grid-legend{display:block;}' +
    '.ri-flag{display:inline-block;margin-left:8px;font-family:"JetBrains Mono",monospace;font-size:7pt;letter-spacing:1px;' +
      'text-transform:uppercase;color:var(--accent,#c75b12);border:1px solid var(--accent,#c75b12);border-radius:4px;padding:1px 6px;vertical-align:1px;}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var nav = document.getElementById('eqNav');
  var next = document.getElementById('nextBtn');
  var flagBtn = document.createElement('button');
  flagBtn.className = 'eq-nav-btn eq-flag-btn'; flagBtn.id = 'flagBtn'; flagBtn.type = 'button';
  flagBtn.onclick = function () { flags[currentQ] = !flags[currentQ]; paint(); };
  nav.insertBefore(flagBtn, next);

  var grid = document.createElement('div'); grid.className = 'eq-grid'; grid.id = 'eqGrid';
  var legend = document.createElement('div'); legend.className = 'eq-grid-legend';
  legend.textContent = 'Tap a number to jump \u00b7 solid = answered \u00b7 \u2691 = flagged';
  nav.parentNode.insertBefore(grid, nav.nextSibling);
  grid.parentNode.insertBefore(legend, grid.nextSibling);

  function answered(i) {
    var a = examAnswers[i];
    if (a === null || a === undefined) return false;
    if (Array.isArray(a)) return a.length > 0 && a.some(function (v) { return v !== -1 && v !== null && v !== undefined; });
    return true;
  }

  function buildGrid() {
    grid.innerHTML = '';
    examDeck.forEach(function (_, i) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = i + 1;
      b.onclick = function () { currentQ = i; renderQuestion(); };
      grid.appendChild(b);
    });
  }

  function paint() {
    flagBtn.textContent = flags[currentQ] ? '\u2691 Flagged' : '\u2690 Flag for review';
    flagBtn.classList.toggle('on', !!flags[currentQ]);
    if (grid.children.length !== examDeck.length) buildGrid();
    Array.prototype.forEach.call(grid.children, function (b, i) {
      b.className = (answered(i) ? 'answered' : '') + (flags[i] ? ' flagged' : '') + (i === currentQ ? ' current' : '');
    });
  }

  var origStart = startExam;
  window.startExam = startExam = function () {
    flags = [];
    origStart.apply(this, arguments);
    if (!examDeck.length) return;
    buildGrid(); grid.classList.add('visible'); paint();
  };

  var origRender = renderQuestion;
  window.renderQuestion = renderQuestion = function () {
    origRender.apply(this, arguments);
    paint();
  };

  // answers are also stored by clicks/selects that don't re-render (ordering, match board)
  document.addEventListener('change', function () { if (grid.classList.contains('visible')) setTimeout(paint, 0); }, true);
  document.addEventListener('click', function () { if (grid.classList.contains('visible')) setTimeout(paint, 0); }, true);

  window.confirmSubmit = confirmSubmit = function () {
    var open = examDeck.filter(function (_, i) { return !answered(i); }).length;
    var fl = flags.filter(Boolean).length;
    var parts = [];
    if (open) parts.push(open + ' unanswered');
    if (fl) parts.push(fl + ' flagged for review');
    var msg = parts.length ? 'You have ' + parts.join(' and ') + ' question(s). Submit anyway?' : 'Submit your exam for grading?';
    if (confirm(msg)) submitExam();
  };

  var origSubmit = submitExam;
  window.submitExam = submitExam = function () {
    origSubmit.apply(this, arguments);
    grid.classList.remove('visible');
    var items = document.querySelectorAll('#resultsScreen .review-item');
    flags.forEach(function (f, i) {
      if (!f || !items[i]) return;
      var head = items[i].querySelector('.ri-q');
      if (head) { var t = document.createElement('span'); t.className = 'ri-flag'; t.textContent = '\u2691 Flagged'; head.appendChild(t); }
    });
  };
})();
