// Slide engine for the SAA-C03 study kickoff deck.
// Content lives in content-*.js (each pushes onto window.DECK). This file renders the step list,
// handles reveal states, keyboard / click navigation, the jump menu, narration captions, scoring,
// and the URL hash.
//
// Step types:
//   title | stats | agenda | chapter | visual | teach | decide | speed | eq | pause | final
//   visual: { crumb, title, fig, points?, side?, say }   fig = SVG from visuals.js; reveal steps are
//           counted automatically from data-at attributes; points = short lines shown next to / under it
//   speed:  { crumb, title, sub, rows: [[name, answer], ...] }   one reveal per row
//   eq:     { crumb, q, say? }  q = bank question (quiz-data.js) or inline {q, options, correct, explanation}
//           the viewer clicks an option before the reveal; correct answers score points
//   pause:  { module, mins, title, exs: [{no, txt, hint, href}], note }
//   every step may carry `say`: the narration text (caption bar, later Polly audio)
(function () {
  'use strict';

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const strip = (html) => String(html).replace(/<[^>]+>/g, '').replace(/&mdash;/g, '\u2014').replace(/&ndash;/g, '\u2013')
    .replace(/&middot;/g, '\u00b7').replace(/&rarr;/g, '\u2192').replace(/&amp;/g, '&').replace(/&hellip;/g, '\u2026').replace(/&nbsp;/g, ' ').replace(/&le;/g, '\u2264');

  const steps = window.DECK || [];
  let si = 0, st = 0;
  const stage = document.getElementById('stage');

  // ---------------------------------------------------------------- score (gamification)
  const SCORE_KEY = 'saa-deck-score';
  let score = { pts: 0, answered: {}, streak: 0, best: 0 };
  try { score = Object.assign(score, JSON.parse(localStorage.getItem(SCORE_KEY) || '{}')); } catch (e) { /* ignore */ }
  function saveScore() { try { localStorage.setItem(SCORE_KEY, JSON.stringify(score)); } catch (e) { /* ignore */ } }
  function renderScore() {
    const el = document.getElementById('score');
    const total = steps.filter((s) => s.t === 'eq').length;
    const done = Object.keys(score.answered).length, right = Object.values(score.answered).filter(Boolean).length;
    el.innerHTML = '<b>' + score.pts + '</b> pts &middot; ' + right + '/' + done + ' of ' + total + (score.streak >= 3 ? ' &middot; \uD83D\uDD25' + score.streak : '');
    el.classList.toggle('pop', false); void el.offsetWidth; el.classList.add('pop');
  }
  window.__resetScore = () => { score = { pts: 0, answered: {}, streak: 0, best: 0 }; saveScore(); renderScore(); };

  // ---------------------------------------------------------------- reveal-step counting
  function maxState(step) {
    switch (step.t) {
      case 'stats': return 2;
      case 'speed': return step.rows.length;
      case 'eq': return 1;
      case 'teach': return step.states || 0;
      case 'visual': {
        if (step.states != null) return step.states;
        if (step._states != null) return step._states;
        const tmp = document.createElement('div');
        tmp.innerHTML = (step.fig || '') + (step.points || []).map((p, i) => '<i data-at="' + (p.at != null ? p.at : i + 1) + '"></i>').join('') + (step.html || '');
        let mx = 0; tmp.querySelectorAll('[data-at]').forEach((el) => (mx = Math.max(mx, +el.dataset.at)));
        step._states = mx; return mx;
      }
      default: return 0;
    }
  }

  // ---------------------------------------------------------------- render
  function render() {
    const step = steps[si];
    stage.innerHTML = '';
    const slide = document.createElement('div');
    slide.className = 'slide';
    stage.appendChild(slide);

    switch (step.t) {
      case 'title':
        slide.classList.add('center');
        slide.innerHTML = '<div class="kicker">' + step.kicker + '</div><h1>' + step.title + '</h1><div class="subline">' + step.sub + '</div>';
        break;

      case 'stats':
        slide.classList.add('center');
        slide.innerHTML =
          '<div class="kicker">The exam in numbers</div>' +
          '<div class="stats">' + step.stats.map((s) => '<div class="stat"><b>' + s[0] + '</b><span>' + s[1] + '</span></div>').join('') + '</div>' +
          '<div class="reveal statfig" data-at="1">' + (step.fig || '') + '</div>' +
          '<p class="subline reveal" data-at="2">' + step.note + '</p>';
        break;

      case 'agenda':
        slide.classList.add('center');
        slide.innerHTML =
          '<div class="kicker">' + step.kicker + '</div><h1 style="font-size:40px">' + step.title + '</h1>' +
          '<p class="subline" style="margin:-6px 0 14px">' + step.sub + '</p>' +
          '<div class="agenda">' + step.rows.map((r) => '<div class="ag"><span class="t">' + r[0] + '</span><span class="n">' + r[1] + '</span><span class="w">' + r[2] + '</span></div>').join('') + '</div>';
        break;

      case 'chapter':
        slide.classList.add('chapter');
        slide.innerHTML =
          (step.fig ? '<div class="ch-fig">' + step.fig + '</div>' : '') +
          '<div class="ch-no em">' + step.no + '</div><h2>' + step.title + '</h2>' +
          '<div class="ch-goals"><b>In this part</b>' + step.goals + '</div>';
        break;

      case 'visual': {
        slide.classList.add('visual-slide');
        if (step.side) slide.classList.add('side');
        const pts = (step.points || []).map((p, i) => {
          const o = typeof p === 'string' ? { txt: p } : p;
          return '<li class="reveal" data-at="' + (o.at != null ? o.at : i + 1) + '">' + o.txt + '</li>';
        }).join('');
        slide.innerHTML =
          '<div class="crumb">' + step.crumb + '</div><h2>' + step.title + '</h2>' +
          '<div class="vwrap">' +
            '<div class="vfig">' + (step.fig || '') + '</div>' +
            (pts || step.html ? '<div class="vpts">' + (pts ? '<ul>' + pts + '</ul>' : '') + (step.html || '') + '</div>' : '') +
          '</div>' +
          (step.take ? '<div class="take reveal" data-at="' + (step.takeAt || maxState(step)) + '">' + step.take + '</div>' : '');
        break;
      }

      case 'teach': {
        slide.classList.add('teach-slide');
        const body = step.fig
          ? '<div class="teach-grid' + (step.wide ? ' wide' : '') + '"><div class="tbody">' + step.html + '</div><div class="fig">' + step.fig + '</div></div>'
          : '<div class="tbody">' + step.html + '</div>';
        slide.innerHTML = '<div class="crumb">' + step.crumb + '</div><h2>' + step.title + '</h2>' + body;
        break;
      }

      case 'decide':
        slide.classList.add('center');
        slide.innerHTML =
          '<div class="kicker">' + step.kicker + '</div><h1>' + step.title + '</h1>' +
          '<div class="decide" style="grid-template-columns:repeat(' + step.cards.length + ',1fr);max-width:' + (step.cards.length * 320) + 'px">' +
            step.cards.map((c) => '<div class="card"><h5>' + c.h + '</h5><p>' + c.p + '</p><span class="when">' + c.when + '</span></div>').join('') +
          '</div>' + (step.sub ? '<div class="subline">' + step.sub + '</div>' : '');
        break;

      case 'speed':
        slide.innerHTML =
          '<div class="crumb">' + step.crumb + '</div><div class="sp-title">' + step.title + '</div><div class="sp-sub">' + step.sub + '</div>' +
          '<div class="sp-grid">' + step.rows.map((r) => '<div class="sp-row"><b>' + r[0] + '</b><i class="reveal">' + r[1] + '</i></div>').join('') + '</div>';
        break;

      case 'eq': {
        const q = step.q;
        slide.classList.add('eq-slide');
        if (!q) { slide.innerHTML = '<div class="crumb">' + step.crumb + '</div><div class="qtext">(question not found in bank)</div>'; break; }
        const corr = Array.isArray(q.correct) ? q.correct : [q.correct];
        const prev = score.answered[si];
        slide.innerHTML =
          '<div class="crumb">' + step.crumb + ' &middot; exam check <span class="pts-tag">+10 pts</span></div>' +
          '<div class="qtext">' + esc(q.q) + (q.type === 'multi' ? ' <span class="multi-tag">Select ' + corr.length + '</span>' : '') + '</div>' +
          q.options.map((o, k) =>
            '<div class="opt' + (corr.includes(k) ? ' correct' : '') + '" data-k="' + k + '"><span class="letter">' + 'ABCDEF'[k] + '</span><span>' + esc(o) + '</span></div>').join('') +
          '<div class="expl">' + esc(q.explanation || '') + '</div>' +
          '<div class="verdict"></div>';
        if (prev !== undefined) slide.classList.add('locked');
        slide.querySelectorAll('.opt').forEach((el) => el.addEventListener('click', (e) => {
          e.stopPropagation();
          if (st >= 1 || slide.classList.contains('locked')) { advance(); return; }
          const k = +el.dataset.k, ok = corr.includes(k);
          el.classList.add('picked');
          score.answered[si] = ok;
          if (ok) { score.streak++; score.pts += 10 + (score.streak >= 3 ? 5 : 0); } else { score.streak = 0; }
          score.best = Math.max(score.best, score.streak);
          saveScore(); renderScore();
          slide.querySelector('.verdict').innerHTML = ok
            ? '<span class="good">\u2713 Correct' + (score.streak >= 3 ? ' \u00b7 streak bonus +5' : '') + '</span>'
            : '<span class="bad">\u2717 Not this one</span>';
          slide.classList.add('locked');
          st = 1; applyState();
        }));
        break;
      }

      case 'pause':
        slide.classList.add('pause');
        slide.innerHTML =
          '<div class="kicker">' + esc(step.module) + (step.mins ? ' &middot; ~' + step.mins + ' min' : '') + '</div>' +
          '<h2>' + (step.title || 'Practice <em>time</em>') + '</h2>' +
          '<div class="ex-list">' + step.exs.map((e) =>
            '<div class="exl"><b>' + esc(e.no) + '</b><span>' + e.txt + '</span>' + (e.hint ? '<i>' + esc(e.hint) + '</i>' : '') +
            (e.href ? '<a class="pg" href="' + e.href + '" target="_blank" rel="noopener" style="color:#e89a55;text-decoration:none">open &rarr;</a>' : '') + '</div>').join('') + '</div>' +
          '<div class="p-note">' + (step.note || 'Wrong guesses welcome. The point is to find out what you do not know yet.') + '</div>';
        break;

      case 'final':
        slide.classList.add('center');
        slide.innerHTML = '<div class="kicker">' + step.kicker + '</div><h1>' + step.title + '</h1><div class="subline">' + step.sub + '</div>' +
          '<div class="subline" style="margin-top:30px">Your deck score: <b>' + score.pts + ' pts</b> &middot; best streak ' + score.best + ' &middot; <a href="#" id="resetScore" style="color:inherit">reset</a></div>';
        const rs = slide.querySelector('#resetScore');
        if (rs) rs.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); window.__resetScore(); render(); });
        break;
    }

    // auto-fit: hidden reveals still take layout space, so this measures the final state
    if (step.t === 'teach' || step.t === 'visual' || step.t === 'eq' || step.t === 'chapter') {
      for (const c of ['dense', 'denser', 'densest']) {
        if (slide.scrollHeight <= slide.clientHeight) break;
        slide.classList.add(c);
      }
    }
    renderCaption();
    applyState();
    history.replaceState(null, '', '#' + (si + 1));
  }

  function applyState() {
    const step = steps[si];
    const slide = stage.firstChild;
    if (step.t === 'eq') slide.classList.toggle('answered', st >= 1);
    if (step.t === 'speed') slide.querySelectorAll('.sp-row .reveal').forEach((el, i) => el.classList.toggle('on', i < st));
    slide.querySelectorAll('.reveal[data-at]').forEach((el) => el.classList.toggle('on', st >= +el.dataset.at));
    slide.querySelectorAll('[data-on]').forEach((el) => el.classList.toggle('on', el.dataset.on.split(',').map(Number).includes(st)));
    document.getElementById('counter').textContent = (si + 1) + ' / ' + steps.length;
    document.getElementById('prog').style.width = (si / (steps.length - 1)) * 100 + '%';
  }

  // ---------------------------------------------------------------- narration caption (N)
  const cap = document.getElementById('caption');
  let showCap = localStorage.getItem('saa-deck-caption') === '1';
  function renderCaption() {
    const step = steps[si];
    const txt = step.say || '';
    cap.textContent = txt;
    cap.classList.toggle('show', showCap && !!txt);
    document.body.classList.toggle('has-cap', showCap && !!txt);
  }
  function toggleCaption() { showCap = !showCap; localStorage.setItem('saa-deck-caption', showCap ? '1' : '0'); renderCaption(); }

  // ---------------------------------------------------------------- navigation
  function advance() {
    if (st < maxState(steps[si])) { st++; applyState(); }
    else if (si < steps.length - 1) { si++; st = 0; render(); }
  }
  function back() {
    if (st > 0) { st--; applyState(); }
    else if (si > 0) { si--; st = maxState(steps[si]); render(); }
  }
  function nextSlide() { if (si < steps.length - 1) { si++; st = 0; render(); } }
  function prevSlide() { if (si > 0) { si--; st = 0; render(); } }
  function goTo(idx) { si = Math.max(0, Math.min(steps.length - 1, idx)); st = 0; render(); }

  // ---------------------------------------------------------------- jump menu
  const menu = document.getElementById('menu');
  function buildMenu() {
    const items = [];
    steps.forEach((s, i) => {
      const prev = steps[i - 1];
      if (s.t === 'title') items.push({ i, l: 0, no: '', txt: 'Kickoff' });
      else if (s.t === 'chapter') items.push({ i, l: 0, no: s.no, txt: strip(s.title) });
      else if (s.t === 'stats') items.push({ i, l: 1, tag: 'intro', txt: 'The exam in numbers' });
      else if (s.t === 'agenda') items.push({ i, l: 1, tag: 'intro', txt: strip(s.title) });
      else if (s.t === 'teach' || s.t === 'visual') items.push({ i, l: 1, tag: s.crumb.split('·').pop().trim(), txt: strip(s.title) });
      else if (s.t === 'decide') items.push({ i, l: 1, tag: 'recap', txt: strip(s.title) });
      else if (s.t === 'speed') items.push({ i, l: 1, tag: 'speed', txt: strip(s.title) });
      else if (s.t === 'pause') items.push({ i, l: 1, tag: 'practice', txt: s.title ? strip(s.title) : 'Practice time' });
      else if (s.t === 'eq' && (!prev || prev.t !== 'eq')) {
        let n = 0; for (let k = i; k < steps.length && steps[k].t === 'eq'; k++) n++;
        items.push({ i, l: 1, tag: 'check', txt: 'Exam check (' + n + ' question' + (n > 1 ? 's' : '') + ')' });
      }
      else if (s.t === 'final') items.push({ i, l: 1, tag: 'end', txt: strip(s.title) });
    });
    document.getElementById('menuList').innerHTML = items.map((mi) =>
      '<div class="mi l' + mi.l + '" data-i="' + mi.i + '">' +
        (mi.l === 0 ? '<span class="no">' + esc(mi.no) + '</span>' : '<span class="tag">' + esc(mi.tag) + '</span>') +
        '<span>' + esc(mi.txt) + '</span><span class="pg">' + (mi.i + 1) + '</span></div>').join('');
    menu.querySelectorAll('.mi').forEach((el) => el.addEventListener('click', (e) => { e.stopPropagation(); goTo(+el.dataset.i); closeMenu(); }));
  }
  function openMenu() {
    let cur = null;
    menu.querySelectorAll('.mi').forEach((el) => { el.classList.remove('current'); if (+el.dataset.i <= si) cur = el; });
    if (cur) { cur.classList.add('current'); cur.scrollIntoView({ block: 'center' }); }
    menu.classList.add('open');
  }
  function closeMenu() { menu.classList.remove('open'); }
  function toggleMenu() { menu.classList.contains('open') ? closeMenu() : openMenu(); }

  window.addEventListener('hashchange', () => {
    const n = parseInt(location.hash.slice(1), 10);
    if (n >= 1 && n <= steps.length && n - 1 !== si) goTo(n - 1);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeMenu(); return; }
    if (e.key === 'm' || e.key === 'M') { e.preventDefault(); toggleMenu(); return; }
    if (e.key === 'n' || e.key === 'N') { e.preventDefault(); toggleCaption(); return; }
    if (menu.classList.contains('open')) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); advance(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') { e.preventDefault(); back(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); nextSlide(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); prevSlide(); }
    else if (e.key === 'Home') { goTo(0); }
  });
  document.body.addEventListener('click', (e) => {
    if (e.target.closest('a') || e.target.closest('#navbtns') || e.target.closest('#menu') || e.target.closest('#caption')) return;
    if (menu.classList.contains('open')) { closeMenu(); return; }
    advance();
  });
  document.getElementById('nbBack').addEventListener('click', (e) => { e.stopPropagation(); back(); });
  document.getElementById('nbFwd').addEventListener('click', (e) => { e.stopPropagation(); advance(); });
  document.getElementById('menuBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleMenu(); });
  document.getElementById('capBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleCaption(); });
  document.getElementById('menuClose').addEventListener('click', (e) => { e.stopPropagation(); closeMenu(); });

  // scale the fixed 1440x810 canvas to the viewport, leaving a strip for the controls (and caption)
  function fitStage() {
    const band = document.body.classList.contains('has-cap') ? 150 : 52;
    const s = Math.min(window.innerWidth / 1440, (window.innerHeight - band) / 810);
    stage.style.transform = 'translate(-50%, calc(-50% - ' + (band / 2) + 'px)) scale(' + s + ')';
  }
  window.addEventListener('resize', fitStage);
  new MutationObserver(fitStage).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  fitStage();

  let idleTimer;
  function wake() {
    document.body.classList.remove('idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => document.body.classList.add('idle'), 3000);
  }
  document.addEventListener('mousemove', wake);
  document.addEventListener('keydown', wake);
  wake();

  buildMenu();
  renderScore();
  const fromHash = parseInt(location.hash.slice(1), 10);
  if (fromHash >= 1 && fromHash <= steps.length) si = fromHash - 1;
  const go = new URLSearchParams(location.search).get('go');
  if (go) {
    const needle = go.toLowerCase();
    const idx = steps.findIndex((s) => (strip(s.title || '') + ' ' + (s.crumb || '')).toLowerCase().includes(needle));
    if (idx >= 0) si = idx;
  }
  render();
  window.__deck = { steps, goTo, show: (i, state) => { si = i; st = state == null ? maxState(steps[i]) : state; render(); applyState(); }, maxState,
    narration: () => steps.map((s, i) => ({ n: i + 1, title: strip(s.title || s.crumb || s.t), say: s.say || '' })) };
})();
