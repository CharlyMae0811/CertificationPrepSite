// streak-widget.js: "Boxy" streak card on the main page. Needs study-core.js.
(function () {
  'use strict';
  var S = window.CertPrepStudy;
  if (!S) return;

  function boxy(mood) {
    var eyes = {
      happy: '<path d="M36 52q5-6 10 0M62 52q5-6 10 0" stroke="#16130f" stroke-width="3.2" fill="none" stroke-linecap="round"/>',
      worried: '<circle cx="41" cy="52" r="4" fill="#16130f"/><circle cx="67" cy="52" r="4" fill="#16130f"/>' +
               '<path d="M34 44l12 3M74 44l-12 3" stroke="#16130f" stroke-width="2.6" stroke-linecap="round"/>' +
               '<path d="M86 40q4 7 0 10q-4-3 0-10z" fill="#7fb6e0"/>',
      sleepy: '<path d="M36 53h10M62 53h10" stroke="#16130f" stroke-width="3.2" stroke-linecap="round"/>' +
              '<text x="84" y="30" font-family="Fraunces,Georgia,serif" font-size="13" fill="#8a8275">z</text>' +
              '<text x="92" y="20" font-family="Fraunces,Georgia,serif" font-size="10" fill="#8a8275">z</text>',
      party: '<path d="M36 52q5-6 10 0M62 52q5-6 10 0" stroke="#16130f" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
             '<path d="M20 22l4 8M96 18l-5 8M14 44l8 1" stroke="#c75b12" stroke-width="2.6" stroke-linecap="round"/>' +
             '<circle cx="100" cy="36" r="2.5" fill="#3d7a4a"/><circle cx="12" cy="30" r="2.5" fill="#4a6a8a"/>'
    }[mood];
    var mouth = mood === 'worried'
      ? '<path d="M44 70q10-6 20 0" stroke="#16130f" stroke-width="3" fill="none" stroke-linecap="round"/>'
      : '<path d="M40 66q14 12 30 0" stroke="#c75b12" stroke-width="3.6" fill="none" stroke-linecap="round"/>' +
        '<path d="M66 62l5 4l-6 3" stroke="#c75b12" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    return '<svg viewBox="0 0 108 108" width="96" height="96" aria-hidden="true">' +
      '<path d="M14 34l12-14h56l12 14z" fill="#c48a52"/>' +
      '<rect x="14" y="34" width="80" height="62" rx="6" fill="#dca56b"/>' +
      '<rect x="48" y="20" width="12" height="76" fill="#efd2a6" opacity=".75"/>' +
      '<circle cx="30" cy="62" r="5" fill="#f2a07b" opacity=".55"/><circle cx="80" cy="62" r="5" fill="#f2a07b" opacity=".55"/>' +
      eyes + mouth +
      '<path d="M54 96v6" stroke="#4a6a8a" stroke-width="2"/>' +
      '<rect x="40" y="100" width="28" height="8" rx="2" fill="#16130f"/>' +
      '<text x="54" y="106.6" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="5.6" fill="#f4f1ea">DAY 1</text>' +
      '</svg>';
  }

  // Lines rotate once a day so the card doesn't flicker between reloads.
  function pick(list, info) {
    var seed = parseInt(info.week[6].day.replace(/-/g, ''), 10) + info.streak;
    return list[seed % list.length];
  }

  function message(i) {
    var left = Math.max(0, i.goal - i.today), n = i.streak;
    if (i.doneToday) {
      if (n === 1) return pick(['Streak started! Boxy has been successfully delivered to Day 1.',
                                'Day 1 secured. As Jeff says, it\u2019s always Day 1, but this one counts.'], i);
      if (n % 30 === 0) return n + ' days! Boxy is requesting a promo doc for you.';
      if (n % 7 === 0) return n + ' days in a row. That\u2019s a two-pizza celebration.';
      return pick([
        'Streak secured for today. Deliver Results: \u2705',
        'Insist on the Highest Standards: ' + i.today + ' questions today. Show-off.',
        'Customer Obsession: the customer is future-you passing the exam.',
        'Boxy is doing the Prime Day happy dance. ' + n + ' days!',
        'Learn and Be Curious, then go have a coffee. You earned it.'], i);
    }
    if (i.atRisk) return pick([
      'Your ' + n + '-day streak is getting nervous. ' + left + ' more before midnight!',
      'Ownership: don\u2019t let this streak go out of stock. ' + left + ' to go.',
      'Bias for Action! ' + left + ' questions and Boxy stops sweating.',
      'Boxy is out for delivery\u2026 to your Quiz Me. ' + left + ' left today.'], i);
    if (i.today > 0) return left + ' more and Boxy ships your first streak day. Bias for Action!';
    return pick([
      'Day 1. Literally. Answer ' + i.goal + ' questions to start a streak.',
      'Boxy is in the warehouse waiting for a reason to move. ' + i.goal + ' questions, please.',
      'Think Big, start small: ' + i.goal + ' questions today.'], i);
  }

  function render(el) {
    var i = S.streakInfo();
    var mood = i.doneToday ? (i.streak && i.streak % 7 === 0 ? 'party' : 'happy') : i.atRisk ? 'worried' : i.today ? 'happy' : 'sleepy';
    var pct = Math.min(100, Math.round(i.today / i.goal * 100));
    var names = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    var dots = i.week.map(function (d) {
      var p = d.day.split('-'), wd = new Date(+p[0], +p[1] - 1, +p[2]).getDay();
      return '<span class="bx-day' + (d.done ? ' done' : '') + (d.today ? ' today' : '') + '" title="' + d.day + ': ' + d.count +
        ' answered"><i></i>' + names[wd] + '</span>';
    }).join('');
    el.innerHTML =
      '<div class="bx-face">' + boxy(mood) + '</div>' +
      '<div class="bx-body">' +
        '<div class="bx-top"><span class="bx-flame' + (i.streak ? '' : ' off') + '">\uD83D\uDD25</span>' +
          '<span class="bx-num">' + i.streak + '</span><span class="bx-unit">day streak</span>' +
          '<span class="bx-best">best ' + i.best + '</span></div>' +
        '<p class="bx-msg">' + message(i) + '</p>' +
        '<div class="bx-bar"><span style="width:' + pct + '%"></span></div>' +
        '<div class="bx-meta"><span>Today ' + Math.min(i.today, 999) + ' / ' + i.goal + '</span>' +
          '<a href="progress.html">See my progress &rarr;</a></div>' +
        '<div class="bx-week">' + dots + '</div>' +
      '</div>';
  }

  var css = '' +
    '.boxy-card{display:grid;grid-template-columns:110px 1fr;gap:18px;align-items:center;margin:0 0 40px;' +
    'padding:18px 22px;border:1px solid #d8d2c4;border-radius:14px;background:linear-gradient(135deg,#fff8ee,#fbfaf6)}' +
    '.boxy-card .bx-face svg{display:block;margin:auto;animation:bxBob 3.2s ease-in-out infinite}' +
    '@keyframes bxBob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-4px) rotate(2deg)}}' +
    '.bx-top{display:flex;align-items:baseline;gap:8px}.bx-flame{font-size:20pt}.bx-flame.off{filter:grayscale(1);opacity:.4}' +
    '.bx-num{font:600 26pt Fraunces,Georgia,serif;color:#16130f;line-height:1}' +
    '.bx-unit{font:500 8pt "JetBrains Mono",monospace;letter-spacing:1px;text-transform:uppercase;color:#8a8275}' +
    '.bx-best{margin-left:auto;font:500 7.5pt "JetBrains Mono",monospace;color:#8a8275;text-transform:uppercase}' +
    '.bx-msg{margin:6px 0 10px;font-size:10pt;line-height:1.45;color:#3a342c}' +
    '.bx-bar{height:10px;border-radius:99px;background:#ece6d9;overflow:hidden}' +
    '.bx-bar span{display:block;height:100%;background:linear-gradient(90deg,#c75b12,#e8a04a);border-radius:99px;transition:width .4s}' +
    '.bx-meta{display:flex;justify-content:space-between;margin-top:6px;font:500 7.5pt "JetBrains Mono",monospace;' +
    'letter-spacing:1px;text-transform:uppercase;color:#8a8275}.bx-meta a{color:#c75b12;text-decoration:none}' +
    '.bx-week{display:flex;gap:8px;margin-top:10px}.bx-day{display:flex;flex-direction:column;align-items:center;gap:3px;' +
    'font:500 7pt "JetBrains Mono",monospace;color:#8a8275}.bx-day i{width:14px;height:14px;border-radius:50%;' +
    'border:2px solid #d8d2c4;background:#fff}.bx-day.done i{background:#c75b12;border-color:#c75b12}' +
    '.bx-day.today{color:#16130f;font-weight:700}' +
    '@media (max-width:640px){.boxy-card{grid-template-columns:80px 1fr;gap:12px;padding:14px}' +
    '.boxy-card .bx-face svg{width:76px;height:76px}.bx-num{font-size:22pt}}';

  function start() {
    var anchor = document.querySelector('.index');
    if (!anchor) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var el = document.createElement('section');
    el.className = 'boxy-card'; el.id = 'boxyCard';
    anchor.parentNode.insertBefore(el, anchor);
    render(el);
    // Refresh when sync brings in answers from another device.
    window.addEventListener('storage', function () { render(el); });
    setInterval(function () { render(el); }, 60000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
