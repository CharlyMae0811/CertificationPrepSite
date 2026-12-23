// progress.js: My Progress page. Needs study-core.js.
(function () {
  'use strict';
  var S = window.CertPrepStudy, C = S.CERTS, ORDER = ['aip', 'saa', 'abs', 'sap', 'dea', 'mla', 'gai'];
  var stats = {}, sel = localStorage.getItem('cpProgressCert') || 'sap', group = 'sections';
  // Scope: count the whole bank or only the curated set (shared with the quiz pages' cache).
  var SCOPE_KEY = 'cpProgressScope', scope = localStorage.getItem(SCOPE_KEY) === 'curated' ? 'curated' : 'all';
  function inScope(it) { return scope === 'all' || it[3] === 1; }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }

  function donut(seen, mastered, total, size) {
    var r = 15.9155, sp = total ? seen / total * 100 : 0, mp = total ? mastered / total * 100 : 0;
    return '<svg viewBox="0 0 36 36" width="' + size + '" height="' + size + '">' +
      '<circle cx="18" cy="18" r="' + r + '" fill="none" stroke="var(--track)" stroke-width="3.6"/>' +
      '<circle cx="18" cy="18" r="' + r + '" fill="none" stroke="var(--seen)" stroke-width="3.6" stroke-dasharray="' + sp + ' ' + (100 - sp) + '" transform="rotate(-90 18 18)"/>' +
      '<circle cx="18" cy="18" r="' + r + '" fill="none" stroke="var(--mastered)" stroke-width="3.6" stroke-dasharray="' + mp + ' ' + (100 - mp) + '" transform="rotate(-90 18 18)"/>' +
      '<text x="18" y="17.6" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="7" font-weight="600" fill="var(--ink)">' + pct(mastered, total) + '%</text>' +
      '<text x="18" y="23" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="2.6" fill="var(--muted)">MASTERED</text></svg>';
  }

  // Counts per group for one certification.
  function compute(id) {
    // One entry per question key: history and mastery are stored per key, so two
    // questions sharing a key count once (same as the phone widget).
    var seenKey = {}, items = (stats[id] || []).filter(function (it) {
      if (!inScope(it) || seenKey[it[0]]) return false;
      seenKey[it[0]] = true; return true;
    });
    var seen = S.seenSet(id), mast = S.masteredSet(id);
    var tot = { total: 0, seen: 0, mastered: 0 }, by = { sections: {}, domains: {} };
    items.forEach(function (it) {
      var k = it[0], s = !!(seen[k] || mast[k]), m = !!mast[k];
      [['sections', it[1]], ['domains', it[2]]].forEach(function (g) {
        var b = by[g[0]][g[1] || '-'] || (by[g[0]][g[1] || '-'] = { total: 0, seen: 0, mastered: 0 });
        b.total++; if (s) b.seen++; if (m) b.mastered++;
      });
      tot.total++; if (s) tot.seen++; if (m) tot.mastered++;
    });
    return { tot: tot, by: by };
  }

  function renderCards() {
    document.getElementById('cards').innerHTML = ORDER.filter(function (id) { return stats[id]; }).map(function (id) {
      var t = compute(id).tot;
      return '<button class="card' + (id === sel ? ' sel' : '') + '" data-id="' + id + '">' + donut(t.seen, t.mastered, t.total, 72) +
        '<span><div class="nm">' + esc(C[id].name) + '</div><div class="cd">' + C[id].code + '</div>' +
        '<div class="nums">' + t.mastered + ' mastered · ' + t.seen + ' seen<br>of ' + t.total + ' questions</div></span></button>';
    }).join('') || '<div class="loading">Couldn\u2019t load the question banks.</div>';
    Array.prototype.forEach.call(document.querySelectorAll('.card'), function (b) {
      b.addEventListener('click', function () { choose(b.getAttribute('data-id')); });
    });
  }

  function renderPanel() {
    if (!stats[sel]) return;
    var d = compute(sel), t = d.tot, labels = C[sel][group];
    document.getElementById('panel').hidden = false;
    document.getElementById('pTitle').textContent = C[sel].name;
    document.getElementById('pCert').value = sel;
    document.getElementById('pDonut').innerHTML = donut(t.seen, t.mastered, t.total, 170);
    document.getElementById('pNums').innerHTML =
      '<div><b style="color:var(--mastered)">' + t.mastered + '</b>mastered (' + pct(t.mastered, t.total) + '%)</div>' +
      '<div><b style="color:var(--seen)">' + t.seen + '</b>seen (' + pct(t.seen, t.total) + '%)</div>' +
      '<div><b>' + (t.total - t.seen) + '</b>not seen yet</div>' +
      '<div style="margin-top:12px"><a href="' + C[sel].folder + '/quiz.html" style="color:var(--accent)">Practise in Quiz Me &rarr;</a></div>';
    document.getElementById('pBarsTitle').textContent = group === 'sections' ? 'By topic' : 'By exam domain';
    var keys = Object.keys(d.by[group]).sort(function (a, b) {
      var la = labels[a] || a, lb = labels[b] || b; return la < lb ? -1 : la > lb ? 1 : 0;
    });
    document.getElementById('pBars').innerHTML = keys.map(function (k) {
      var b = d.by[group][k], mw = pct(b.mastered, b.total), sw = pct(b.seen, b.total) - mw;
      return '<div class="row"><span>' + esc(labels[k] || (k === '-' ? 'Other' : k)) + '</span>' +
        '<div class="bar" title="' + b.mastered + ' mastered, ' + b.seen + ' seen, ' + b.total + ' total">' +
        '<span class="m" style="width:' + mw + '%"></span><span class="s" style="width:' + Math.max(0, sw) + '%"></span></div>' +
        '<span class="val">' + b.mastered + ' / ' + b.seen + ' / ' + b.total + '</span></div>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('#pGroup button'), function (x) {
      x.classList.toggle('on', x.getAttribute('data-g') === group);
    });
  }

  function renderActivity() {
    var info = S.streakInfo(), days = [], max = info.goal;
    for (var i = 13; i >= 0; i--) {
      var k = S.dayKey(Date.now() - i * 86400000), n = info.counts[k] || 0;
      days.push({ k: k, n: n }); max = Math.max(max, n);
    }
    var h = function (n) { return Math.round(n / max * 100); };
    document.getElementById('act').innerHTML = '<div class="goal" style="bottom:' + h(info.goal) + '%"><span>goal ' + info.goal + '</span></div>' +
      days.map(function (d) {
        return '<div class="col" title="' + d.k + ': ' + d.n + '"><b class="' + (d.n >= info.goal ? 'ok' : '') + '" style="height:' + h(d.n) + '%"></b></div>';
      }).join('');
    document.getElementById('actDays').innerHTML = days.map(function (d) { return '<span>' + d.k.slice(8) + '</span>'; }).join('');
  }

  function choose(id) {
    sel = id; localStorage.setItem('cpProgressCert', id);
    renderCards(); renderPanel();
  }

  function renderScope() {
    Array.prototype.forEach.call(document.querySelectorAll('#pScope button'), function (x) {
      x.classList.toggle('on', x.getAttribute('data-s') === scope);
    });
    document.getElementById('pScopeHint').textContent = scope === 'curated'
      ? 'Only the curated set: the best question for each topic, from official and Tutorials Dojo sources where possible.'
      : 'Every question in the bank.';
  }
  // Keep the curated-progress cache (used by the home page and the phone widget) fresh.
  function publishCurated() {
    Object.keys(stats).forEach(function (id) {
      var keys = {};
      stats[id].forEach(function (it) { if (it[3] === 1) keys[it[0]] = true; });
      S.saveCuratedStats(id, S.countIn(id, keys));
    });
    S.pushWidget();
  }
  function renderAll() { renderScope(); renderCards(); renderPanel(); renderActivity(); }

  // Load each certification's question list through a hidden frame.
  var pending = ORDER.length;
  window.addEventListener('message', function (e) {
    var m = e.data;
    if (!m || !m.certprepStats || !C[m.certprepStats] || stats[m.certprepStats]) return;
    stats[m.certprepStats] = m.items;
    pending--;
    publishCurated();
    if (!C[sel]) sel = m.certprepStats;
    renderAll();
  });
  var opts = '';
  ORDER.forEach(function (id) {
    var f = document.createElement('iframe');
    f.src = C[id].folder + '/stats-frame.html';
    f.title = 'stats'; f.tabIndex = -1;
    document.getElementById('frames').appendChild(f);
    opts += '<option value="' + id + '">' + esc(C[id].name) + '</option>';
  });
  var selEl = document.getElementById('pCert');
  selEl.innerHTML = opts;
  selEl.addEventListener('change', function () { choose(selEl.value); });
  Array.prototype.forEach.call(document.querySelectorAll('#pGroup button'), function (b) {
    b.addEventListener('click', function () { group = b.getAttribute('data-g'); renderPanel(); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('#pScope button'), function (b) {
    b.addEventListener('click', function () {
      scope = b.getAttribute('data-s'); localStorage.setItem(SCOPE_KEY, scope);
      renderScope(); renderCards(); renderPanel();
    });
  });
  renderScope();
  setTimeout(function () { if (pending === ORDER.length) renderCards(); }, 8000);
  window.addEventListener('storage', renderAll);
  renderActivity();
})();
