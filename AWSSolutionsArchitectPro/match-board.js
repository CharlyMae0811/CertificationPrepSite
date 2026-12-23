// ============================================================================
// match-board.js — interactive drag & drop board for type:"match" questions.
// Used by quiz.html (Quiz Me) and mock-exam.html (Mock Exam).
//
// buildMatchBoard(container, prompts, options, state, onChange) renders a pool
// of draggable answer blocks and one drop slot per prompt. `state` is an array
// (one entry per prompt) holding the placed option index or -1; it is mutated
// in place, and onChange() fires after every placement.
//
// Interactions: HTML5 drag & drop, click-to-place (tap a block, tap a slot —
// also covers touch devices), and keyboard (Tab + Enter/Space) for
// accessibility. Returns { markResults(correct), isComplete() }.
// ============================================================================
(function () {
  'use strict';

  var CSS = [
    '.match-board { display:flex; flex-direction:column; gap:14px; }',
    '.match-pool { display:flex; flex-wrap:wrap; gap:8px; min-height:44px; padding:10px;',
    '  border:1.5px dashed var(--line,#d8d2c4); border-radius:10px;',
    '  background:rgba(255,255,255,0.45); align-items:center; }',
    '.match-pool-hint, .match-slot-hint { font-size:8.5pt; color:var(--muted,#8a8275); font-style:italic; }',
    '.match-chip { font-size:9.5pt; font-weight:600; color:var(--ink,#16130f); background:#fff;',
    '  border:1.5px solid var(--line,#d8d2c4); border-radius:8px; padding:7px 12px;',
    '  cursor:grab; user-select:none; -webkit-user-select:none; transition:border-color .15s, box-shadow .15s; }',
    '.match-chip:hover { border-color:var(--accent,#c75b12); }',
    '.match-chip.selected { border-color:var(--accent,#c75b12); box-shadow:0 0 0 2px rgba(199,91,18,0.25); }',
    '.match-chip.dragging { opacity:0.4; }',
    '.match-rows { display:flex; flex-direction:column; gap:8px; }',
    '.match-row { display:flex; align-items:center; gap:12px; }',
    '.match-prompt { flex:1; font-size:9.5pt; line-height:1.45; }',
    '.match-slot { min-width:170px; max-width:45%; min-height:38px; display:flex; align-items:center;',
    '  gap:8px; padding:4px 8px; border:1.5px dashed var(--line,#d8d2c4); border-radius:8px;',
    '  background:rgba(255,255,255,0.45); }',
    '.match-slot.filled { border-style:solid; }',
    '.match-pool.drop-hover, .match-slot.drop-hover { border-color:var(--accent,#c75b12); background:rgba(199,91,18,0.07); }',
    '.match-slot.correct { border-color:#3d7a4a; background:rgba(61,122,74,0.08); }',
    '.match-slot.wrong { border-color:#b5442a; background:rgba(181,68,42,0.07); }',
    '.match-slot.correct .match-chip { border-color:#3d7a4a; color:#3d7a4a; }',
    '.match-slot.wrong .match-chip { border-color:#b5442a; color:#b5442a; text-decoration:line-through; }',
    '.match-fix { font-size:8.5pt; font-weight:600; color:#3d7a4a; white-space:nowrap; }',
    '@media (max-width:620px) { .match-row { flex-direction:column; align-items:stretch; } .match-slot { max-width:none; } }'
  ].join('\n');

  function ensureStyle() {
    if (document.getElementById('match-board-style')) return;
    var s = document.createElement('style');
    s.id = 'match-board-style';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  window.buildMatchBoard = function (container, prompts, options, state, onChange) {
    ensureStyle();
    onChange = onChange || function () {};
    var selected = null;   // option index picked via click/keyboard
    var dragOpt = null;    // option index currently being dragged
    var locked = false;
    var results = null;    // correct[] after grading

    // Place option `opt` into slot `slotIdx` (-1 = back to the pool).
    // A block already in the target slot returns to the pool automatically.
    function setSlot(slotIdx, opt) {
      if (locked) return;
      var prev = state.indexOf(opt);
      if (prev !== -1) state[prev] = -1;
      if (slotIdx !== -1) state[slotIdx] = opt;
      selected = null;
      onChange();
      render();
    }

    function chipEl(opt) {
      var c = document.createElement('div');
      c.className = 'match-chip' + (selected === opt ? ' selected' : '');
      c.textContent = options[opt];
      c.setAttribute('role', 'button');
      c.setAttribute('aria-pressed', selected === opt ? 'true' : 'false');
      c.setAttribute('aria-label', 'Answer block: ' + options[opt]);
      if (locked) return c;
      c.tabIndex = 0;
      c.draggable = true;
      c.addEventListener('dragstart', function (e) {
        try { e.dataTransfer.setData('text/plain', String(opt)); e.dataTransfer.effectAllowed = 'move'; } catch (err) {}
        dragOpt = opt;
        c.classList.add('dragging');
      });
      c.addEventListener('dragend', function () { dragOpt = null; c.classList.remove('dragging'); });
      c.addEventListener('click', function (e) {
        e.stopPropagation();
        selected = selected === opt ? null : opt;
        render();
      });
      c.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          selected = selected === opt ? null : opt;
          render();
        }
      });
      return c;
    }

    function makeDropTarget(el, slotIdx) {
      el.addEventListener('dragover', function (e) {
        if (locked) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        el.classList.add('drop-hover');
      });
      el.addEventListener('dragleave', function () { el.classList.remove('drop-hover'); });
      el.addEventListener('drop', function (e) {
        if (locked) return;
        e.preventDefault();
        el.classList.remove('drop-hover');
        var opt = dragOpt;
        if (opt === null) {
          var d = parseInt(e.dataTransfer.getData('text/plain'), 10);
          if (!isNaN(d)) opt = d;
        }
        if (opt !== null) setSlot(slotIdx, opt);
      });
      el.addEventListener('click', function () {
        if (!locked && selected !== null) setSlot(slotIdx, selected);
      });
      el.addEventListener('keydown', function (e) {
        if (locked || selected === null) return;
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSlot(slotIdx, selected); }
      });
    }

    function render() {
      container.innerHTML = '';
      var board = document.createElement('div');
      board.className = 'match-board';

      var pool = document.createElement('div');
      pool.className = 'match-pool';
      pool.setAttribute('aria-label', 'Unplaced answer blocks');
      var inPool = [];
      for (var o = 0; o < options.length; o++) if (state.indexOf(o) === -1) inPool.push(o);
      if (inPool.length === 0) {
        var hint = document.createElement('span');
        hint.className = 'match-pool-hint';
        hint.textContent = locked ? '' : 'all blocks placed — drag one back here to change your answer';
        pool.appendChild(hint);
      }
      inPool.forEach(function (o) { pool.appendChild(chipEl(o)); });
      if (!locked) makeDropTarget(pool, -1);
      board.appendChild(pool);

      var rows = document.createElement('div');
      rows.className = 'match-rows';
      prompts.forEach(function (p, i) {
        var row = document.createElement('div');
        row.className = 'match-row';
        var pr = document.createElement('div');
        pr.className = 'match-prompt';
        pr.textContent = (i + 1) + '. ' + p;
        row.appendChild(pr);

        var slot = document.createElement('div');
        slot.className = 'match-slot';
        slot.setAttribute('role', 'button');
        slot.setAttribute('aria-label', 'Answer slot for: ' + p);
        if (state[i] !== -1) {
          slot.classList.add('filled');
          slot.appendChild(chipEl(state[i]));
        } else {
          var ph = document.createElement('span');
          ph.className = 'match-slot-hint';
          ph.textContent = 'drop here';
          slot.appendChild(ph);
        }
        if (results) {
          var ok = state[i] === results[i];
          slot.classList.add(ok ? 'correct' : 'wrong');
          if (!ok) {
            var fix = document.createElement('span');
            fix.className = 'match-fix';
            fix.textContent = '\u2713 ' + options[results[i]];
            slot.appendChild(fix);
          }
        } else if (!locked) {
          slot.tabIndex = 0;
          makeDropTarget(slot, i);
        }
        row.appendChild(slot);
        rows.appendChild(row);
      });
      board.appendChild(rows);
      container.appendChild(board);
    }

    render();

    return {
      markResults: function (correct) { locked = true; results = correct; selected = null; render(); },
      isComplete: function () { return state.indexOf(-1) === -1; }
    };
  };
})();
