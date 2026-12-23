// tour.js: "Show me around" guided tour on the main page.
(function () {
  'use strict';
  var STEPS = [
    { title: 'Welcome to Cert Prep \uD83D\uDC4B',
      text: 'A quick tour of where everything is. Use Next and Back, or close it any time. You can restart it with the "Show me around" button.' },
    { sel: '.index', title: 'Pick a certification',
      text: 'Each certification has the same tools: <b>Quiz Me</b> (practice by topic, domain or type), <b>Mock Exam</b> (timed, weighted like the real exam, full review after), <b>Questions</b> (browse the whole bank with answers) and <b>History</b> (your sessions, charts, bookmarks, export and import). Some also have an Overview, Cheat Sheet and Flashcards.' },
    { sel: '#boxyCard', title: 'Your daily streak',
      text: 'Answer at least <b>10 questions a day</b> to keep your streak. The dots show the last 7 days. Boxy gets nervous when your streak is at risk.' },
    { sel: '#progressRow', title: 'My progress',
      text: 'Pie and bar charts per certification, by topic or exam domain. <b>Seen</b> = answered at least once. <b>Mastered</b> = right twice in a row. In Quiz Me, turn on <b>Unmastered only</b> to skip what you already know.' },
    { sel: '.app-download', title: 'Android app',
      text: 'Everything works offline on your phone. The app checks for updates when it starts.' },
    { sel: '#cpSync', title: 'Sync across devices',
      text: 'Click <b>Sync</b> to sign in, and your progress follows you between phone and computer. No account yet? Click Sync, then <b>Request access</b>.' },
    { sel: '.burger-btn', title: 'Menu',
      text: 'Jump between certifications from any page.' },
    { title: 'That\u2019s it!',
      text: 'Bias for Action: open a certification and answer your first 10 questions. Good luck with the exam!' }
  ];

  var css = '' +
    '#cpTourShade{position:fixed;inset:0;z-index:10001;pointer-events:none}' +
    '#cpTourHole{position:fixed;z-index:10002;border-radius:10px;box-shadow:0 0 0 9999px rgba(22,19,15,.55);' +
    'transition:all .25s;pointer-events:none;outline:2px solid #c75b12}' +
    '#cpTourBox{position:fixed;z-index:10003;width:330px;max-width:calc(100vw - 24px);background:#fbfaf6;border:1px solid #d8d2c4;' +
    'border-radius:12px;padding:16px 16px 12px;box-shadow:0 12px 36px rgba(22,19,15,.25);font-family:Inter,system-ui,sans-serif}' +
    '#cpTourBox h4{margin:0 0 6px;font:600 13pt Fraunces,Georgia,serif;color:#16130f}' +
    '#cpTourBox p{margin:0 0 12px;font-size:9.5pt;line-height:1.5;color:#3a342c}' +
    '#cpTourBox .nav{display:flex;align-items:center;gap:6px}' +
    '#cpTourBox .cnt{margin-right:auto;font:500 7.5pt "JetBrains Mono",monospace;color:#8a8275;letter-spacing:1px}' +
    '#cpTourBox button{font:500 7.5pt "JetBrains Mono",monospace;letter-spacing:1px;text-transform:uppercase;padding:9px 12px;' +
    'border-radius:8px;border:1px solid #16130f;background:#16130f;color:#fff;cursor:pointer;min-height:38px}' +
    '#cpTourBox button.alt{background:#fff;color:#16130f;border-color:#d8d2c4}' +
    '#cpTourX{position:absolute;top:6px;right:8px;background:none!important;border:0!important;color:#8a8275!important;' +
    'font-size:14pt!important;padding:4px 8px!important;min-height:0!important}' +
    '.cp-tour-btn{font:500 7.5pt "JetBrains Mono",monospace;letter-spacing:1.5px;text-transform:uppercase;margin-top:22px;' +
    'background:#fff;color:#16130f;border:1px solid #16130f;border-radius:999px;padding:10px 16px;cursor:pointer}' +
    '.cp-tour-btn:hover{background:#16130f;color:#fff}';

  var i = 0, hole, box;
  function visible(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden';
  }
  function steps() {
    return STEPS.filter(function (s) { return !s.sel || visible(document.querySelector(s.sel)); });
  }
  function close() {
    [hole, box, document.getElementById('cpTourShade')].forEach(function (x) { if (x) x.remove(); });
    hole = box = null;
    window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true);
    localStorage.setItem('cpTourDone', '1');
  }

  function place() {
    var list = steps(), s = list[i];
    if (!s || !box) return;
    var el = s.sel && document.querySelector(s.sel), vw = innerWidth, vh = innerHeight, bw = box.offsetWidth, bh = box.offsetHeight;
    if (!el) {
      hole.style.cssText = 'left:50%;top:50%;width:0;height:0;outline:none';
      box.style.left = Math.max(12, (vw - bw) / 2) + 'px'; box.style.top = Math.max(12, (vh - bh) / 2) + 'px';
      return;
    }
    var r = el.getBoundingClientRect(), pad = 8;
    var top = Math.max(4, r.top - pad), height = Math.min(r.height + pad * 2, vh - 8);
    hole.style.cssText = 'left:' + (r.left - pad) + 'px;top:' + top + 'px;width:' + (r.width + pad * 2) + 'px;height:' + height + 'px';
    var below = r.bottom + pad + 12, above = r.top - pad - 12 - bh;
    var y = below + bh < vh ? below : above > 8 ? above : Math.max(8, vh - bh - 12);
    var x = Math.min(Math.max(12, r.left + r.width / 2 - bw / 2), vw - bw - 12);
    box.style.left = x + 'px'; box.style.top = y + 'px';
  }
  function show() {
    var list = steps(), s = list[i];
    if (!s) return close();
    box.innerHTML = '<button id="cpTourX" type="button" aria-label="Close tour">\u00D7</button><h4></h4><p></p>' +
      '<div class="nav"><span class="cnt">' + (i + 1) + ' / ' + list.length + '</span>' +
      (i ? '<button type="button" class="alt" id="cpTourBack">Back</button>' : '') +
      '<button type="button" id="cpTourNext">' + (i === list.length - 1 ? 'Done' : 'Next') + '</button></div>';
    box.querySelector('h4').textContent = s.title;
    box.querySelector('p').innerHTML = s.text;           // static text from STEPS above
    box.querySelector('#cpTourX').onclick = close;
    box.querySelector('#cpTourNext').onclick = function () { i++; i < list.length ? show() : close(); };
    var back = box.querySelector('#cpTourBack'); if (back) back.onclick = function () { i--; show(); };
    var el = s.sel && document.querySelector(s.sel);
    if (el && el.getBoundingClientRect) {
      var r = el.getBoundingClientRect();
      if (r.top < 60 || r.bottom > innerHeight - 60) el.scrollIntoView({ block: 'center' });
    }
    setTimeout(place, 30);
  }
  function startTour() {
    close(); i = 0;
    var shade = document.createElement('div'); shade.id = 'cpTourShade';
    hole = document.createElement('div'); hole.id = 'cpTourHole';
    box = document.createElement('div'); box.id = 'cpTourBox'; box.setAttribute('role', 'dialog');
    document.body.appendChild(shade); document.body.appendChild(hole); document.body.appendChild(box);
    var sync = document.getElementById('cpSync'); if (sync) sync.classList.remove('open');
    window.addEventListener('resize', place); window.addEventListener('scroll', place, true);
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); }
    });
    show();
  }

  function start() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var tb = document.querySelector('.title-block');
    if (tb) {
      var b = document.createElement('button');
      b.className = 'cp-tour-btn'; b.type = 'button'; b.textContent = '\u2728 Show me around';
      b.addEventListener('click', startTour);
      tb.appendChild(b);
    }
    // Offer the tour automatically on the first visit, after sync.js has drawn its chip.
    if (!localStorage.getItem('cpTourDone') && !/[?&](signin|approve)\b/.test(location.search)) setTimeout(startTour, 700);
  }
  window.CertPrepTour = { start: startTour };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
